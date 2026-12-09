'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const sharp = require('sharp');
const { convertToWebpIfSmaller } = require('../scripts/webp-convert');
const { convertLargePngs } = require('../scripts/convert-images-webp');
const { createRenderer } = require('../scripts/notion-renderer');

const temp = t => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'webp-')); t.after(() => fs.rmSync(dir, { recursive: true, force: true })); return dir; };
// Noisy image: PNG stays large, WebP q80 is much smaller.
async function noisyPng(file, size = 400) {
  const raw = Buffer.alloc(size * size * 3);
  let seed = 42;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    const i = (y * size + x) * 3, n = (seed % 17) - 8;
    raw[i] = Math.max(0, Math.min(255, x * 255 / size + n));
    raw[i + 1] = Math.max(0, Math.min(255, y * 255 / size + n));
    raw[i + 2] = Math.max(0, Math.min(255, (x + y) * 255 / (2 * size) + n));
  }
  await sharp(raw, { raw: { width: size, height: size, channels: 3 } }).png().toFile(file);
}

test('convertToWebpIfSmaller converts PNG and JPEG, keeps original on failure', async t => {
  const dir = temp(t);
  const png = path.join(dir, 'a.png');
  await noisyPng(png);
  const result = await convertToWebpIfSmaller(png);
  assert.equal(result.converted, true);
  assert.ok(result.after < result.before);
  assert.equal((await sharp(result.output).metadata()).format, 'webp');

  const bad = path.join(dir, 'bad.png');
  fs.writeFileSync(bad, 'not an image');
  const failed = await convertToWebpIfSmaller(bad);
  assert.equal(failed.converted, false);
  assert.equal(fs.readFileSync(bad, 'utf8'), 'not an image');
  assert.equal(fs.existsSync(path.join(dir, 'bad.webp')), false);
});

test('convertLargePngs converts >100KB PNG, rewrites references, verifies', async t => {
  const dir = temp(t);
  const content = path.join(dir, 'content');
  const bundle = path.join(content, 'posts', 'post1');
  fs.mkdirSync(bundle, { recursive: true });
  const big = path.join(bundle, 'image_aaaaaaaaaaaa.png');
  await noisyPng(big);
  assert.ok(fs.statSync(big).size > 100 * 1024);
  const small = path.join(bundle, 'image_bbbbbbbbbbbb.png');
  await sharp({ create: { width: 4, height: 4, channels: 3, background: '#123456' } }).png().toFile(small);
  fs.writeFileSync(path.join(bundle, 'index.md'),
    '---\nfeatured_image: "image_aaaaaaaaaaaa.png"\n---\n![x](image_aaaaaaaaaaaa.png)\n![y](image_bbbbbbbbbbbb.png)\n');

  const result = await convertLargePngs(path.join(content, 'posts'), content);
  assert.equal(result.converted, 1);
  assert.ok(result.after < result.before);
  assert.equal(fs.existsSync(big), false);
  assert.equal(fs.existsSync(path.join(bundle, 'image_aaaaaaaaaaaa.webp')), true);
  assert.equal(fs.existsSync(small), true);
  const md = fs.readFileSync(path.join(bundle, 'index.md'), 'utf8');
  assert.equal(md.includes('image_aaaaaaaaaaaa.png'), false);
  assert.equal(md.includes('image_aaaaaaaaaaaa.webp'), true);
  assert.equal(md.includes('image_bbbbbbbbbbbb.png'), true);
});

test('convertLargePngs handles duplicate basenames in different directories', async t => {
  const dir = temp(t);
  const content = path.join(dir, 'content');
  const bundleA = path.join(content, 'posts', 'post-a');
  const bundleB = path.join(content, 'posts', 'post-b');
  const bundleC = path.join(content, 'posts', 'post-c');
  for (const bundle of [bundleA, bundleB, bundleC]) fs.mkdirSync(bundle, { recursive: true });
  const name = 'image_930cd83af0f55a1437a8336d.png';
  // Same basename, large in A and B (both convert), small in C (stays).
  await noisyPng(path.join(bundleA, name));
  await noisyPng(path.join(bundleB, name));
  await sharp({ create: { width: 4, height: 4, channels: 3, background: '#123456' } })
    .png().toFile(path.join(bundleC, name));
  fs.writeFileSync(path.join(bundleA, 'index.md'), `![x](${name})\n![y](../post-c/${name})\n`);
  fs.writeFileSync(path.join(bundleB, 'index.md'), `![x](./${name})\n![z](/posts/post-a/${name})\n`);
  fs.writeFileSync(path.join(bundleC, 'index.md'), `![x](${name})\n`);

  const result = await convertLargePngs(path.join(content, 'posts'), content);
  assert.equal(result.converted, 2);
  assert.equal(fs.existsSync(path.join(bundleA, name.replace('.png', '.webp'))), true);
  assert.equal(fs.existsSync(path.join(bundleB, name.replace('.png', '.webp'))), true);
  assert.equal(fs.existsSync(path.join(bundleA, name)), false);
  assert.equal(fs.existsSync(path.join(bundleB, name)), false);
  assert.equal(fs.existsSync(path.join(bundleC, name)), true);
  // Bare sibling references rewritten in A and B, kept in C; path
  // references follow the directory they point at.
  assert.equal(fs.readFileSync(path.join(bundleA, 'index.md'), 'utf8'),
    `![x](${name.replace('.png', '.webp')})\n![y](../post-c/${name})\n`);
  assert.equal(fs.readFileSync(path.join(bundleB, 'index.md'), 'utf8'),
    `![x](./${name.replace('.png', '.webp')})\n![z](/posts/post-a/${name.replace('.png', '.webp')})\n`);
  assert.equal(fs.readFileSync(path.join(bundleC, 'index.md'), 'utf8'), `![x](${name})\n`);
});

test('convertLargePngs aborts on ambiguous bare duplicate reference, changing nothing', async t => {
  const dir = temp(t);
  const content = path.join(dir, 'content');
  const bundleA = path.join(content, 'posts', 'post-a');
  const bundleB = path.join(content, 'posts', 'post-b');
  const bundleC = path.join(content, 'posts', 'post-c');
  for (const bundle of [bundleA, bundleB, bundleC]) fs.mkdirSync(bundle, { recursive: true });
  const name = 'image_930cd83af0f55a1437a8336d.png';
  await noisyPng(path.join(bundleA, name));
  await noisyPng(path.join(bundleB, name));
  fs.writeFileSync(path.join(bundleA, 'index.md'), `![x](${name})\n`);
  fs.writeFileSync(path.join(bundleB, 'index.md'), `![x](${name})\n`);
  // Bare reference from a third directory: cannot tell A from B.
  fs.writeFileSync(path.join(bundleC, 'index.md'), `![x](${name})\n`);

  await assert.rejects(convertLargePngs(path.join(content, 'posts'), content), /Ambiguous bare reference/);
  for (const bundle of [bundleA, bundleB]) {
    assert.equal(fs.existsSync(path.join(bundle, name)), true);
    assert.equal(fs.existsSync(path.join(bundle, name.replace('.png', '.webp'))), false);
    assert.equal(fs.readFileSync(path.join(bundle, 'index.md'), 'utf8'), `![x](${name})\n`);
  }
});

test('sync converts newly downloaded PNG to WebP and reuses it next time', async t => {
  const dir = temp(t);
  const source = path.join(dir, 'source.png');
  await noisyPng(source);
  const client = { blocks: { children: { list: async () => ({ results: [{ type: 'image', image: { file: { url: 'https://example.com/a.png' } } }], has_more: false, next_cursor: null }) } } };
  let downloads = 0;
  const renderer = createRenderer(client, { delayMs: 0, downloadImage: async (url, dest) => { downloads++; fs.copyFileSync(source, dest); } });
  const first = await renderer.convertBlocks('root', dir);
  assert.match(first, /!\[Image\]\(image_[a-f0-9]+\.webp\)/);
  const second = await renderer.convertBlocks('root', dir);
  assert.equal(second, first);
  assert.equal(downloads, 1);
});
