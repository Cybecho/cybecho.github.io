'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const sharp = require('sharp');
const { convertImagesToWebp } = require('../scripts/convert-images-to-webp');

const temp = t => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'convert-webp-')); t.after(() => fs.rmSync(dir, { recursive: true, force: true })); return dir; };
const quiet = { log() {} };
async function noisePng(width = 200, height = 200) {
  return sharp(crypto.randomBytes(width * height * 3), { raw: { width, height, channels: 3 } }).png().toBuffer();
}
function bundle(root, slug, markdown, files = {}) {
  const dir = path.join(root, slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.md'), markdown);
  for (const [name, bytes] of Object.entries(files)) fs.writeFileSync(path.join(dir, name), bytes);
  return dir;
}

test('converts large PNGs, rewrites body and featured_image references, deletes originals', async t => {
  const root = temp(t);
  const big = await noisePng();
  const small = await sharp({ create: { width: 2, height: 2, channels: 3, background: '#123456' } }).png().toBuffer();
  const a = bundle(root, 'post-a',
    '---\nfeatured_image: "image_aaaaaaaaaaaa.png"\n---\n![Image](image_aaaaaaaaaaaa.png)\n\n![Cover](https://cybecho.github.io/covers/post1-diagram.webp)\n',
    { 'image_aaaaaaaaaaaa.png': big, 'image_bbbbbbbbbbbb.png': small });
  const summary = await convertImagesToWebp({ root, minBytes: 1000, logger: quiet });
  assert.equal(summary.candidates, 1);
  assert.equal(summary.converted, 1);
  assert.equal(summary.references, 2);
  assert.ok(summary.bytesFreed > 0);
  assert.equal(fs.existsSync(path.join(a, 'image_aaaaaaaaaaaa.png')), false);
  const webp = fs.readFileSync(path.join(a, 'image_aaaaaaaaaaaa.webp'));
  assert.equal((await sharp(webp).metadata()).format, 'webp');
  assert.ok(webp.length < big.length);
  const markdown = fs.readFileSync(path.join(a, 'index.md'), 'utf8');
  assert.match(markdown, /featured_image: "image_aaaaaaaaaaaa\.webp"/);
  assert.match(markdown, /!\[Image\]\(image_aaaaaaaaaaaa\.webp\)/);
  assert.match(markdown, /covers\/post1-diagram\.webp/);
  // Below-threshold PNG is untouched.
  assert.deepEqual(fs.readFileSync(path.join(a, 'image_bbbbbbbbbbbb.png')), small);
});

test('dry run reports the plan without changing any file', async t => {
  const root = temp(t);
  const big = await noisePng();
  const a = bundle(root, 'post-a', '![Image](image_aaaaaaaaaaaa.png)\n', { 'image_aaaaaaaaaaaa.png': big });
  const summary = await convertImagesToWebp({ root, minBytes: 1000, dryRun: true, logger: quiet });
  assert.equal(summary.converted, 1);
  assert.ok(summary.bytesFreed > 0);
  assert.deepEqual(fs.readFileSync(path.join(a, 'image_aaaaaaaaaaaa.png')), big);
  assert.equal(fs.existsSync(path.join(a, 'image_aaaaaaaaaaaa.webp')), false);
  assert.equal(fs.readFileSync(path.join(a, 'index.md'), 'utf8'), '![Image](image_aaaaaaaaaaaa.png)\n');
});

test('skips when the WebP target already exists', async t => {
  const root = temp(t);
  const big = await noisePng();
  const a = bundle(root, 'post-a', '![Image](image_aaaaaaaaaaaa.png)\n',
    { 'image_aaaaaaaaaaaa.png': big, 'image_aaaaaaaaaaaa.webp': 'existing' });
  const summary = await convertImagesToWebp({ root, minBytes: 1000, logger: quiet });
  assert.equal(summary.converted, 0);
  assert.equal(summary.skipped, 1);
  assert.deepEqual(fs.readFileSync(path.join(a, 'image_aaaaaaaaaaaa.png')), big);
  assert.equal(fs.readFileSync(path.join(a, 'image_aaaaaaaaaaaa.webp'), 'utf8'), 'existing');
  assert.match(fs.readFileSync(path.join(a, 'index.md'), 'utf8'), /image_aaaaaaaaaaaa\.png/);
});

test('cross-bundle reference is rewritten when every copy converts', async t => {
  const root = temp(t);
  const big = await noisePng();
  bundle(root, 'post-a', '![Image](image_aaaaaaaaaaaa.png)\n', { 'image_aaaaaaaaaaaa.png': big });
  const b = bundle(root, 'post-b', 'See ![Image](../post-a/image_aaaaaaaaaaaa.png) and image_aaaaaaaaaaaa.png\n');
  const summary = await convertImagesToWebp({ root, minBytes: 1000, logger: quiet });
  assert.equal(summary.converted, 1);
  assert.equal(summary.references, 3);
  assert.doesNotMatch(fs.readFileSync(path.join(b, 'index.md'), 'utf8'), /image_aaaaaaaaaaaa\.png/);
});

test('ambiguous cross-bundle reference aborts before writing anything', async t => {
  const root = temp(t);
  const big = await noisePng();
  const small = await sharp({ create: { width: 2, height: 2, channels: 3, background: '#123456' } }).png().toBuffer();
  const a = bundle(root, 'post-a', '![Image](image_aaaaaaaaaaaa.png)\n', { 'image_aaaaaaaaaaaa.png': big });
  // Same basename, different (small) copy that will not be converted, plus a
  // third bundle referencing the basename: rewriting would break one of them.
  bundle(root, 'post-b', '![Image](image_aaaaaaaaaaaa.png)\n', { 'image_aaaaaaaaaaaa.png': small });
  bundle(root, 'post-c', '![Image](image_aaaaaaaaaaaa.png)\n');
  await assert.rejects(convertImagesToWebp({ root, minBytes: 1000, logger: quiet }), /Ambiguous reference/);
  assert.deepEqual(fs.readFileSync(path.join(a, 'image_aaaaaaaaaaaa.png')), big);
  assert.equal(fs.existsSync(path.join(a, 'image_aaaaaaaaaaaa.webp')), false);
  assert.match(fs.readFileSync(path.join(a, 'index.md'), 'utf8'), /image_aaaaaaaaaaaa\.png/);
});
