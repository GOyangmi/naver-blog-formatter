// Tells the IndexNow search engines (Bing, Naver, Yandex, Seznam, Yep) about every address in the published sitemap. Run after a deployment.
import { domain, indexNowKey } from './content.mjs';

const origin = `https://${domain}`;
const published = async (path) => { const reply = await fetch(`${origin}/${path}`); if (!reply.ok) throw new Error(`${path}: ${reply.status}`); return reply.text(); };
if ((await published(`${indexNowKey}.txt`)).trim() !== indexNowKey) throw new Error('The key file is not published yet');
const urlList = [...(await published('sitemap.xml')).matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
for (const engine of ['api.indexnow.org', 'searchadvisor.naver.com']) {
  const reply = await fetch(`https://${engine}/indexnow`, { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host: domain, key: indexNowKey, keyLocation: `${origin}/${indexNowKey}.txt`, urlList }) });
  console.log(`${engine}: ${reply.status} for ${urlList.length} addresses ${(await reply.text()).slice(0, 200)}`);
}
