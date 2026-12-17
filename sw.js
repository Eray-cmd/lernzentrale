// Offline-Speicher der Lernzentrale. Bei jeder neuen Version VERSION erhöhen.
const VERSION = 'lernzentrale-v5';
const FILES = ['./', './index.html', './content.json', './videos.json', './manifest.webmanifest',
  './skript-AVR.txt', './skript-KFM.txt', './skript-KR.txt',
  './marked.min.js', './purify.min.js',
  './literata-400.woff2', './literata-600.woff2', './literata-700.woff2',
  './apple-touch-icon.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Erst online versuchen (damit neue Inhalte ankommen), sonst aus dem Offline-Speicher.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match('./index.html'))));
});
