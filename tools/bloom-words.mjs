// Takes the words of the Bloom or Gloom introduction pages from the app's project, in every language of the app, into tools/bloom-words.json:
// the store listing (docs/store/texts) and the app's own catalogs (apps/mobile/src/i18n). Run it again when those change; the site builds without it.
//
//   node tools/bloom-words.mjs C:/project/second
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const app = process.argv[2], i18n = path.join(app, 'apps/mobile/src/i18n'), out = {};
const esbuild = createRequire(path.join(app, 'packages/rules/package.json'))('esbuild');
const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'bloom-words-'));
const bare = (value) => value.replace(/[\u2060\u200b]/g, '');

for (const { id, tag, name, rtl } of JSON.parse(fs.readFileSync(path.join(i18n, 'languages.json'), 'utf8'))) {
  const listing = {}; let key;
  for (const line of fs.readFileSync(path.join(app, 'docs/store/texts', `${id}.txt`), 'utf8').split(/\r?\n/)) {
    const start = line.match(/^([a-z]+\+?):\s*(.*)$/);
    if (start) listing[key = start[1]] = [start[2]]; else if (line.startsWith('- ')) listing[key].push(line.slice(2));
  }
  const file = path.join(temporary, `${id}.mjs`);
  esbuild.buildSync({ entryPoints: [path.join(i18n, `${id}.ts`)], outfile: file, bundle: true, format: 'esm', platform: 'node', logLevel: 'silent', alias: { '@bloom/rules': path.join(app, 'packages/rules/src/index.ts') } });
  const catalog = (await import(pathToFileURL(file).href))[id];
  const find = (name, at = catalog) => { for (const [k, v] of Object.entries(at)) { if (k === name && typeof v === 'string') return v; if (v && typeof v === 'object') { const got = find(name, v); if (got) return got; } } };
  const words = { tag, name, ...(rtl ? { rtl } : {}), lead: listing.tag[0], short: listing.short[0], about: (listing.promo ?? listing.short)[0], plants: catalog.plants.name, nth: Object.fromEntries([3, 11, 18, 21].map((n) => [n, bare(catalog.doneCard.nth(n))])),
    mode: catalog.common.mode, caps: listing.caps.slice(1), grow: listing.grow, seed: listing.seed.slice(1), two: listing.two, end: listing.end.slice(1), calm: listing.calm, widget: listing.widget[0], free: listing.free,
    contact: find('contact'), privacy: find('privacy'), terms: find('terms') };
  const whole = JSON.stringify(words);
  if (/undefined|\[\[/.test(whole) || words.caps.length !== 7 || words.grow.length !== 4 || words.two.length !== 3 || words.calm.length !== 6 || words.free.length !== 5 || !words.contact) throw new Error(`${id}: the listing has another shape`);
  out[id] = JSON.parse(whole, (_key, value) => typeof value === 'string' ? bare(value) : value);
}
fs.rmSync(temporary, { recursive: true });
fs.writeFileSync(fileURLToPath(new URL('bloom-words.json', import.meta.url)), JSON.stringify(out, null, 1) + '\n');
console.log(`${Object.keys(out).length} languages`);
