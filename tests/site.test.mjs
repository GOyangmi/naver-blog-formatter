import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat, mkdir, mkdtemp, rm, symlink, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { bingSiteCode, content, domain, email, links, naverSiteCode, publicName } from '../tools/content.mjs';
import { contentPolicy, responseHeaders } from '../tools/security.mjs';
import { listFiles, preparePublish, publicFiles } from '../tools/publish.mjs';
import { companyData, llms } from '../tools/knowledge.mjs';
import { bloomIntro, introPaths, words } from '../tools/bloom-intro.mjs';
import { bloomFiles, bloomIntroPages, bloomPages } from '../tools/bloom-or-gloom.mjs';
import { robinFiles, robinPages } from '../tools/robin-black-hole.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const pages = ['index.html', 'en.html', 'privacy.html', 'privacy-en.html', '404.html'];
const read = (name) => readFile(resolve(root, name), 'utf8');
// one JSON block of schema.org data may stand in a page: browsers never run it. It is read and taken out before a page is searched for scripts.
const data = /<script type="application\/ld\+json">([^<]*)<\/script>/g;
const scriptless = async (name) => (await read(name)).replace(data, '');

test('both languages show each product with its release status and official store pages', async () => {
  for (const name of ['index.html', 'en.html']) {
    const html = await read(name);
    assert.match(html, /Subpath Laboratory/);
    assert.match(html, /의적 블랙홀/);
    assert.match(html, /PENGULP/);
    assert.doesNotMatch(html, /Freeze Tag|Penguins vs Seals|출시 준비 중|개발 중|Preparing for release|in development/);
    assert.equal((html.match(/class="status"/g) ?? []).length, 4);
    assert.equal((html.match(name === 'index.html' ? /class="status">출시</g : /class="status">Out now</g) ?? []).length, links.bloom.stores.length ? 3 : 2);
    assert.match(html, name === 'index.html' ? /12월 30일 Steam 출시 예정/ : /Coming to Steam on December 30/);
    assert.ok(html.includes(`href="./robin-black-hole/${name}"`));
    assert.ok(html.includes(`href="./bloom-or-gloom/${name}"`));
    for (const { site, stores } of Object.values(links)) {
      if (site) assert.ok(html.includes(`href="${site}"`), site);
      for (const [, url] of stores) assert.ok(html.includes(`href="${url[name === 'index.html' ? 'ko' : 'en'] ?? url}"`), name);
    }
    assert.doesNotMatch(html, /Plus|스테이지|HD.?2D|다운로드|download now/i);
  }
});

test('generated pages contain no trackers, forms or legacy blog tools', async () => {
  for (const name of pages) {
    const html = await scriptless(name);
    assert.doesNotMatch(html, /<script|<iframe|<form|adsbygoogle|googletagmanager|ca-pub-|localStorage|<input/i);
    assert.doesNotMatch(html, /블로거|블로그 안내|formatter|proofread|readability|guide-adsense/);
    assert.match(html, /href="mailto:jaesic@subpathlabo.com"|404/);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
    assert.match(html, /id="main"/);
    assert.doesNotMatch(html, /maximum-scale|user-scalable/);
  }
});

test('local assets, page links and fragment targets exist', async () => {
  for (const name of pages) {
    const html = await read(name);
    for (const [, value] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(?:https:|mailto:)/.test(value)) continue;
      const [pathname, fragment] = value.split('#');
      const cleanPath = pathname.split('?')[0];
      const target = cleanPath ? resolve(root, cleanPath === '/' ? 'index.html' : cleanPath.replace(/^\//, '')) : resolve(root, name);
      assert.ok(target.startsWith(root));
      assert.ok((await stat(target)).isFile(), `${name}: ${value}`);
      if (fragment) assert.ok((await readFile(target, 'utf8')).includes(`id="${fragment}"`), `${name}: ${value}`);
    }
    for (const image of html.matchAll(/<img\b[^>]+>/g)) {
      assert.match(image[0], /alt="[^"]+"/);
      assert.match(image[0], /width="\d+"/);
      assert.match(image[0], /height="\d+"/);
    }
  }
});

test('domain metadata and sitemap match Pages CNAME', async () => {
  assert.equal((await read('CNAME')).trim(), domain);
  for (const name of pages.filter((p) => p !== '404.html')) {
    const html = await read(name);
    assert.ok(html.includes(`rel="canonical" href="https://${domain}/`));
    assert.match(html, /hreflang="en"/);
    assert.match(html, /hreflang="ko"/);
  }
  const sitemap = await read('sitemap.xml');
  assert.equal((sitemap.match(/<loc>/g) ?? []).length, 4 + robinPages.length + bloomIntroPages.length + bloomPages.length);
  assert.ok((await read('robots.txt')).includes(`https://${domain}/sitemap.xml`));
  assert.match(await read('404.html'), /name="robots" content="noindex"/);
});

test('the company website and business email share the same domain', async () => {
  assert.equal(domain, 'subpathlabo.com');
  assert.equal(email.split('@')[1], domain);
  for (const name of pages) {
    const html = await read(name);
    assert.doesNotMatch(html, /https:\/\/(?:www\.)?subpathlaboratory\.com/);
    assert.ok(html.includes(`property="og:url" content="https://${domain}/`));
  }
  assert.doesNotMatch(await read('sitemap.xml'), /subpathlaboratory\.com/);
});

test('old generated pages, advertising files and tool engines are removed', async () => {
  const rootFiles = await readdir(root);
  assert.deepEqual(rootFiles.filter((name) => name.endsWith('.html')).sort(), [...pages].sort());
  assert.ok(!rootFiles.includes('ads.txt'));
  const assets = await readdir(resolve(root, 'assets'));
  assert.deepEqual(assets.sort(), ['icon.png', 'products', 'share.jpg', 'styles.css']);
  assert.ok(!rootFiles.includes('DNS-SETUP.txt'));
});

test('privacy copy is scoped to this website and names hosting IP logs', async () => {
  const ko = await read('privacy.html');
  const en = await read('privacy-en.html');
  assert.match(ko, /회사 소개 사이트에만 적용/);
  assert.match(ko, /GitHub Pages와 Cloudflare가 IP 주소/);
  assert.match(en, /only to the Subpath Laboratory company website/);
  assert.match(en, /GitHub Pages and Cloudflare process connection information, including IP addresses/);
});

test('the introduction keeps the operator alias and the footer identifies the registered business', async () => {
  assert.equal(publicName, 'jaesic');
  assert.equal(content.ko.about, 'Subpath Laboratory는 jaesic이 운영하는 1인 앱·게임 개발 스튜디오입니다.');
  assert.equal(content.en.about, 'Subpath Laboratory is a one-person app and game studio run by jaesic.');
  for (const lang of ['ko', 'en']) {
    assert.equal(content[lang].location, undefined);
    assert.equal(content[lang].aboutLegal, undefined);
    assert.ok((await read(lang === 'ko' ? 'index.html' : 'en.html')).includes(content[lang].about));
  }
  for (const page of pages) {
    const html = await read(page);
    assert.match(html, /201-22-70135/);
    assert.match(html, /최재석/);
    assert.match(html, /서브패스 래버러토리/);
    assert.match(html, /id="business-title"/);
    assert.match(html, page.includes('en') ? /July 22, 2026/ : /2026년 7월 22일/);
    assert.doesNotMatch(html, /Seoul|서울|난곡|Nangok|2005|050929|생활을 정리|작게 시작/i);
  }
});

test('all pages have a script-free CSP without pretending meta can block framing', async () => {
  for (const name of pages) {
    const html = await scriptless(name);
    assert.ok(html.includes(`<meta http-equiv="Content-Security-Policy" content="${contentPolicy}">`));
    assert.ok(html.indexOf('Content-Security-Policy') < html.indexOf('<link rel="stylesheet"'));
    assert.doesNotMatch(html, /<script\b|\son\w+\s*=|javascript:|<base\b/i);
  }
  assert.ok(contentPolicy.includes("default-src 'none'"));
  assert.ok(contentPolicy.includes("script-src 'none'"));
  assert.ok(contentPolicy.includes("form-action 'none'"));
  assert.ok(!contentPolicy.includes('frame-ancestors'));
  assert.ok(responseHeaders['Content-Security-Policy'].includes("frame-ancestors 'none'"));
  assert.equal(responseHeaders['X-Content-Type-Options'], 'nosniff');
});

test('crawling and AI retrieval are allowed without granting unrestricted reuse', async () => {
  const robots = await read('robots.txt');
  assert.match(robots, /User-agent: \*\nAllow: \/\n/);
  assert.doesNotMatch(robots, /Disallow:/);
  for (const name of ['index.html', 'en.html', 'privacy.html', 'privacy-en.html']) {
    assert.doesNotMatch(await read(name), /noindex|nofollow|noai|noimageai/i);
  }
  const ko = await read('privacy.html');
  const en = await read('privacy-en.html');
  assert.match(ko, /AI 기반 정보 조회·요약을 허용/);
  assert.match(ko, /법령이 허용하는 이용과 개별 라이선스/);
  assert.match(en, /Search indexing and AI-assisted retrieval and summarization/);
  assert.match(en, /Uses permitted by law and individual licenses remain unaffected/);
  assert.match(en, /Third-party materials/);
});

test('the deployed directory contains only the public allowlist with identical bytes', async () => {
  assert.deepEqual(await listFiles(resolve(root, 'docs')), [...publicFiles].sort());
  for (const file of publicFiles) {
    assert.deepEqual(await readFile(resolve(root, 'docs', file)), await readFile(resolve(root, file)), file);
    assert.doesNotMatch(file, /(?:^|\/)(?:tools|tests|\.git|\.env|\.backups|package\.json)(?:\/|$)/);
    if (/\.(html|css|txt|xml)$/.test(file)) {
      const text = await read(file);
      assert.doesNotMatch(text, /-----BEGIN [A-Z ]*PRIVATE KEY-----|gh[pousr]_[A-Za-z0-9]{30,}|sk-ant-[A-Za-z0-9_-]{20,}/);
    }
  }
});

test('publish refuses unknown output files and symlinks', async () => {
  const scratch = resolve(root, '.test-output');
  await mkdir(scratch, { recursive: true });
  const fixture = await mkdtemp(`${scratch}/publish-`);
  try {
    const unexpected = resolve(fixture, 'unexpected');
    await mkdir(unexpected);
    await writeFile(resolve(unexpected, '.env'), 'synthetic-do-not-publish');
    await assert.rejects(preparePublish(root, unexpected), /Unexpected publish files/);
    assert.equal(await readFile(resolve(unexpected, '.env'), 'utf8'), 'synthetic-do-not-publish');
    const linked = resolve(fixture, 'linked');
    await mkdir(linked);
    await symlink(resolve(root, 'index.html'), resolve(linked, 'index.html'));
    await assert.rejects(preparePublish(root, linked), /Non-regular publish entry/);
    const source = resolve(fixture, 'source');
    await mkdir(source);
    await symlink(resolve(root, '.nojekyll'), resolve(source, '.nojekyll'));
    await assert.rejects(preparePublish(source, resolve(fixture, 'output')), /Not a regular source file/);
  } finally {
    await rm(fixture, { recursive: true });
  }
});

test('every page busts stale blog CSS caches with a content hash', async () => {
  const hash = createHash('sha256').update(await readFile(resolve(root, 'assets/styles.css'))).digest('hex').slice(0, 16);
  for (const page of pages) assert.ok((await read(page)).includes(`assets/styles.css?v=${hash}`));
});

test('the Robin Black Hole pages are self-contained, script-free and fully listed', async () => {
  const folder = resolve(root, 'robin-black-hole');
  assert.deepEqual((await listFiles(folder)).map((file) => `robin-black-hole/${file}`), [...robinFiles].sort());
  const used = new Set();
  const css = await readFile(resolve(folder, 'style.css'), 'utf8');
  for (const [, file] of css.matchAll(/url\(([^)]+)\)/g)) used.add(file);
  for (const file of robinFiles.filter((name) => name.endsWith('.html'))) {
    const html = await read(file);
    assert.ok(html.includes(`<meta http-equiv="Content-Security-Policy" content="${contentPolicy}">`), file);
    assert.doesNotMatch(html, /<script|<style|\sstyle=|\son\w+\s*=|<iframe|<form|<input|<video|javascript:|<base\b/i, file);
    if (/(?:index|en)\.html$/.test(file)) for (const [, url] of links.robin.stores) assert.ok(html.includes(`href="${url[file.endsWith('index.html') ? 'ko' : 'en'] ?? url}"`), file);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, file);
    assert.match(html, /201-22-70135/);
    for (const [, value] of html.matchAll(/(?:href|src|srcset)="([^"]+)"/g)) {
      if (/^(?:https:|mailto:)/.test(value)) continue;
      const [pathname, fragment] = value.split('#');
      const target = pathname ? resolve(folder, pathname.split('?')[0]) : resolve(root, file);
      assert.ok(target.startsWith(root) && (await stat(target)).isFile(), `${file}: ${value}`);
      if (fragment) assert.ok((await readFile(target, 'utf8')).includes(`id="${fragment}"`), `${file}: ${value}`);
      if (pathname.startsWith('./media/')) used.add(pathname.slice(2));
    }
    for (const [, name] of html.matchAll(/content="https:\/\/subpathlabo\.com\/robin-black-hole\/(media\/[^"]+)"/g)) used.add(name);
    for (const image of html.matchAll(/<img\b[^>]+>/g)) {
      assert.match(image[0], /alt="[^"]*"/);
      assert.match(image[0], /width="\d+"/);
      assert.match(image[0], /height="\d+"/);
    }
  }
  const unused = robinFiles.map((file) => file.replace('robin-black-hole/', '')).filter((file) => file.startsWith('media/') && !used.has(file));
  assert.deepEqual(unused, []);
});

test('the Bloom or Gloom pages are self-contained, script-free, filled in and fully listed', async () => {
  const folder = resolve(root, 'bloom-or-gloom');
  assert.deepEqual((await listFiles(folder)).map((file) => `bloom-or-gloom/${file}`), [...bloomFiles].sort());
  for (const file of bloomPages) {
    const html = await read(file);
    assert.ok(html.includes(`<meta http-equiv="Content-Security-Policy" content="${contentPolicy}">`), file);
    assert.doesNotMatch(html, /<script|<style|\sstyle=|\son\w+\s*=|<iframe|<form|<input|<video|javascript:|<base\b/i, file);
    assert.doesNotMatch(html, /\[\[/, file);
    assert.ok(html.includes(`rel="canonical" href="https://${domain}/${file}"`), file);
    for (const [, value] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(?:https:|mailto:)/.test(value)) continue;
      const [pathname, fragment] = value.split('#');
      const target = pathname ? resolve(folder, pathname.split('?')[0]) : resolve(root, file);
      assert.ok(target.startsWith(root) && (await stat(target)).isFile(), `${file}: ${value}`);
      if (fragment) assert.ok((await readFile(target, 'utf8')).includes(`id="${fragment}"`), `${file}: ${value}`);
    }
  }
});

test('the Bloom or Gloom introduction stands in every language, linked both ways, with no part left out', async () => {
  const folder = resolve(root, 'bloom-or-gloom'), base = `https://${domain}/bloom-or-gloom/`, sitemap = await read('sitemap.xml');
  const address = (id) => base + (id === 'ko' ? '' : introPaths[id]), used = new Set(), shapes = new Set();
  assert.equal(Object.keys(words).length, 32);
  assert.equal(new Set(bloomIntroPages).size, 32);
  for (const [id, { tag, rtl }] of Object.entries(words)) {
    const file = `bloom-or-gloom/${introPaths[id]}`, html = await scriptless(file);
    assert.ok(html.includes(`<html lang="${tag}"${rtl ? ' dir="rtl"' : ''}>`), file);
    assert.ok(html.includes(`<meta http-equiv="Content-Security-Policy" content="${contentPolicy}">`), file);
    assert.doesNotMatch(html, /<script|<style|\sstyle=|\son\w+\s*=|<iframe|<form|<input|<video|javascript:|<base\b|undefined|\[\[|noindex/i, file);
    assert.ok(html.includes(`rel="canonical" href="${address(id)}"`), file);
    for (const other of Object.keys(words)) assert.ok(html.includes(`hreflang="${words[other].tag}" href="${address(other)}"`), `${file}: ${other}`);
    assert.ok(html.includes(`hreflang="x-default" href="${address('en')}"`), file);
    assert.ok(sitemap.includes(`<loc>${address(id)}</loc>`), file);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, file);
    assert.equal((html.match(/<h2\b/g) ?? []).length, 7, file);
    assert.match(html, /201-22-70135/, file);
    shapes.add(html.replace(/ dir="\w+"| lang="[^"]*"| aria-current="page"|<small.*?<\/small>/g, '').replace(/="[^"]*"/g, '').replace(/>[^<]*/g, '>'));
    for (const [, value] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(?:https:|mailto:)/.test(value)) continue;
      const [pathname, fragment] = value.split('#'), target = pathname ? resolve(folder, pathname.split('?')[0]) : resolve(root, file);
      assert.ok(target.startsWith(root) && (await stat(target)).isFile(), `${file}: ${value}`);
      if (fragment) assert.ok((await readFile(target, 'utf8')).includes(`id="${fragment}"`), `${file}: ${value}`);
      if (pathname.startsWith('./media/')) used.add(pathname.slice(2));
    }
    for (const image of html.matchAll(/<img\b[^>]+>/g)) assert.match(image[0], / width="\d+" height="\d+" alt="[^"]+"/, file);
  }
  assert.equal(shapes.size, 1);
  for (const [, file] of (await read('index.html') + await read('en.html') + await read('bloom-or-gloom/index.html')).matchAll(/bloom-or-gloom\/(media\/[^"]+)"/g)) used.add(file);
  assert.deepEqual(bloomFiles.map((file) => file.replace('bloom-or-gloom/', '')).filter((file) => file.startsWith('media/') && !used.has(file)), []);
});

test('the Bloom or Gloom pages turn into released ones with the store addresses alone', () => {
  const play = 'https://play.google.com/store/apps/details?id=com.subpathlab.bloomorgloom';
  for (const id of Object.keys(words)) {
    const before = bloomIntro(id, { domain, email, stores: [] }), after = bloomIntro(id, { domain, email, stores: [['Google Play', play]] });
    assert.ok(before.includes('class="soon"') && !before.includes('class="stores"'), id);
    assert.ok(!after.includes('class="soon"') && after.includes(`<a href="${play}">Google Play</a>`), id);
  }
});

test('search engines get valid data about the company and its products, and only what the pages say', async () => {
  for (const [name, lang] of [['index.html', 'ko'], ['en.html', 'en']]) {
    const found = [...(await read(name)).matchAll(data)];
    assert.equal(found.length, 1, name);
    const graph = JSON.parse(found[0][1])['@graph'], list = graph.find((one) => one['@type'] === 'ItemList').itemListElement;
    assert.deepEqual(graph.map((one) => one['@type']), ['Organization', 'WebSite', 'ItemList']);
    assert.deepEqual(list.map(({ item }) => item.name), ['app', 'robin', 'game', 'bloom'].map((id) => content[lang][id].name));
    for (const { item } of list) { assert.ok((await read(name)).replace(data, '').includes(item.description), item.name); assert.doesNotMatch(JSON.stringify(item), /aggregateRating|review|"price"/); }
  }
  for (const id of Object.keys(words)) {
    const found = [...(await read(`bloom-or-gloom/${introPaths[id]}`)).matchAll(data)], [app, , trail] = JSON.parse(found[0][1])['@graph'];
    assert.equal(found.length, 1, id);
    assert.equal(app.inLanguage.length, 32);
    assert.equal(app.description, words[id].about);
    assert.equal(trail.itemListElement.at(-1).item, app.url);
    for (const url of [app.image, ...app.screenshot]) assert.ok((await stat(resolve(root, url.replace(`https://${domain}/`, '')))).isFile(), url);
  }
  for (const name of ['privacy.html', 'privacy-en.html', '404.html']) assert.doesNotMatch(await read(name), data);
  assert.equal(companyData('ko').match(/undefined|null/), null);
});

test('AI assistants get a plain summary whose every address on this site exists', async () => {
  const summary = await read('llms.txt');
  assert.equal(summary, llms());
  assert.match(summary, /^# Subpath Laboratory \(서브패스 래버러토리\)\n\n> /);
  assert.doesNotMatch(summary, /undefined|\[object/);
  for (const [, path] of summary.matchAll(/https:\/\/subpathlabo\.com\/([^)\s#]*)/g)) assert.ok((await stat(resolve(root, path === '' || path.endsWith('/') ? `${path}index.html` : path))).isFile(), path);
  for (const { stores } of Object.values(links)) for (const [, url] of stores) assert.ok(summary.includes(url.en ?? url));
});

test('the sitemap says on which day each page changed', async () => {
  const sitemap = await read('sitemap.xml');
  assert.equal((sitemap.match(/<\/loc><lastmod>20\d\d-\d\d-\d\d<\/lastmod>/g) ?? []).length, (sitemap.match(/<loc>/g) ?? []).length);
});

test('a shared link to the company shows a picture, and the site has an icon', async () => {
  for (const name of pages) {
    const html = await read(name);
    assert.ok(html.includes(`property="og:image" content="https://${domain}/assets/share.jpg"`), name);
    assert.ok(html.includes('rel="icon" href="/favicon.ico"'), name);
  }
});

test('the marks that show Bing and Naver who owns the site stay in place', async () => {
  assert.ok((await read('BingSiteAuth.xml')).includes(`<user>${bingSiteCode}</user>`));
  for (const name of ['index.html', 'en.html']) assert.ok((await read(name)).split('<body>')[0].includes(`<meta name="naver-site-verification" content="${naverSiteCode}">`), name);
});
