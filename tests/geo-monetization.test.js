'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const repo = path.resolve(__dirname, '..');
const hugo = process.env.HUGO_BINARY || 'hugo';
const sourcePost = '윈도우-win-+-L-비활성화-하기';
const publishedPost = '윈도우-win-+-l-비활성화-하기';

function metaTags(html, key) {
  const k = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`<meta\\b(?=[^>]*\\b(?:name|property)=(?:"${k}"|'${k}'|${k}(?![\\w:-])))[^>]*>`, 'gi');
  return html.match(re) || [];
}

function attr(tag, name) {
  const match = tag.match(new RegExp(`\\b${name}=(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`));
  assert.ok(match, tag);
  return match[1] ?? match[2] ?? match[3];
}

function build(t, { ads = false } = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'geo-test-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const content = path.join(root, 'content');
  const data = path.join(root, 'data');
  const dest = path.join(root, 'public');
  fs.mkdirSync(path.join(content, 'go'), { recursive: true });
  fs.mkdirSync(data);
  fs.cpSync(path.join(repo, 'content/go/_content.gotmpl'), path.join(content, 'go/_content.gotmpl'));
  fs.cpSync(path.join(repo, 'content/go/_index.md'), path.join(content, 'go/_index.md'));
  fs.mkdirSync(path.join(content, 'posts', sourcePost), { recursive: true });
  fs.cpSync(
    path.join(repo, 'content/posts', sourcePost, 'index.md'),
    path.join(content, 'posts', sourcePost, 'index.md')
  );
  fs.mkdirSync(path.join(content, 'posts/slug-only'), { recursive: true });
  fs.writeFileSync(path.join(content, 'posts/slug-only/index.md'), `---
title: "Slug only"
date: 2024-02-02
description: "Only the slug matches."
tags: ["zzz"]
---

Slug only body.
`);
  fs.mkdirSync(path.join(content, 'posts/tag-page'), { recursive: true });
  fs.writeFileSync(path.join(content, 'posts/tag-page/index.md'), `---
title: "Tag page"
date: 2024-03-03
tags: ["Widgets"]
---

Tag page body.
`);
  fs.mkdirSync(path.join(content, 'posts/series-page'), { recursive: true });
  fs.writeFileSync(path.join(content, 'posts/series-page/index.md'), `---
title: "Series page"
date: 2024-04-04
series: ["Fixture Series"]
tags: ["zzz"]
---

Series page body.
`);
  fs.mkdirSync(path.join(content, 'posts/quiet'), { recursive: true });
  fs.writeFileSync(path.join(content, 'posts/quiet/index.md'), `---
title: "Quiet page"
date: 2024-05-05
tags: ["zzz"]
---

Quiet body with "quotes".
`);
  fs.mkdirSync(path.join(content, 'posts/true-nas'), { recursive: true });
  fs.writeFileSync(path.join(content, 'posts/true-nas/index.md'), `---
title: "True NAS build"
date: 2024-05-06
tags: ["zzz"]
---

NAS hardware notes.
`);
  fs.mkdirSync(path.join(content, 'posts/personas'), { recursive: true });
  fs.writeFileSync(path.join(content, 'posts/personas/index.md'), `---
title: "Nemotron Personas daily"
date: 2024-05-07
tags: ["zzz"]
---

Personas are not a NAS.
`);
  fs.mkdirSync(path.join(content, 'writing/fixture-essay'), { recursive: true });
  fs.writeFileSync(path.join(content, 'writing/fixture-essay/index.md'), `---
title: "Fixture essay"
date: 2024-06-07
description: "Written by hand."
---

Fixture essay body.
`);
  fs.mkdirSync(path.join(content, 'archives'), { recursive: true });
  fs.writeFileSync(path.join(content, 'archives/sample-archive.md'), `---
title: "Archive sample"
date: 2024-06-06
description: "Archive \\"quoted\\" summary."
tags: ["zzz"]
---

Archive body with "quotes".
`);
  const entry = ({ slug, enabled = true, partner = 'official', tags = '["widgets"]', series = '[]', posts = '[]', keywords = '[]' }) => `- slug: ${slug}
  title: "${slug}"
  description: "Fixture link ${slug}."
  partner: ${partner}
  url: "https://www.rfc-editor.org/rfc/rfc9110"
  category: docs
  tags: ${tags}
  series: ${series}
  post_slugs: ${posts}
  title_keywords: ${keywords}
  disclosure: ""
  enabled: ${enabled}
`;
  fs.writeFileSync(path.join(data, 'affiliates.yaml'), [
    entry({ slug: 'fixture-one', partner: 'coupang', series: '["Fixture Series"]', posts: '["slug-only"]' }),
    entry({ slug: 'fixture-two' }),
    entry({ slug: 'fixture-three' }),
    entry({ slug: 'fixture-four', keywords: '["nas"]' }),
    entry({ slug: 'fixture-off', enabled: false, partner: 'coupang', series: '["Fixture Series"]', posts: '["slug-only"]' }),
  ].join('\n'));
  const overlay = path.join(root, 'overlay.toml');
  let overlayText = `dataDir = ${JSON.stringify(data)}\n`;
  if (ads) {
    overlayText += `[params.ads]
enabled = true
adsenseClient = "ca-pub-0000000000000000"
slotTop = "1111111111"
slotBottom = "2222222222"
`;
  }
  fs.writeFileSync(overlay, overlayText);
  execFileSync(hugo, [
    '--source', repo,
    '--contentDir', content,
    '--destination', dest,
    '--config', `${path.join(repo, 'hugo.toml')},${overlay}`,
    '--gc', '--minify', '--buildFuture',
  ], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  return dest;
}

test('coupang affiliate catalog publishes four reviewed short links', () => {
  const text = fs.readFileSync(path.join(repo, 'data/affiliates.yaml'), 'utf8');
  for (const slug of ['dc-dc-buck', 'anker-65w', 'n100-minipc', 'keychron-c2-pro']) {
    assert.match(text, new RegExp(`^- slug: ${slug}$`, 'm'));
  }
  assert.equal((text.match(/^ {2}enabled:\s*true\s*$/gm) || []).length, 4);
  assert.equal((text.match(/enabled:\s*false/g) || []).length, 0);
  assert.equal((text.match(/^ {2}partner:\s*coupang\s*$/gm) || []).length, 4);
  assert.match(text, /https:\/\/link\.coupang\.com\/a\/jq7xsnytBA/);
  assert.match(text, /https:\/\/link\.coupang\.com\/a\/jq7AKfeECq/);
  assert.match(text, /https:\/\/link\.coupang\.com\/a\/jq7BPXSAx2/);
  assert.match(text, /https:\/\/link\.coupang\.com\/a\/jq7zYtEMSa/);
  assert.doesNotMatch(text, /placeholder-coupang|placeholder-aliexpress|placeholder-amazon/);
  assert.doesNotMatch(text, /[?&](?:subid|partner_id|tag)=/i);
  const notice = fs.readFileSync(path.join(repo, 'layouts/partials/affiliate-disclosure.html'), 'utf8');
  assert.match(notice, /이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다\./);
});

test('go redirects, markdown, ads, and description quotes', t => {
  const pub = build(t);
  const quoteHtml = fs.readFileSync(path.join(pub, 'posts', publishedPost, 'index.html'), 'utf8');
  for (const key of ['description', 'og:description', 'twitter:description']) {
    const tags = metaTags(quoteHtml, key);
    assert.ok(tags.length >= 1, key);
    for (const tag of tags) {
      const content = attr(tag, 'content');
      assert.equal(content.includes('&#34;'), false, tag);
      assert.equal(content.includes('&amp;#34;'), false, tag);
      assert.match(content, /Win \+ L/);
      assert.match(content, /"/);
    }
  }
  const scripts = [...quoteHtml.matchAll(/<script\b[^>]*ld\+json[^>]*>([\s\S]*?)<\/script>/g)].map(match => match[1]);
  assert.ok(scripts.length >= 1);
  const article = scripts.map(raw => JSON.parse(raw)).find(item => item.description && String(item.description).includes('Win'));
  assert.ok(article);
  const articleRaw = scripts.find(raw => raw.includes('BlogPosting'));
  assert.ok(articleRaw);
  assert.equal(articleRaw.includes('&#34;'), false);
  assert.equal(articleRaw.includes('&amp;#34;'), false);
  assert.deepEqual(article['@type'], ['BlogPosting', 'TechArticle']);
  assert.match(article.description, /"/);
  assert.equal(article.speakable['@type'], 'SpeakableSpecification');
  assert.ok(article.speakable.cssSelector.includes('.article-summary'));

  const alternate = quoteHtml.match(/<link\b[^>]*type=(?:"text\/markdown"|'text\/markdown'|text\/markdown)[^>]*>/i);
  assert.ok(alternate, quoteHtml.slice(0, 2500));
  const href = attr(alternate[0], 'href');
  assert.match(href, /\/index\.md$/);
  const mdPath = path.join(pub, 'posts', publishedPost, 'index.md');
  assert.equal(decodeURIComponent(new URL(href).pathname), `/posts/${publishedPost}/index.md`);
  const mdBytes = fs.readFileSync(mdPath);
  const md = new TextDecoder('utf-8', { fatal: true }).decode(mdBytes);
  assert.match(md, new RegExp(`^# 윈도우 win \\+ L 비활성화 하기`));
  const canonical = md.match(/^- Canonical: (\S+)/m);
  assert.ok(canonical);
  assert.equal(decodeURIComponent(canonical[1]), `https://cybecho.github.io/posts/${publishedPost}/`);
  assert.match(md, /Published: 2023-11-02/);
  assert.match(md, /Modified: /);
  assert.match(md, /Series: .*Don't Hate Windows!/);
  assert.match(md, /Tags: .*WINDOWS/);
  assert.match(md, /Summary: .*Win \+ L/);
  assert.match(md, /레지스트리/);
  assert.doesNotMatch(md, /&#34;|&amp;#34;/);
  assert.match(quoteHtml, /article-summary/);
  assert.match(quoteHtml, /Markdown 원문/);
  assert.equal((quoteHtml.match(/<h1[\s>]/g) || []).length, 1);

  const archiveHtml = fs.readFileSync(path.join(pub, 'archives/sample-archive/index.html'), 'utf8');
  const archiveMd = new TextDecoder('utf-8', { fatal: true }).decode(fs.readFileSync(path.join(pub, 'archives/sample-archive/index.md')));
  assert.match(archiveHtml, /type=(?:"text\/markdown"|'text\/markdown'|text\/markdown)/);
  assert.match(archiveMd, /Canonical: https:\/\/cybecho\.github\.io\/archives\/sample-archive\//);
  assert.match(archiveMd, /Summary: .*quoted/);
  assert.match(archiveMd, /Archive body with "quotes"/);
  assert.equal((archiveHtml.match(/<h1[\s>]/g) || []).length, 1);
  const archiveDesc = metaTags(archiveHtml, 'description').map(tag => attr(tag, 'content')).join('\n');
  assert.equal(archiveDesc.includes('&#34;'), false);
  assert.equal(archiveDesc.includes('&amp;#34;'), false);
  assert.match(archiveDesc, /"/);

  const slugHtml = fs.readFileSync(path.join(pub, 'posts/slug-only/index.html'), 'utf8');
  assert.match(slugHtml, /affiliate-box/);
  assert.match(slugHtml, /rel=(?:"nofollow sponsored noopener noreferrer"|'nofollow sponsored noopener noreferrer')/);
  assert.match(slugHtml, /target=(?:"_blank"|'_blank'|_blank)\b/);
  assert.match(slugHtml, /이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다\./);
  assert.match(slugHtml, /\/privacy\//);
  assert.deepEqual(slugHtml.match(/\/go\/fixture-[a-z]+\//g), ['/go/fixture-one/']);

  const tagHtml = fs.readFileSync(path.join(pub, 'posts/tag-page/index.html'), 'utf8');
  assert.deepEqual(tagHtml.match(/\/go\/fixture-[a-z]+\//g), ['/go/fixture-one/', '/go/fixture-two/']);
  const seriesHtml = fs.readFileSync(path.join(pub, 'posts/series-page/index.html'), 'utf8');
  assert.deepEqual(seriesHtml.match(/\/go\/fixture-[a-z]+\//g), ['/go/fixture-one/']);
  const quietHtml = fs.readFileSync(path.join(pub, 'posts/quiet/index.html'), 'utf8');
  assert.doesNotMatch(quietHtml, /affiliate-box|affiliate-disclosure/);
  const nasHtml = fs.readFileSync(path.join(pub, 'posts/true-nas/index.html'), 'utf8');
  assert.deepEqual(nasHtml.match(/\/go\/fixture-[a-z]+\//g), ['/go/fixture-four/']);
  assert.doesNotMatch(nasHtml, /쿠팡 파트너스 활동의 일환으로/);
  const personasHtml = fs.readFileSync(path.join(pub, 'posts/personas/index.html'), 'utf8');
  assert.doesNotMatch(personasHtml, /affiliate-box|\/go\/fixture-/);
  assert.doesNotMatch(quietHtml, /ad-slot|class=(?:"adsbygoogle"|'adsbygoogle'|adsbygoogle)/);
  assert.equal((quietHtml.match(/<meta\b[^>]*google-adsense-account/g) || []).length, 1);
  assert.equal((quietHtml.match(/<script\b[^>]*adsbygoogle\.js\?client=ca-pub-7635338746258204/g) || []).length, 1);

  for (const slug of ['fixture-one', 'fixture-two', 'fixture-three', 'fixture-four']) {
    assert.equal(fs.existsSync(path.join(pub, 'go', slug, 'index.html')), true, slug);
  }
  assert.equal(fs.existsSync(path.join(pub, 'go/fixture-off/index.html')), false);
  const go = fs.readFileSync(path.join(pub, 'go/fixture-one/index.html'), 'utf8');
  assert.match(go, /noindex,\s*nofollow/);
  assert.match(go, /http-equiv=(?:"refresh"|'refresh'|refresh)/);
  assert.match(go, /content=(?:"0; url=https:\/\/www\.rfc-editor\.org\/rfc\/rfc9110"|'0; url=https:\/\/www\.rfc-editor\.org\/rfc\/rfc9110')/);
  assert.match(go, /window\.gtag\("event",\s*"affiliate_click"/);
  assert.match(go, /slug:\s*"fixture-one"/);
  assert.match(go, /transport_type:\s*"beacon"/);
  assert.match(go, /window\.gtag\s*&&\s*window\.gtag\(|if\s*\(\s*window\.gtag\s*\)/);
  assert.match(go, /window\.location\.replace\(/);
  assert.match(go, /https:\/\/www\.rfc-editor\.org\/rfc\/rfc9110/);
  assert.match(go, /rel=(?:"nofollow sponsored noopener noreferrer"|'nofollow sponsored noopener noreferrer')/);
  assert.match(go, /이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다\./);
  const goOfficial = fs.readFileSync(path.join(pub, 'go/fixture-two/index.html'), 'utf8');
  assert.doesNotMatch(goOfficial, /쿠팡 파트너스 활동의 일환으로/);

  const sitemap = fs.readFileSync(path.join(pub, 'sitemap.xml'), 'utf8');
  execFileSync('python3', ['-c', 'import sys, xml.etree.ElementTree as ET; ET.parse(sys.argv[1])', path.join(pub, 'sitemap.xml')]);
  assert.doesNotMatch(sitemap, /\/go\//);
  assert.doesNotMatch(sitemap, /\/index\.md/);
  assert.doesNotMatch(sitemap, /<loc>[^<]*\.md<\/loc>/);
  assert.match(sitemap, /slug-only/);

  const llms = fs.readFileSync(path.join(pub, 'llms.txt'), 'utf8');
  assert.match(llms, /index\.md/);
  assert.match(llms, /posts\/<slug>\/index\.md/);
  assert.doesNotMatch(llms, /\/go\//);
});

test('enabled ad slots render a CLS-safe unit and disabled slots render nothing', t => {
  const hugo = fs.readFileSync(path.join(repo, 'hugo.toml'), 'utf8');
  assert.match(hugo, /enabled = false/);
  assert.match(hugo, /slotTop = "1974794049"/);
  assert.match(hugo, /slotBottom = "7035549038"/);
  assert.match(hugo, /adsenseClient = "ca-pub-7635338746258204"/);

  const pub = build(t, { ads: true });
  const html = fs.readFileSync(path.join(pub, 'posts/quiet/index.html'), 'utf8');
  assert.match(html, /pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js\?client=ca-pub-0000000000000000/);
  assert.equal((html.match(/<script\b[^>]*adsbygoogle\.js/g) || []).length, 1);
  assert.equal((html.match(/<meta\b[^>]*google-adsense-account/g) || []).length, 1);
  assert.equal((html.match(/class=(?:"adsbygoogle"|'adsbygoogle'|adsbygoogle)/g) || []).length, 2);
  assert.match(html, /data-ad-slot=(?:"1111111111"|'1111111111'|1111111111)/);
  assert.match(html, /data-ad-slot=(?:"2222222222"|'2222222222'|2222222222)/);
  assert.match(html, /min-height:\s*280px/);
  assert.match(html, /overflow:\s*hidden/);
  assert.match(html, /data-ad-format=(?:"auto"|'auto'|auto)/);
  assert.match(html, /data-full-width-responsive=(?:"true"|'true'|true)/);
  assert.match(html, />광고</);
  const archiveOn = fs.readFileSync(path.join(pub, 'archives/sample-archive/index.html'), 'utf8');
  assert.equal((archiveOn.match(/class=(?:"adsbygoogle"|'adsbygoogle'|adsbygoogle)/g) || []).length, 2);
  assert.match(archiveOn, /data-ad-slot=(?:"1111111111"|'1111111111'|1111111111)/);
  assert.match(archiveOn, /data-ad-slot=(?:"2222222222"|'2222222222'|2222222222)/);
  assert.match(archiveOn, /data-ad-format=(?:"auto"|'auto'|auto)/);
  assert.match(archiveOn, /data-full-width-responsive=(?:"true"|'true'|true)/);
  const topAt = archiveOn.search(/ad-slot-top/);
  const bottomAt = archiveOn.search(/ad-slot-bottom/);
  const relatedAt = archiveOn.search(/post-nav/);
  assert.ok(topAt >= 0 && bottomAt > topAt && relatedAt > bottomAt);
  const quietOff = build(t);
  const off = fs.readFileSync(path.join(quietOff, 'posts/quiet/index.html'), 'utf8');
  assert.doesNotMatch(off, /ad-slot|class=(?:"adsbygoogle"|'adsbygoogle'|adsbygoogle)/);
  assert.equal((off.match(/<ins\b[^>]*adsbygoogle/g) || []).length, 0);
  const archiveOff = fs.readFileSync(path.join(quietOff, 'archives/sample-archive/index.html'), 'utf8');
  assert.equal((archiveOff.match(/<ins\b[^>]*adsbygoogle/g) || []).length, 0);
  assert.equal((archiveOff.match(/<meta\b[^>]*google-adsense-account/g) || []).length, 1);
  assert.equal((archiveOff.match(/<script\b[^>]*adsbygoogle\.js\?client=ca-pub-7635338746258204/g) || []).length, 1);
  assert.equal((off.match(/<meta\b[^>]*google-adsense-account/g) || []).length, 1);
  assert.equal((off.match(/<script\b[^>]*adsbygoogle\.js\?client=ca-pub-7635338746258204/g) || []).length, 1);
  assert.equal(
    fs.readFileSync(path.join(quietOff, 'ads.txt'), 'utf8'),
    'google.com, pub-7635338746258204, DIRECT, f08c47fec0942fa0\n'
  );
});

test('homepage shows recent items per board and series stay in JSON-LD', t => {
  const pub = build(t);
  const html = fs.readFileSync(path.join(pub, 'index.html'), 'utf8');
  const centerAt = html.search(/<main\b[^>]*\brole=(?:"main"|'main'|main)\b/);
  assert.ok(centerAt >= 0);
  const center = html.slice(centerAt, html.indexOf('</main>', centerAt));
  const sectionTitle = String.raw`class=(?:"www_sectiontitle"|'www_sectiontitle'|www_sectiontitle)\b[^>]*>`;
  const headings = [...center.matchAll(new RegExp(`${sectionTitle}([^<]*)<`, 'g'))].map(match => match[1].trim());

  assert.deepEqual(headings, ['Posts', 'Archives', 'AI Slop']);
  assert.doesNotMatch(html, /affiliate-box|affiliate-disclosure|\/go\/fixture-/);
  const recentAt = center.search(new RegExp(`${sectionTitle}\\s*Posts`));
  assert.ok(recentAt >= 0);
  assert.doesNotMatch(center, /본질에 몰입하는 엔지니어 입니다/);
  assert.doesNotMatch(center, /시리즈<\/a>\s*·/);
  assert.doesNotMatch(center, /aria-label=(?:"시리즈"|'시리즈'|시리즈)\b/);
  assert.doesNotMatch(html, /시리즈<\/a>\s*·\s*<a\b[^>]*>\s*아카이브/);
  assert.doesNotMatch(center, /visually-hidden|sr-only/);
  for (const board of ['/writing/', '/archives/', '/posts/']) {
    assert.match(center, new RegExp(`href=["']?[^"' >]*${board}["']?>\\.\\.\\.더보기<`));
  }
  assert.match(fs.readFileSync(path.join(pub, 'writing/index.html'), 'utf8'), /Fixture essay/);
  assert.match(center, /Fixture essay/);

  const sideAt = html.search(/\bid=(?:"sidebar"|'sidebar'|sidebar)\b/);
  assert.ok(sideAt >= 0 && sideAt < centerAt);
  const sidebar = html.slice(sideAt, html.indexOf('</aside>', sideAt));
  assert.match(sidebar, /<b>Site Map:<\/b>/);
  assert.match(sidebar, /sidebar-heading[^>]*><b>Series:<\/b><\/a>/);
  assert.match(sidebar, /<b>Popular Tags:<\/b>/);
  assert.match(sidebar, /\/series\//);
  assert.match(sidebar, /\/archives\//);
  assert.match(sidebar, /\/tags\//);
  assert.match(sidebar, /\/about\//);
  assert.doesNotMatch(sidebar, /magic-search|Magic Search/);
  const menuOrder = [...sidebar.matchAll(/sidebar-link[^>]*>([^<]+)<\/a>/g)].map(m => m[1].trim()).slice(0, 5);
  assert.deepEqual(menuOrder, ['Home', 'Posts', 'Archives', 'AI Slop', 'About']);

  const blocks = [...html.matchAll(/<script\b[^>]*ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map(match => JSON.parse(match[1]));
  const website = blocks.find(block => block['@type'] === 'WebSite');
  const person = blocks.find(block => block['@type'] === 'Person');
  const collection = blocks.find(block => block['@type'] === 'CollectionPage');
  assert.ok(website);
  assert.ok(person);
  assert.equal(person['@type'], 'Person');
  assert.ok(collection);
  assert.equal(collection.mainEntity['@type'], 'ItemList');
  assert.equal(collection.mainEntity.numberOfItems, collection.mainEntity.itemListElement.length);
  assert.ok(collection.mainEntity.numberOfItems >= 1);
  const fixture = collection.mainEntity.itemListElement.find(item => item.name === 'Fixture Series');
  assert.ok(fixture);
  assert.match(fixture.url, /\/series\//);
  assert.equal(typeof fixture.position, 'number');
  assert.deepEqual(website.hasPart.map(part => part.name), ['시리즈', '아카이브', '태그', '소개']);
  for (const part of website.hasPart) {
    assert.match(part.url, /^https:\/\/cybecho\.github\.io\//);
  }

  const seriesPage = fs.readFileSync(path.join(pub, 'series/index.html'), 'utf8');
  assert.match(seriesPage, /Fixture Series/);
  const llms = fs.readFileSync(path.join(pub, 'llms.txt'), 'utf8');
  assert.match(llms, /## 시리즈/);
  assert.match(llms, /Fixture Series/);
  const sitemap = fs.readFileSync(path.join(pub, 'sitemap.xml'), 'utf8');
  execFileSync('python3', ['-c', 'import sys, xml.etree.ElementTree as ET; ET.parse(sys.argv[1])', path.join(pub, 'sitemap.xml')]);
  assert.match(sitemap, /\/series\//);
});
