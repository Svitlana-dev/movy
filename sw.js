// Офлайн-режим: спочатку мережа (щоб оновлення приходили), без мережі — збережена копія.
const CACHE = 'english-v3';
const FILES = ['./', './index.html', './words-a2.js', './words.js', './practice.js', './grammar.js', './pt-words.js', './pt-practice.js', './pt-grammar.js', './manifest.webmanifest', './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(
    fetch(e.request)
      .then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
// Шрифти Google: зберігаємо після першого завантаження, щоб працювало без інтернету
self.addEventListener('fetch', e => {
  const u = e.request.url;
  if (!/fonts\.(googleapis|gstatic)\.com/.test(u)) return;
  e.respondWith(caches.open('english-fonts').then(c => c.match(e.request).then(r => r || fetch(e.request).then(res => { c.put(e.request, res.clone()); return res; }))));
});
