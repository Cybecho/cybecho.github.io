'use strict';
/**
 * One-time (re-runnable) conversion of body images to WebP.
 *
 * Why: Pages output reached 991,974,477 bytes against the 1,000,000,000
 * byte deployment gate. Body PNGs under content/posts are the bulk
 * (657 files over 100KB = 392,932,757 bytes at the time of writing);
 * WebP q80 stores the same screenshots at roughly 10-20% of that size.
 * New downloads are converted at sync time (scripts/notion-renderer.js);
 * this script rewrites the images already in the repository.
 *
 * How: for each PNG (optionally JPEG) larger than --min-bytes, convert to
 * WebP with the same stem (image_<hash>.png -> image_<hash>.webp), rewrite
 * every reference in the bundle markdown (body and featured_image), verify
 * that no reference is left pointing at a deleted file, then delete the
 * original. The stem is unchanged, so the sync identity is preserved and a
 * later re-render reuses the .webp instead of downloading the PNG again.
 *
 * Safety:
 * - Planning and reference validation finish before anything is written;
 *   an ambiguous cross-bundle reference aborts the whole run untouched.
 * - A file is skipped when conversion fails, is animated, is not smaller,
 *   or a same-stem .webp already exists.
 * - References are verified after rewriting and before originals are
 *   deleted. In CI the commit only happens when this script exits 0.
 * - Only the given root is touched. static/covers is never modified.
 */
const fs = require('node:fs');
const path = require('node:path');
const { convertImageToWebp } = require('./notion-renderer');

const TEXT_FILE = /\.(md|html)$/i;

function walkFiles(root) {
  const files = [];
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    const full = path.join(root, entry.name);
    if (entry.isDirectory()) files.push(...walkFiles(full));
    else if (entry.isFile()) files.push(full);
  }
  return files;
}

function referencePattern(name) {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // A filename reference, not a longer name that merely contains it.
  return new RegExp(`(?<![A-Za-z0-9_-])${escaped}(?![A-Za-z0-9])`, 'g');
}

async function convertImagesToWebp({ root, minBytes = 100000, quality = 80, includeJpeg = false, dryRun = false, logger = console } = {}) {
  if (!root || !fs.existsSync(root)) throw new Error(`Root does not exist: ${root}`);
  const extensions = includeJpeg ? /\.(png|jpe?g)$/i : /\.png$/i;
  const allFiles = walkFiles(root);
  const candidates = allFiles.filter(file => extensions.test(file) && fs.statSync(file).size > minBytes);

  // Phase 1: plan every conversion in memory. Nothing is written yet.
  const planned = [];
  const skipped = [];
  for (const file of candidates) {
    const dir = path.dirname(file);
    const oldName = path.basename(file);
    const newName = oldName.replace(/\.[^.]+$/, '.webp');
    const target = path.join(dir, newName);
    const before = fs.statSync(file).size;
    if (fs.existsSync(target)) {
      skipped.push({ file, reason: 'target-exists', before });
      continue;
    }
    let converted = null;
    try {
      converted = await convertImageToWebp(fs.readFileSync(file), { quality });
    } catch {
      converted = null;
    }
    if (!converted) {
      skipped.push({ file, reason: 'not-convertible', before });
      continue;
    }
    if (converted.length >= before) {
      skipped.push({ file, reason: 'not-smaller', before, after: converted.length });
      continue;
    }
    planned.push({ file, dir, oldName, newName, target, before, after: converted.length, bytes: converted });
  }

  // Phase 2: validate references before writing. A reference inside the
  // owning bundle is rewritten in place. A reference from another bundle is
  // only safe to rewrite when every copy of that basename is being converted
  // to the same new name; otherwise abort untouched rather than guess.
  const textFiles = allFiles.filter(file => TEXT_FILE.test(file));
  const texts = new Map(textFiles.map(file => [file, fs.readFileSync(file, 'utf8')]));
  const plannedByBasename = new Map();
  for (const item of planned) {
    const group = plannedByBasename.get(item.oldName) || [];
    group.push(item);
    plannedByBasename.set(item.oldName, group);
  }
  const copiesByBasename = new Map();
  for (const file of allFiles) {
    const name = path.basename(file);
    if (!extensions.test(name)) continue;
    const group = copiesByBasename.get(name) || [];
    group.push(file);
    copiesByBasename.set(name, group);
  }
  const rewrites = new Map(); // text file -> Map(oldName -> newName)
  let references = 0;
  for (const [oldName, group] of plannedByBasename) {
    const pattern = referencePattern(oldName);
    const allCopiesConvert = (copiesByBasename.get(oldName) || []).length === group.length;
    for (const [textFile, text] of texts) {
      const matches = text.match(pattern);
      if (!matches) continue;
      const ownBundle = group.some(item => item.dir === path.dirname(textFile));
      if (!ownBundle && !allCopiesConvert) {
        throw new Error(
          `Ambiguous reference to ${oldName} in ${textFile}: not every copy is being converted. Aborting without changes.`
        );
      }
      references += matches.length;
      const fileRewrites = rewrites.get(textFile) || new Map();
      fileRewrites.set(oldName, group[0].newName);
      rewrites.set(textFile, fileRewrites);
    }
  }

  const summary = {
    root,
    minBytes,
    quality,
    includeJpeg,
    dryRun,
    candidates: candidates.length,
    converted: planned.length,
    skipped: skipped.length,
    references,
    bytesBefore: planned.reduce((sum, item) => sum + item.before, 0),
    bytesAfter: planned.reduce((sum, item) => sum + item.after, 0),
  };
  summary.bytesFreed = summary.bytesBefore - summary.bytesAfter;

  if (dryRun) {
    for (const item of planned) logger.log(`would convert: ${item.file} ${item.before} -> ${item.after}`);
    for (const item of skipped) logger.log(`would skip (${item.reason}): ${item.file}`);
    logger.log(`dry-run summary: ${JSON.stringify(summary)}`);
    return { ...summary, plannedItems: planned, skippedItems: skipped };
  }

  // Phase 3: write WebP files and rewrite references.
  for (const item of planned) fs.writeFileSync(item.target, item.bytes, { flag: 'wx' });
  for (const [textFile, fileRewrites] of rewrites) {
    let text = texts.get(textFile);
    for (const [oldName, newName] of fileRewrites) text = text.replace(referencePattern(oldName), newName);
    fs.writeFileSync(textFile, text);
  }

  // Phase 4: verify before deleting originals. No reference to a converted
  // filename may remain, and every rewritten reference must resolve.
  for (const textFile of textFiles) {
    const text = fs.readFileSync(textFile, 'utf8');
    for (const item of planned) {
      if (referencePattern(item.oldName).test(text)) {
        throw new Error(`Reference to ${item.oldName} remains in ${textFile}. Originals were not deleted.`);
      }
    }
  }
  for (const item of planned) {
    if (!fs.existsSync(item.target) || fs.statSync(item.target).size !== item.after) {
      throw new Error(`Converted file missing or truncated: ${item.target}. Originals were not deleted.`);
    }
  }

  // Phase 5: delete originals and report.
  for (const item of planned) fs.unlinkSync(item.file);
  for (const item of planned) logger.log(`converted: ${item.file} ${item.before} -> ${item.after}`);
  for (const item of skipped) logger.log(`skipped (${item.reason}): ${item.file}`);
  logger.log(`summary: ${JSON.stringify(summary)}`);
  return { ...summary, plannedItems: planned, skippedItems: skipped };
}

function parseArgs(argv) {
  const options = { root: 'content/posts' };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--dry-run') options.dryRun = true;
    else if (arg === '--include-jpeg') options.includeJpeg = true;
    else if (arg === '--root') options.root = argv[++i];
    else if (arg === '--min-bytes') options.minBytes = Number(argv[++i]);
    else if (arg === '--quality') options.quality = Number(argv[++i]);
    else throw new Error(`Unknown argument: ${arg}`);
  }
  if (options.minBytes !== undefined && (!Number.isFinite(options.minBytes) || options.minBytes < 0)) {
    throw new Error('--min-bytes must be a non-negative number');
  }
  if (options.quality !== undefined && (!Number.isFinite(options.quality) || options.quality < 1 || options.quality > 100)) {
    throw new Error('--quality must be between 1 and 100');
  }
  return options;
}

if (require.main === module) {
  convertImagesToWebp(parseArgs(process.argv.slice(2))).catch(error => {
    console.error(error.message);
    process.exit(1);
  });
}

module.exports = { convertImagesToWebp, parseArgs };
