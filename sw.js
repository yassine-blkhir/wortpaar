/* Offline support.
   entries.js and redewendungen.js: newest version from the internet, saved copy when offline. Editing them needs no change here.
   Everything else: saved copy first. After changing app.js, style.css or index.html, raise VERSION. */
const VERSION = 4;
const CACHE = 'wortpaar-' + VERSION;
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'entries.js', 'redewendungen.js', 'manifest.webmanifest',
  'icon-180.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('wortpaar-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function freshEntries(req) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(req, { ignoreSearch: true });
  const net = fetch(req.url, { cache: 'no-cache' }).then(async r => {
    if (!r.ok) throw new Error('HTTP ' + r.status);
    await cache.put(req, r.clone());
    return r;
  });
  if (!saved) return net;
  const wait = new Promise(res => setTimeout(() => res(saved), 2500));
  return Promise.race([net.catch(() => saved), wait]);
}

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (/\/(entries|redewendungen)\.js$/.test(url.pathname)) { e.respondWith(freshEntries(e.request)); return; }
  e.respondWith(caches.open(CACHE).then(async c =>
    (await c.match(e.request, { ignoreSearch: true })) ||
    (e.request.mode === 'navigate' && await c.match('index.html')) ||
    fetch(e.request)));
});
