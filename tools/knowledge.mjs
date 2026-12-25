// What the site says to machines, from the same words and addresses its pages show: schema.org data for search engines (a JSON block, which no browser
// runs: the policy's script-src stays 'none') and llms.txt, a plain summary for AI assistants. Nothing stands here that a visitor cannot read on the site.
import { content, domain, email, links } from './content.mjs';
import { introPaths, words } from './bloom-intro.mjs';

const origin = `https://${domain}`, company = { '@id': `${origin}/#company` };
export const block = (graph) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')}</script>`;
const addresses = (stores, lang) => stores.map(([, url]) => url[lang] ?? url);
const systems = (stores) => stores.map(([name]) => ({ 'App Store': 'iOS', 'Google Play': 'Android', Steam: 'Windows' })[name]).join(', ');

function products(lang) {
  const t = content[lang], make = (id, type, more) => ({ '@type': type, '@id': `${origin}/#${id}`, name: t[id].name, ...(t[id].subtitle ? { alternateName: t[id].subtitle } : {}), description: t[id].description, publisher: company, ...more });
  const released = (id) => ({ operatingSystem: systems(links[id].stores), sameAs: addresses(links[id].stores, lang) });
  return [
    make('app', 'MobileApplication', { applicationCategory: 'LifestyleApplication', url: links.app.site, image: `${origin}/assets/products/byeongyeokfit-home.webp`, ...released('app') }),
    make('robin', ['VideoGame', 'MobileApplication'], { applicationCategory: 'GameApplication', genre: t.robin.category, url: `${origin}/robin-black-hole/${lang === 'ko' ? '' : 'en.html'}`, image: `${origin}/assets/products/robin-boss-${lang}.webp`, ...released('robin') }),
    make('game', 'VideoGame', { genre: t.game.category, url: links.game.site, image: `${origin}/assets/products/pengulp-gameplay.webp`, gamePlatform: 'Steam', sameAs: addresses(links.game.stores, lang) }),
    bloom(lang, t.bloom.description),
  ];
}

function bloom(id, description) {
  const near = id === 'ko' ? 'ko' : 'en', { stores } = links.bloom;
  return { '@type': 'MobileApplication', '@id': `${origin}/#bloom`, name: 'Bloom or Gloom', alternateName: ['블룸 오어 글룸', '블룸글룸'], description, applicationCategory: 'LifestyleApplication', operatingSystem: 'Android, iOS',
    url: `${origin}/bloom-or-gloom/${id === 'ko' ? '' : introPaths[id]}`, image: `${origin}/bloom-or-gloom/media/share.jpg`, screenshot: ['reveal', 'book'].map((name) => `${origin}/bloom-or-gloom/media/${name}-${id}.webp`),
    inLanguage: Object.values(words).map(({ tag }) => tag), publisher: company, ...(stores.length ? { sameAs: addresses(stores, near) } : {}) };
}

const organization = (lang) => ({ '@type': 'Organization', ...company, name: 'Subpath Laboratory', alternateName: ['서브패스 래버러토리', '서브패스'], legalName: '서브패스 래버러토리(Subpath Laboratory)', url: `${origin}/`, email,
  description: content[lang].description, duns: '697009647', foundingDate: '2026-07-22', address: { '@type': 'PostalAddress', addressCountry: 'KR' }, contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email, availableLanguage: ['ko', 'en'] } });

export const companyData = (lang) => block([
  organization(lang),
  { '@type': 'WebSite', '@id': `${origin}/#site`, name: 'Subpath Laboratory', alternateName: ['서브패스 래버러토리', domain], url: `${origin}/`, inLanguage: ['ko', 'en'], publisher: company },
  { '@type': 'ItemList', name: content[lang].projects, itemListElement: products(lang).map((item, index) => ({ '@type': 'ListItem', position: index + 1, item })) },
]);

export const bloomData = (id) => block([
  bloom(id, words[id].about),
  { '@type': 'Organization', ...company, name: 'Subpath Laboratory', url: `${origin}/` },
  { '@type': 'BreadcrumbList', itemListElement: [['Subpath Laboratory', id === 'ko' ? '' : 'en.html'], ['Bloom or Gloom', `bloom-or-gloom/${id === 'ko' ? '' : introPaths[id]}`]].map(([name, path], index) => ({ '@type': 'ListItem', position: index + 1, name, item: `${origin}/${path}` })) },
]);

const pages = { robin: ['robin-black-hole/', 'robin-black-hole/en.html', 'robin-black-hole/support.html', 'robin-black-hole/privacy.html', 'robin-black-hole/terms.html', 'robin-black-hole/odds.html'],
  bloom: ['bloom-or-gloom/', 'bloom-or-gloom/en.html', 'bloom-or-gloom/support.html', 'bloom-or-gloom/privacy.html', 'bloom-or-gloom/terms.html'] };

/** llms.txt (llmstxt.org): the site in plain words, English first and Korean after it. */
export function llms() {
  const part = (lang) => {
    const t = content[lang], ko = lang === 'ko', say = (en, kr) => ko ? kr : en;
    const one = (id) => { const p = t[id], { stores } = links[id], status = Array.isArray(p.status) ? p.status[stores.length ? 1 : 0] : p.status, site = links[id].site;
      return [`### ${p.name}${p.subtitle ? ` (${p.subtitle})` : ''}`, '', `${p.category}. ${say('Status', '상태')}: ${status}. ${p.description}`, '', ...p.features.map((line) => `- ${line}`), `- ${p.note}`,
        ...stores.map(([name, url]) => `- [${name}](${url[lang] ?? url})`), ...(site ? [`- [${p.link}](${site})`] : []), ...(pages[id] ?? []).filter((path) => ko ? !path.endsWith('en.html') : !path.endsWith('/')).map((path) => `- ${origin}/${path}`), ''].join('\n'); };
    return [`## ${t.projects}`, '', ...['app', 'robin', 'game', 'bloom'].map(one), `## ${t.aboutTitle}`, '', t.about, '', ...t.businessDetails.map(([name, value]) => `- ${name}: ${value}`), `- ${t.contactTitle}: ${email}`, ''].join('\n');
  };
  return `# Subpath Laboratory (서브패스 래버러토리)

> ${content.en.description}
> ${content.ko.description}

${content.en.contentUse} ${origin}/privacy-en.html#content-use

${part('en')}
${part('ko')}
## Bloom or Gloom in 32 languages

${Object.keys(words).map((id) => `- [${words[id].name}: ${words[id].lead}](${origin}/bloom-or-gloom/${id === 'ko' ? '' : introPaths[id]})`).join('\n')}
`;
}
