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
// - After applying, references are re-scanned: no reference that resolves
//   to a converted file may remain as .png anywhere under the content root.
// - The same basename may exist in different directories (e.g. the same
//   image_<hash>.png copied into two post bundles). References are then
//   resolved per referencing file: a path reference must resolve to the
//   converted file, and a bare basename is rewritten only when it sits
//   next to the referencing file or is globally unambiguous. A reference
//   that cannot be attributed to one file aborts the run before anything
//   on disk changes.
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
    // Duplicate basenames across directories are fine as long as every
    // reference can be attributed to exactly one file (see header).
    // The only hard conflict is two converted files mapping to the same
    // output path (case-insensitively), which cannot happen for distinct
    // source paths on a case-sensitive filesystem but is checked anyway.
    const seenOutputs = new Map();
    for (const item of converted) {
      const key = item.output.toLowerCase();
      if (seenOutputs.has(key)) throw new Error(`Duplicate converted output, aborting: ${item.output}`);
      seenOutputs.set(key, item);
    }
    const convertedByPath = new Map(converted.map(item => [item.file, item]));
    const allPngs = filesUnder(contentRoot).filter(file => /\.png$/i.test(file));
    const pngsByBasename = new Map();
    for (const file of allPngs) {
      const base = path.basename(file);
      if (!pngsByBasename.has(base)) pngsByBasename.set(base, []);
      pngsByBasename.get(base).push(file);
    }
    const convertedBasenames = new Set(converted.map(item => path.basename(item.file)));

    // Decide what one reference token means in one text file:
    // 'rewrite' (resolves to a converted file), 'keep' (resolves to a PNG
    // that stays), or throw when it cannot be attributed unambiguously.
    const classifyReference = (ref, textFile) => {
      let decoded = ref;
      try { decoded = decodeURIComponent(ref); } catch { /* keep raw */ }
      const base = path.basename(decoded);
      const sameBasename = pngsByBasename.get(base) || [];
      const convertedSameBasename = sameBasename.filter(file => convertedByPath.has(file));
      if (!convertedSameBasename.length) return 'keep';
      if (/^[a-z][a-z0-9+.-]*:\/\//i.test(decoded)) return 'keep'; // external URL, not a local file

      if (decoded.includes('/')) {
        const normalized = decoded.replace(/\\/g, '/');
        const resolutions = normalized.startsWith('/')
          ? [path.join(contentRoot, normalized), path.join(postsRoot, normalized)]
          : [path.resolve(path.dirname(textFile), normalized),
             path.join(contentRoot, normalized),
             path.join(postsRoot, normalized)];
        if (resolutions.some(file => convertedByPath.has(file))) return 'rewrite';
        if (resolutions.some(file => sameBasename.includes(file))) return 'keep';
        // Path does not resolve on disk: fall back to a unique suffix
        // match against converted files' content-relative paths.
        const suffix = normalized.replace(/^(?:\.\.\/|\.\/)+/, '');
        const suffixMatches = convertedSameBasename.filter(file =>
          path.relative(contentRoot, file).split(path.sep).join('/').endsWith(`/${suffix}`));
        if (suffixMatches.length === 1) return 'rewrite';
        if (suffixMatches.length > 1) {
          throw new Error(`Ambiguous reference ${ref} in ${textFile}: matches ${suffixMatches.length} converted files`);
        }
        if (sameBasename.length === 1) return 'rewrite';
        throw new Error(`Ambiguous reference ${ref} in ${textFile}: ${sameBasename.length} files share basename ${base} and the path resolves to none of them`);
      }

      // Bare basename: the sibling file in the referencing file's own
      // directory wins; otherwise it must be globally unambiguous.
      const sibling = path.join(path.dirname(textFile), base);
      if (convertedByPath.has(sibling)) return 'rewrite';
      if (sameBasename.includes(sibling)) return 'keep';
      if (sameBasename.length === 1) return 'rewrite';
      throw new Error(`Ambiguous bare reference ${ref} in ${textFile}: ${sameBasename.length} files share basename ${base} and none is in the same directory`);
    };

    const rewriteReferences = (text, textFile) =>
      text.replace(/[^\s"'()\[\]<>`]+?\.png(?=$|[\s"'()\[\]<>`?#])/gi, ref => {
        if (!convertedBasenames.has(path.basename(ref))) return ref;
        return classifyReference(ref, textFile) === 'rewrite'
          ? ref.replace(/\.png$/i, '.webp')
          : ref;
      });

    const textFiles = filesUnder(contentRoot).filter(file => /\.(?:md|html|json|xml|txt)$/i.test(file));
    const rewrites = [];
    for (const file of textFiles) {
      const text = fs.readFileSync(file, 'utf8');
      const next = rewriteReferences(text, file);
      if (next !== text) rewrites.push({ file, text, next });
    }
    // Verification: rewriting the prepared text again must be a no-op,
    // i.e. no reference resolving to a converted file remains as .png.
    // References to same-basename PNGs that stay are allowed to remain.
    for (const { file, next } of rewrites) {
      if (rewriteReferences(next, file) !== next) {
        throw new Error(`Reference verification failed in ${file}`);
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

    // Final verification: re-scan content; no reference resolving to a
    // converted file may remain as .png. Same-basename PNGs that were
    // not converted keep their references legitimately. Note the
    // converted originals are deleted by now, so classify against the
    // pre-deletion snapshot captured above (allPngs/convertedByPath).
    for (const file of textFiles) {
      const text = fs.readFileSync(file, 'utf8');
      if (rewriteReferences(text, file) !== text) {
        throw new Error(`Stale reference remains in ${file}`);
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
