/* FLC 2027 offline cache.
   Bump VERSION whenever you change content, images or code so phones pick up the update. */
const VERSION = 'flc-sby-2027-v1';
const ASSETS = [
  './',
  './.nojekyll',
  './assets/fonts/barlow-condensed-latin-500-normal.woff2',
  './assets/fonts/barlow-condensed-latin-600-normal.woff2',
  './assets/fonts/barlow-condensed-latin-700-normal.woff2',
  './assets/fonts/barlow-latin-400-italic.woff2',
  './assets/fonts/barlow-latin-400-normal.woff2',
  './assets/fonts/barlow-latin-500-normal.woff2',
  './assets/fonts/barlow-latin-600-normal.woff2',
  './assets/fonts/barlow-latin-700-normal.woff2',
  './assets/icons/apple-touch-icon.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/img/lc-banner.jpg',
  './assets/img/logo.svg',
  './assets/img/robert-pye.webp',
  './assets/img/scene-bridge.svg',
  './assets/img/scene-city.svg',
  './assets/img/scene-dusk.svg',
  './assets/img/scene-heritage.svg',
  './assets/img/sp-taimur.jpg',
  './assets/img/sp-zsofia.jpg',
  './assets/img/wm-skyline.svg',
  './assets/img/wm-tower.svg',
  './config/users.js',
  './css/app.css',
  './data/attendees.json',
  './data/content.js',
  './data/live.json',
  './index.html',
  './js/admin.js',
  './js/app.js',
  './manifest.webmanifest'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Network first for code and content (so edits show up), cache first for images and fonts.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  const isMedia = /\.(jpg|jpeg|png|webp|svg|woff2)$/i.test(url.pathname);
  if (isMedia) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
      const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return res;
    })));
  } else {
    // Always check GitHub for a newer copy of code and content (cheap: unchanged files answer "not modified").
    const fresh = e.request.mode === 'navigate' ? fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(e.request, { cache: 'no-cache' });
    e.respondWith(fresh.then(res => {
      const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
  }
});
