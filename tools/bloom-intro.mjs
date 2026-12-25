// The introduction pages of Bloom or Gloom, one for every language of the app. Their words are the store listing's and the app's own
// (tools/bloom-words.json, taken from the app's project by tools/bloom-words.mjs), their pictures the app's own screens (tools/bloom-media.py).
// The store buttons stand there as soon as tools/content.mjs has their addresses (links.bloom).
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { contentPolicy } from './security.mjs';

const folder = new URL('../bloom-or-gloom/', import.meta.url);
const read = (file, from = folder) => readFileSync(new URL(file, from));
export const words = JSON.parse(read('bloom-words.json', import.meta.url));
export const introPaths = Object.fromEntries(Object.entries(words).map(([id, { tag }]) => [id, id === 'ko' ? 'index.html' : `${tag.toLowerCase()}.html`]));

// what neither the listing nor the app has: "coming soon", "skip to content"
const own = {
  ko: ['곧 나와요', '본문으로 건너뛰기'], en: ['Coming soon', 'Skip to content'], ja: ['近日公開', '本文へ移動'], zhHans: ['即将推出', '跳到正文'], zhHant: ['即將推出', '跳到正文'],
  es: ['Próximamente', 'Saltar al contenido'], ptBR: ['Em breve', 'Pular para o conteúdo'], ptPT: ['Brevemente', 'Saltar para o conteúdo'], fr: ['Bientôt disponible', 'Aller au contenu'],
  de: ['Demnächst verfügbar', 'Zum Inhalt springen'], it: ['Prossimamente', 'Vai al contenuto'], nl: ['Binnenkort beschikbaar', 'Naar de inhoud'], sv: ['Kommer snart', 'Hoppa till innehållet'],
  da: ['Kommer snart', 'Spring til indholdet'], nb: ['Kommer snart', 'Hopp til innholdet'], fi: ['Tulossa pian', 'Siirry sisältöön'], pl: ['Już wkrótce', 'Przejdź do treści'],
  cs: ['Již brzy', 'Přejít na obsah'], hu: ['Hamarosan', 'Ugrás a tartalomra'], ro: ['În curând', 'Sari la conținut'], el: ['Σύντομα διαθέσιμο', 'Μετάβαση στο περιεχόμενο'],
  tr: ['Çok yakında', 'İçeriğe geç'], ru: ['Скоро', 'К содержанию'], uk: ['Незабаром', 'До вмісту'], id: ['Segera hadir', 'Lewati ke konten'], ms: ['Akan datang', 'Langkau ke kandungan'],
  vi: ['Sắp ra mắt', 'Chuyển đến nội dung'], th: ['เร็ว ๆ นี้', 'ข้ามไปยังเนื้อหา'], hi: ['जल्द आ रहा है', 'मुख्य सामग्री पर जाएँ'], fil: ['Malapit na', 'Lumaktaw sa nilalaman'],
  ar: ['قريبًا', 'انتقل إلى المحتوى'], he: ['בקרוב', 'דילוג לתוכן']
};
const business = {
  ko: [['상호', '서브패스 래버러토리(Subpath Laboratory)'], ['대표자', '최재석'], ['사업자등록번호', '201-22-70135']],
  en: [['Business name', 'Subpath Laboratory (서브패스 래버러토리)'], ['Representative', 'CHOI JAESEOK (최재석)'], ['Business registration number', '201-22-70135']]
};
const latin = { shiitake: 'Lentinula edodes', opuntia: 'Opuntia dillenii', dandelion: 'Taraxacum officinale', sunflower: 'Helianthus annuus', rice: 'Oryza sativa' };

export function bloomIntro(id, { domain, email, stores }) {
  const t = words[id], [soon, skip] = own[id], base = `https://${domain}/bloom-or-gloom/`, address = (of) => base + (of === 'ko' ? '' : introPaths[of]);
  const near = id === 'ko' ? 'ko' : 'en';   // (the company's page, the support and the policy are in Korean and English)
  const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
  const image = (file, width, height, alt, later = true) => `<img src="./media/${file}" width="${width}" height="${height}" alt="${escape(alt)}"${later ? ' loading="lazy"' : ''}>`;
  const title = id === 'ko' ? `Bloom or Gloom(블룸 오어 글룸) | ${t.lead}` : `Bloom or Gloom | ${t.lead}`;
  const about = id === 'ko' ? `블룸글룸(Bloom or Gloom): ${t.about}` : t.about;
  // "Clear: miss several days …" stands under its name as "Miss several days …"
  const gardens = t.two.slice(1).map((line) => { const [, name, rest] = line.match(/^([^:：]+)[:：]\s*(.+)$/); return [name.trim(), rest[0].toLocaleUpperCase(t.tag) + rest.slice(1)]; });
  const lines = (list) => list.map((line) => `<li>${escape(line)}</li>`).join('');
  const style = createHash('sha256').update(read('intro.css')).digest('hex').slice(0, 16);
  return `<!doctype html>
<html lang="${t.tag}"${t.rtl ? ' dir="rtl"' : ''}>
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${contentPolicy}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${escape(title)}</title>
<meta name="description" content="${escape(about)}">
<link rel="canonical" href="${address(id)}">
${Object.keys(words).map((of) => `<link rel="alternate" hreflang="${words[of].tag}" href="${address(of)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${address('en')}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Subpath Laboratory">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(about)}">
<meta property="og:url" content="${address(id)}">
<meta property="og:image" content="${base}media/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#f4efe6">
<link rel="icon" type="image/png" href="./media/icon.png">
<link rel="stylesheet" href="./intro.css?v=${style}">
</head>
<body>
<a class="skip" href="#main">${skip}</a>
<header><a href="../${near === 'ko' ? 'index' : 'en'}.html" lang="en">Subpath Laboratory</a>
<details><summary>${t.name}</summary><ul>${Object.keys(words).map((of) => `<li><a href="./${introPaths[of]}" lang="${words[of].tag}" hreflang="${words[of].tag}"${of === id ? ' aria-current="page"' : ''}>${words[of].name}</a></li>`).join('')}</ul></details></header>
<main id="main" itemscope itemtype="https://schema.org/MobileApplication">
<meta itemprop="applicationCategory" content="ProductivityApplication"><meta itemprop="operatingSystem" content="Android, iOS"><meta itemprop="inLanguage" content="${t.tag}">
<section class="hero">
<div class="hello">
<h1><img src="./media/name.svg" width="710" height="100" alt="Bloom or Gloom" itemprop="name" content="Bloom or Gloom">${id === 'ko' ? '<small itemprop="alternateName">블룸 오어 글룸</small>' : ''}</h1>
<div><p class="lead">${escape(t.lead)}</p><p itemprop="description">${escape(t.short)}</p>${stores.length ? `<p class="stores">${stores.map(([name, url]) => `<a href="${escape(url[near] ?? url)}">${name}</a>`).join('')}</p>` : `<p class="soon">${soon} · Android, iPhone</p>`}</div>
</div>
<ul class="hours" tabindex="0" aria-label="${escape(Object.keys(latin).map((plant) => t.plants[plant]).join(', '))}">
${Object.keys(latin).map((plant) => `<li class="${plant}">${image(`hour-${plant}.webp`, 680, 1259, t.plants[plant], false)}<p>${escape(t.plants[plant])}<i lang="la">${latin[plant]}</i></p></li>`).join('\n')}
</ul>
</section>
<section class="grow">
<div class="words"><h2>${escape(t.grow[0])}</h2><div><p>${escape(t.grow[1])}</p><p>${escape(t.grow[2])}</p></div></div>
<ol>${[3, 11, 18, 21].map((n) => `<li>${image(`record-${n}.webp`, 640, 948, `${t.plants.sunflower}, ${t.nth[n]}`)}<p>${escape(t.nth[n])}</p></li>`).join('')}</ol>
</section>
<section class="reveal">
<div class="words"><h2>${escape(t.caps[2])}</h2><p>${escape(t.seed[0])}</p></div>
${image(`reveal-${id}.webp`, 640, 1192, `${t.plants.dandelion}, ${t.nth[21]}`)}
</section>
<section class="gardens">
<div class="words"><h2>${escape(t.two[0])}</h2><dl>${gardens.map(([name, line]) => `<div><dt>${escape(name)}</dt><dd>${escape(line)}</dd></div>`).join('')}</dl></div>
<div class="pair">${image('clear.webp', 960, 1600, `${t.plants.opuntia}, ${gardens[0][0]}`)}${image('storm.webp', 960, 1600, `${t.plants.opuntia}, ${gardens[1][0]}`)}</div>
</section>
<section class="day">
${image('day.webp', 1080, 1700, t.plants.dandelion)}
<div class="words"><h2>${escape(t.caps[3])}</h2><p>${escape(t.calm[3])}</p></div>
</section>
<section class="book">
<div class="words"><h2>${escape(t.caps[5])}</h2><p>${escape(t.end[0])}</p><p>${escape(t.end[1])}</p><figure>${image(`widget-${id}.webp`, 800, 361, t.caps[6])}<figcaption>Android: ${escape(t.widget)}</figcaption></figure></div>
${image(`book-${id}.webp`, 640, 1192, t.caps[5])}
</section>
<section class="night">
${image('night.webp', 1900, 1181, t.plants.rice)}
<div class="calm"><h2>${escape(t.calm[0])}</h2><ul>${lines([t.calm[1], t.calm[2], t.calm[4], t.calm[5]])}</ul></div>
<div class="free"><h2>${escape(t.free[0])}</h2><ul>${lines(t.free.slice(1))}</ul></div>
</section>
</main>
<footer><nav><a href="./support.html#${near}">${escape(t.contact)}</a><a href="./privacy.html#${near}">${escape(t.privacy)}</a><a href="./terms.html#${near}">${escape(t.terms)}</a></nav><dl${near === t.tag ? '' : ' lang="en" dir="ltr"'}>${business[near].map(([name, value]) => `<div><dt>${name}</dt><dd>${value}</dd></div>`).join('')}<div><dt>${near === 'ko' ? '이메일' : 'Email'}</dt><dd><a href="mailto:${email}">${email}</a></dd></div></dl><p dir="ltr">&copy; 2026 Subpath Laboratory</p></footer>
</body>
</html>
`;
}
