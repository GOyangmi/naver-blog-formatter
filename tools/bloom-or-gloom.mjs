import { introPaths, words } from './bloom-intro.mjs';

// The support, privacy and terms pages are generated in the app's project and copied here as finished files.
export const bloomPages = ['bloom-or-gloom/support.html', 'bloom-or-gloom/privacy.html', 'bloom-or-gloom/privacy-plus.html', 'bloom-or-gloom/terms.html'];
// The introduction, one page for every language of the app, is built here (tools/bloom-intro.mjs).
export const bloomIntroPages = Object.values(introPaths).map((file) => `bloom-or-gloom/${file}`);
export const bloomFiles = [
  ...bloomPages, 'bloom-or-gloom/style.css',
  ...bloomIntroPages, 'bloom-or-gloom/intro.css',
  ...['name.svg', 'icon.png', 'share.jpg', 'hour-shiitake.webp', 'hour-opuntia.webp', 'hour-dandelion.webp', 'hour-sunflower.webp', 'hour-rice.webp', 'record-3.webp', 'record-11.webp',
    'record-18.webp', 'record-21.webp', 'clear.webp', 'storm.webp', 'day.webp', 'night.webp', 'today-ko.webp', 'today-en.webp',
    ...Object.keys(words).flatMap((id) => [`reveal-${id}.webp`, `book-${id}.webp`, `widget-${id}.webp`])].map((file) => `bloom-or-gloom/media/${file}`),
];
