'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

// Convert a PNG/JPEG file to WebP (q80) only when the result is smaller.
// On any failure or size increase the original file is left untouched.
// Returns { converted, output, before, after, reason? } where `output` is
// the file that should be referenced afterwards.
async function convertToWebpIfSmaller(file, options = {}) {
  const quality = options.quality ?? 80;
  const before = fs.statSync(file).size;
  const output = file.replace(/\.(?:png|jpe?g)$/i, '.webp');
  if (output === file) return { converted: false, output: file, before, after: before, reason: 'not-png-jpeg' };
  if (fs.existsSync(output)) return { converted: false, output: file, before, after: before, reason: 'webp-exists' };
  const temporary = `${output}.${crypto.randomUUID()}.part`;
  try {
    const sharp = require('sharp');
    const image = sharp(file, { failOn: 'error', limitInputPixels: 40 * 1000 * 1000 });
    const metadata = await image.metadata();
    if (!['png', 'jpeg'].includes(metadata.format)) {
      return { converted: false, output: file, before, after: before, reason: `format-${metadata.format}` };
    }
    await image.rotate().webp({ quality }).toFile(temporary);
    const after = fs.statSync(temporary).size;
    if (!after || after >= before) {
      return { converted: false, output: file, before, after: before, reason: 'not-smaller' };
    }
    // Verify the produced WebP decodes before accepting it.
    const check = await sharp(temporary, { failOn: 'error' }).metadata();
    if (check.format !== 'webp' || !check.width || !check.height) {
      return { converted: false, output: file, before, after: before, reason: 'invalid-webp' };
    }
    fs.renameSync(temporary, output);
    return { converted: true, output, before, after };
  } catch (error) {
    return { converted: false, output: file, before, after: before, reason: `error:${error.message}` };
  } finally {
    fs.rmSync(temporary, { force: true });
  }
}

module.exports = { convertToWebpIfSmaller };
