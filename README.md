# Subpath Laboratory

Company and product website for Subpath Laboratory. Korean and English, static HTML/CSS, no client-side dependencies, analytics, ads or forms. The introduction of Bloom or Gloom is in 32 languages.

## Development

Node.js 20 or newer. No package installation is required.

```sh
npm run build
npm test
```

`robin-black-hole/` holds the finished Robin Black Hole pages (introduction in Korean and English, support, privacy policy, terms, box odds). They are generated in the game project, copied here unchanged and listed in `tools/robin-black-hole.mjs`. Do not edit them by hand. `bloom-or-gloom/` holds two kinds of pages. Support, the two privacy policies and terms (with `style.css`) are generated in the app's project, copied here unchanged and listed in `tools/bloom-or-gloom.mjs`; do not edit them by hand. The introduction, one page for each of the app's 32 languages (`index.html` is Korean, `en.html` English, the others go by their language tag), is built here by `tools/bloom-intro.mjs` with `bloom-or-gloom/intro.css`. Its words come from the app's store listing and catalogs (`node tools/bloom-words.mjs <app project>`), its pictures from the app's own screens (`python tools/bloom-media.py <app project>`); both results are committed, so the site builds without the app's project. `app-ads.txt` names the AdMob account that may sell ads in the game and in Bloom or Gloom; AdMob reads it at the root of the website named in each store listing, so it must stay there. Clips are silent animated AVIF/WebP images because the CSP allows no video or scripts; visitors who prefer reduced motion get still pictures.

Edit `tools/content.mjs`, `tools/build.mjs` and `assets/styles.css`. The root HTML, CNAME, robots, sitemap and llms.txt are generated. `tools/knowledge.mjs` turns the same words into schema.org data (one JSON block in the home pages and the Bloom or Gloom introductions; browsers never run it, so the policy keeps `script-src 'none'`) and `llms.txt` for AI assistants. `tools/lastmod.json` remembers on which day each page's content last changed, for the sitemap; commit it with the pages. `assets/share.jpg`, `assets/icon.png` and `favicon.ico` come from `tools/share-image.py`; the icon is the square of the page header, not a company logo. Open `index.html` locally for a preview.

## Deployment

GitHub Pages publishes only the generated `main` branch `/docs` directory. `tools/publish.mjs` defines the complete public-file allowlist and refuses unexpected files and symlinks. Run build and tests before publishing. The production domain must match DNS and the GitHub Pages custom domain. Do not change MX, mail-verification TXT or unrelated subdomain records.

`https://subpathlabo.com/` is the canonical domain. The long domain permanently redirects through Cloudflare. Old blog paths return the company 404.

Public operator alias: `jaesic`. At the owner's explicit request on October 13, 2026, the bilingual footer identifies the registered business name, representative, business registration number, business start date and country/type for company verification. At the owner's explicit request on November 6, 2026, it also shows the D-U-N-S number. These fields were checked against the Korean registration certificate and English Certificate of Business Registration. Do not publish certificate scans, home address, birth date, personal ID numbers or private contact details.

The script-free site uses a restrictive CSP meta tag. `tools/security.mjs` also defines CDN response headers; verify them on production, since generating HTML does not configure the CDN. Keep crawler access open. Robots directives and content-use notices are not access controls, and public HTML/images cannot be hidden from developer tools. The public repository and its history remain readable.

The old blog is preserved in Git history. The operator also has a byte-verified local backup outside the public website repository. Do not publish backups, credentials, business identity documents or home-address information.

`BingSiteAuth.xml` proves the site's owner to Bing Webmaster Tools and has to stay at the root; the `naver-site-verification` tag in the home pages does the same for Naver Search Advisor.

After a deployment that adds or changes pages, `node tools/indexnow.mjs` tells Bing, Naver, Yandex and the other IndexNow search engines about every address in the sitemap. Google does not take part: its way is the sitemap and URL inspection in Search Console.

## Content and assets

Release status, store links and images were checked against the public store pages on December 25, 2026. When a product is released or renamed, change `tools/content.mjs` and the status test together.

- Byeongyeokfit: released on the App Store (South Korea) and Google Play. Images are the App Store screenshots of version 1.2.0, which show sample data.
- 의적 블랙홀 (Robin Black Hole): released on the App Store and Google Play on December 25, 2026. Images are the store pictures made from actual gameplay in the game project (`release/store-2026-12-25`); clips on its own pages were recorded on December 23, 2026.
- PENGULP (earlier name: Freeze Tag: Penguins vs Seals): not released yet. Its Steam page gives December 30, 2026 as the release date. The image is a screenshot from that page.
- Bloom or Gloom (블룸 오어 글룸): not released yet (December 25, 2026). When it is in a store, write the store's address into `links.bloom.stores` in `tools/content.mjs`, then build and test: the store buttons on all 32 pages and "Out now" on the home page follow by themselves. Images are the app's own screens with sample data.
- Prices, subscriptions, unverified statistics and unnamed projects are deliberately omitted.
- Existing company artwork has not yet been located. The site uses the company name as text; no replacement logo is presented as official artwork.
- Privacy statement reference: GitHub Pages documentation, https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection.

Public business contact: jaesic@subpathlabo.com.
