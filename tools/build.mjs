import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { bingSiteCode, content, domain, email, indexNowKey, links, naverSiteCode } from './content.mjs';
import { contentPolicy } from './security.mjs';
import { preparePublish } from './publish.mjs';
import { bloomIntro, introPaths, words } from './bloom-intro.mjs';
import { bloomIntroPages, bloomPages } from './bloom-or-gloom.mjs';
import { bloomData, companyData, llms } from './knowledge.mjs';
import { robinPages } from './robin-black-hole.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const styleVersion = createHash('sha256').update(await readFile(`${root}assets/styles.css`)).digest('hex').slice(0, 16);
const origin = `https://${domain}`;
const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const paths = { ko: 'index.html', en: 'en.html' };
const privacyPaths = { ko: 'privacy.html', en: 'privacy-en.html' };

function shell(lang, body, { privacy = false, missing = false } = {}) {
  const t = content[lang];
  const other = lang === 'ko' ? 'en' : 'ko';
  const page = privacy ? privacyPaths[lang] : paths[lang];
  const canonical = `${origin}/${page === 'index.html' ? '' : page}`;
  const title = privacy ? `${t.privacyTitle} | Subpath Laboratory` : missing ? '404 | Subpath Laboratory' : t.title;
  const alternate = privacy ? privacyPaths : paths;
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta http-equiv="Content-Security-Policy" content="${escape(contentPolicy)}">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(t.description)}">
  ${missing ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="ko" href="${origin}/${alternate.ko === 'index.html' ? '' : alternate.ko}">
  <link rel="alternate" hreflang="en" href="${origin}/${alternate.en}">
  <link rel="alternate" hreflang="x-default" href="${origin}/${alternate.ko === 'index.html' ? '' : alternate.ko}">`}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Subpath Laboratory">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(t.description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:locale" content="${lang === 'ko' ? 'ko_KR' : 'en_US'}">
  <meta property="og:image" content="${origin}/assets/share.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${lang === 'ko' ? '병역핏, 의적 블랙홀, PENGULP, Bloom or Gloom 화면' : 'Byeongyeokfit, Robin Black Hole, PENGULP and Bloom or Gloom'}">
  <meta name="twitter:card" content="summary_large_image">
  ${privacy || missing ? '' : `<meta name="naver-site-verification" content="${naverSiteCode}">\n  `}<meta name="theme-color" content="#ffffff">
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" type="image/png" sizes="192x192" href="${missing ? '/' : './'}assets/icon.png">
  <link rel="stylesheet" href="${missing ? '/' : './'}assets/styles.css?v=${styleVersion}">${privacy || missing ? '' : `\n  ${companyData(lang)}`}
</head>
<body>
  <a class="skip-link" href="#main">${t.skip}</a>
  <header class="header wrap">
    <a class="wordmark" href="${missing ? '/' : './'}${paths[lang]}" aria-label="Subpath Laboratory home">Subpath Laboratory<span class="brand-dot" aria-hidden="true"></span></a>
    <nav aria-label="${lang === 'ko' ? '주요 메뉴' : 'Main navigation'}">
      <a href="${missing ? '/' : './'}${paths[lang]}#projects">${t.nav[0]}</a>
      <a href="${missing ? '/' : './'}${paths[lang]}#about">${t.nav[1]}</a>
      <a href="${missing ? '/' : './'}${paths[lang]}#contact">${t.nav[2]}</a>
      <a class="language" href="${missing ? '/' : './'}${alternate[other]}" lang="${other}" hreflang="${other}">${other === 'en' ? 'EN' : 'KO'}</a>
    </nav>
  </header>
  ${body}
  <footer class="footer wrap">
    <section class="business-info" aria-labelledby="business-title">
      <h2 id="business-title">${t.businessTitle}</h2>
      <dl>${t.businessDetails.map(([label, value]) => `<div><dt>${escape(label)}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl>
    </section>
    <div class="footer-bottom">
      <p>&copy; 2026 Subpath Laboratory</p>
      <a href="${missing ? '/' : './'}${privacyPaths[lang]}">${t.privacy}</a>
    </div>
  </footer>
</body>
</html>
`;
}

function shots(files, alts, width, height, folder = 'assets/products') {
  return files.map((file, index) => `<a href="./${folder}/${file}"><img src="./${folder}/${file}" width="${width}" height="${height}" alt="${escape(alts[index])}"></a>`).join('');
}

function project(lang, id, project, figure, { stores, site }, wide = false) {
  return `<article class="project${wide ? ' wide' : ''}" aria-labelledby="${id}-title">
          <figure>
            ${figure}
            <figcaption>${project.caption}</figcaption>
          </figure>
          <div class="project-copy">
            <div class="project-meta"><span>${project.category}</span><span class="status">${project.status}</span></div>
            <h3 id="${id}-title">${project.name}${project.subtitle ? `<small>${project.subtitle}</small>` : ''}</h3>
            <p class="project-description">${project.description}</p>
            <ul>${project.features.map((feature) => `<li>${feature}</li>`).join('')}</ul>
            <p class="note">${project.note}</p>
            ${stores.length ? `<p class="stores">${stores.map(([name, url]) => `<a href="${escape(url[lang] ?? url)}" aria-label="${escape(`${project.name} ${name}`)}">${name}</a>`).join('')}</p>` : ''}
            <a class="text-link" href="${site}">${project.link}<span aria-hidden="true"> ↗</span></a>
          </div>
        </article>`;
}

function home(lang) {
  const t = content[lang];
  return shell(lang, `<main id="main" class="wrap">
    <section class="intro" aria-labelledby="company-title">
      <h1 id="company-title">Subpath Laboratory</h1>
      <p class="intro-line">${t.intro}</p>
    </section>
    <section id="projects" class="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">${t.projects}</h2>
      <div class="project-grid">
        ${project(lang, 'app', t.app, `<div class="phone-screens">${shots(['byeongyeokfit-home.webp', 'byeongyeokfit-lessons.webp', 'byeongyeokfit-workout.webp'], t.app.alts, 660, 1434)}</div>`, links.app)}
        ${project(lang, 'robin', t.robin, `<div class="phone-screens">${shots(['boss', 'clean', 'promotion'].map((name) => `robin-${name}-${lang}.webp`), t.robin.alts, 720, 1280)}</div>`, { ...links.robin, site: `./robin-black-hole/${paths[lang]}` })}
        ${project(lang, 'game', t.game, `<div class="game-screen">${shots(['pengulp-gameplay.webp'], t.game.alts, 1280, 720)}</div>`, links.game, true)}
        ${project(lang, 'bloom', { ...t.bloom, status: t.bloom.status[links.bloom.stores.length ? 1 : 0] }, `<div class="phone-screens">${shots(['today', 'reveal', 'book'].map((name) => `${name}-${lang}.webp`), t.bloom.alts, 640, 1192, 'bloom-or-gloom/media')}</div>`, { ...links.bloom, site: `./bloom-or-gloom/${introPaths[lang]}` }, true)}
      </div>
    </section>
    <section id="about" class="about info-row" aria-labelledby="about-title">
      <h2 id="about-title">${t.aboutTitle}</h2>
      <div><p>${t.about}</p></div>
    </section>
    <section id="contact" class="contact info-row" aria-labelledby="contact-title">
      <h2 id="contact-title">${t.contactTitle}</h2>
      <div><p>${t.contact}</p><a class="contact-email" href="mailto:${email}">${email}</a></div>
    </section>
  </main>`);
}

function privacy(lang) {
  const t = content[lang];
  return shell(lang, `<main id="main" class="wrap document">
    <h1>${t.privacyTitle}</h1>
    <p>${t.privacyIntro}</p>
    ${t.privacySections.map(([title, text]) => `<section><h2>${title}</h2><p>${text}</p></section>`).join('\n')}
    <section id="content-use"><h2>${t.contentTitle}</h2><p>${t.contentUse}</p><p>${t.contentRights}</p></section>
    <p><a href="mailto:${email}">${email}</a></p>
    <p><a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub Privacy Statement</a></p>
    <p><a href="https://www.cloudflare.com/privacypolicy/">Cloudflare Privacy Policy</a></p>
    <a class="text-link" href="./${paths[lang]}">${t.back}</a>
  </main>`, { privacy: true });
}

await mkdir(root, { recursive: true });
for (const lang of ['ko', 'en']) {
  await writeFile(`${root}${paths[lang]}`, home(lang));
  await writeFile(`${root}${privacyPaths[lang]}`, privacy(lang));
}
for (const id of Object.keys(words)) await writeFile(`${root}bloom-or-gloom/${introPaths[id]}`, bloomIntro(id, { domain, email, stores: links.bloom.stores, data: bloomData(id) }));
await writeFile(`${root}llms.txt`, llms());
await writeFile(`${root}404.html`, shell('ko', `<main id="main" class="wrap document"><p class="eyebrow">404</p><h1>${content.ko.notFound}</h1><p>${content.ko.notFoundBody}</p><a class="text-link" href="/">${content.ko.back}</a><p lang="en">${content.en.notFoundBody}</p></main>`, { missing: true }));
await writeFile(`${root}BingSiteAuth.xml`, `<?xml version="1.0"?>\n<users>\n\t<user>${bingSiteCode}</user>\n</users>\n`);
await writeFile(`${root}${indexNowKey}.txt`, `${indexNowKey}\n`);
await writeFile(`${root}CNAME`, `${domain}\n`);
await writeFile(`${root}robots.txt`, `# Search indexing and AI-assisted information retrieval are allowed.\n# Content use: ${origin}/privacy-en.html#content-use\nUser-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
// lastmod: the day a page's own content last changed (tools/lastmod.json, kept by the build; the styles' version does not count)
const listed = ['', 'en.html', 'privacy.html', 'privacy-en.html', ...robinPages, ...bloomIntroPages.map((path) => path.replace(/index\.html$/, '')), ...bloomPages];
const known = JSON.parse(await readFile(`${root}tools/lastmod.json`, 'utf8').catch(() => '{}')), dates = {}, today = new Date().toISOString().slice(0, 10);
for (const path of listed) {
  const page = await readFile(`${root}${path === '' || path.endsWith('/') ? `${path}index.html` : path}`, 'utf8'), hash = createHash('sha256').update(page.replace(/\?v=\w+/g, '')).digest('hex').slice(0, 12);
  dates[path] = known[path]?.[0] === hash ? known[path] : [hash, today];
}
await writeFile(`${root}tools/lastmod.json`, `{\n${listed.map((path) => ` ${JSON.stringify(path)}: ${JSON.stringify(dates[path])}`).join(',\n')}\n}\n`);
await writeFile(`${root}sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed.map((path) => `  <url><loc>${origin}/${path}</loc><lastmod>${dates[path][1]}</lastmod></url>`).join('\n')}\n</urlset>\n`);
console.log(`Built ${5 + bloomIntroPages.length} pages for ${origin}`);
await preparePublish(root, `${root}docs`);
console.log('Prepared allowlisted GitHub Pages /docs output');
