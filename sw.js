// Service worker : l'app fonctionne hors ligne.
// Pense à changer VERSION à chaque mise à jour pour que les iPhone récupèrent la nouvelle version.
const VERSION = 'n5-v1.1.0';
const ASSETS = [
  './', 'index.html', 'manifest.webmanifest', 'css/style.css', 'css/fonts.css',
  'js/main.js', 'js/store.js', 'js/srs.js', 'js/text.js', 'js/tts.js', 'js/kana-input.js', 'js/numbers.js', 'js/exercises.js', 'js/signs.js',
  'js/data/course.js', 'js/data/kana.js', 'js/data/kanji.js', 'js/data/grammar.js', 'js/data/signs.js',
  ...['min', 'brush', 'marker', 'pen', 'round', 'pop', 'heavy', 'pixel', 'reggae', 'potta'].map((f) => `fonts/${f}.woff2`),
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

// Cache d'abord (rapide et hors ligne), mise à jour en arrière-plan
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.open(VERSION).then(async (cache) => {
      const cached = await cache.match(req, { ignoreSearch: true });
      const network = fetch(req).then((res) => { if (res.ok) cache.put(req, res.clone()); return res; }).catch(() => cached);
      return cached || network;
    })
  );
});
