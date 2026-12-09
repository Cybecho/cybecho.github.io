#!/usr/bin/env node
'use strict';
// One-time conversion of large PNGs under content/posts to WebP, with
// markdown reference replacement and full reference verification.
//
// Safety contract:
// - Only PNG files larger than the threshold under the posts root.
//   static/covers is never touched (it is outside the posts root).
// - Conversion happens only when the WebP result is smaller; otherwise
//   the original PNG and its references stay exactly as they are.
// - Two-phase: every conversion and every reference rewrite is prepared
//   and verified in memory first. If verification fails, nothing on disk
//   is changed and the script exits non-zero.
// - After applying, references are re-scanned: no converted basename may
//   remain referenced as .png anywhere under the content root.
const fs = require('node:fs');
const path = require('node:path');
const { convertToWebpIfSmaller } = require('./webp-convert');

const DEFAULT_THRESHOLD = 100 * 1024;

function filesUnder(root) {
  const files = [];
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    const file = path.join(root, entry.name);
    if (entry.isSymbolicLink()) throw new Error(`Symlink not accepted: ${file}`);
    if (entry.isDirectory()) files.push(...filesUnder(file));
    else if (entry.isFile()) files.push(file);
  }
  return files;
}

async function convertLargePngs(postsRoot, contentRoot, options = {}) {
  const threshold = options.threshold ?? DEFAULT_THRESHOLD;
  const quality = options.quality ?? 80;
  const apply = options.apply ?? true;
  postsRoot = path.resolve(postsRoot);
  contentRoot = path.resolve(contentRoot);
  if (!postsRoot.startsWith(contentRoot + path.sep)) {
    throw new Error('Posts root must be inside the content root');
  }
  if (postsRoot.split(path.sep).includes('covers')) {
    throw new Error('Refusing to run on a covers directory');
  }

  const candidates = filesUnder(postsRoot)
    .filter(file => /\.png$/i.test(file) && fs.statSync(file).size > threshold)
    .sort();

  // Phase 1: convert to sibling .webp files, but keep originals and do
  // not touch any markdown yet. A failure here only leaves stray .webp
  // files, which phase 1 cleanup removes before rethrowing.
  const converted = [];
  const skipped = [];
  try {
    for (const file of candidates) {
      const result = await convertToWebpIfSmaller(file, { quality });
      if (result.converted) converted.push({ file, ...result });
      else skipped.push({ file, reason: result.reason, before: result.before });
    }

    // Phase 2: prepare reference rewrites in memory and verify.
    // References are matched by exact basename; generated image names
    // (image_<hash>.png) are unique per asset, and any basename shared
    // by two different converted files aborts the run.
    const byBasename = new Map();
    for (const item of converted) {
      const base = path.basename(item.file);
      if (byBasename.has(base)) throw new Error(`Duplicate converted basename, aborting: ${base}`);
      byBasename.set(base, item);
    }
    const textFiles = filesUnder(contentRoot).filter(file => /\.(?:md|html|json|xml|txt)$/i.test(file));
    const rewrites = [];
    for (const file of textFiles) {
      const text = fs.readFileSync(file, 'utf8');
      let next = text;
      for (const base of byBasename.keys()) {
        next = next.split(base).join(base.replace(/\.png$/i, '.webp'));
      }
      if (next !== text) rewrites.push({ file, text, next });
    }
    // Verification: every converted asset that is referenced anywhere
    // must have its reference rewritten; no .png reference may remain.
    for (const { next } of rewrites) {
      for (const base of byBasename.keys()) {
        if (next.includes(base)) throw new Error(`Reference verification failed for ${base}`);
      }
    }
    for (const item of converted) {
      if (!fs.existsSync(item.output) || !fs.statSync(item.output).size) {
        throw new Error(`Converted output missing: ${item.output}`);
      }
    }

    if (!apply) {
      for (const item of converted) fs.rmSync(item.output, { force: true });
      return { candidates: candidates.length, converted: converted.length, skipped,
        before: converted.reduce((s, i) => s + i.before, 0),
        after: converted.reduce((s, i) => s + i.after, 0), rewrites: rewrites.length, dryRun: true };
    }

    // Phase 3: apply rewrites, then remove originals. Markdown first so
    // a crash never leaves references pointing at deleted files.
    for (const { file, next } of rewrites) fs.writeFileSync(file, next);
    for (const item of converted) fs.rmSync(item.file);

    // Final verification: re-scan content for stale .png references.
    for (const file of textFiles) {
      const text = fs.readFileSync(file, 'utf8');
      for (const base of byBasename.keys()) {
        if (text.includes(base)) throw new Error(`Stale reference remains in ${file}: ${base}`);
      }
    }
    return { candidates: candidates.length, converted: converted.length, skipped,
      before: converted.reduce((s, i) => s + i.before, 0),
      after: converted.reduce((s, i) => s + i.after, 0), rewrites: rewrites.length, dryRun: false };
  } catch (error) {
    // Roll back phase 1 outputs if originals are still present.
    for (const item of converted) {
      if (fs.existsSync(item.file)) fs.rmSync(item.output, { force: true });
    }
    throw error;
  }
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const positional = args.filter(arg => !arg.startsWith('--'));
  const root = path.join(__dirname, '..');
  const contentRoot = positional[1] || path.join(root, 'content');
  const postsRoot = positional[0] || path.join(contentRoot, 'posts');
  const result = await convertLargePngs(postsRoot, contentRoot, { apply: !dryRun });
  console.log(JSON.stringify({
    candidates: result.candidates,
    converted: result.converted,
    skipped: result.skipped.length,
    bytesBefore: result.before,
    bytesAfter: result.after,
    bytesFreed: result.before - result.after,
    markdownFilesRewritten: result.rewrites,
    dryRun: result.dryRun,
  }, null, 2));
  for (const skip of result.skipped) console.log(`skipped: ${skip.file} (${skip.reason})`);
}

if (require.main === module) main().catch(error => { console.error(error.message); process.exitCode = 1; });
module.exports = { convertLargePngs, DEFAULT_THRESHOLD };
