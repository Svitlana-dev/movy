// Офлайн-режим: спочатку мережа (щоб оновлення приходили), без мережі — збережена копія.
importScripts('./notify.js');
const CACHE = 'english-v6';
const FILES = ['./', './index.html', './words-a2.js', './words.js', './practice.js', './grammar.js', './pt-words.js', './pt-practice.js', './pt-grammar.js', './tree.js', './topics.js', './notify.js', './manifest.webmanifest', './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  // Чистимо лише свої старі версії: на тому самому домені GitHub Pages можуть жити й інші застосунки
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('english-v') && k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(
    fetch(e.request)
      .then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
// Шрифти Google: зберігаємо після першого завантаження, щоб працювало без інтернету
self.addEventListener('fetch', e => {
  const u = e.request.url;
  if (!/fonts\.(googleapis|gstatic)\.com/.test(u)) return;
  e.respondWith(caches.open('english-fonts').then(c => c.match(e.request).then(r => r || fetch(e.request).then(res => { c.put(e.request, res.clone()); return res; }))));
});

/* ---------- Нагадування ---------- */
const word = n => n % 10 === 1 && n % 100 !== 11 ? 'слово' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'слова' : 'слів';
const LN = { en: 'англійська', pt: 'португальська' };
async function remind(test){
  const c = await NTF.counts().catch(() => ({})), ls = Object.keys(c).filter(l => c[l] > 0), n = ls.reduce((s, l) => s + c[l], 0);
  const top = ls.sort((a, b) => c[b] - c[a])[0] || '';
  let title, body;
  if (n){ title = `🔁 Час повторити ${n} ${word(n)}`; body = (ls.length > 1 ? ls.map(l => `${LN[l]}: ${c[l]}`).join(', ') + '. ' : '') + 'Зараз повтор закріпить їх найкраще.'; }
  else { title = test ? '🔔 Сповіщення працюють' : '👌 Усе повторено'; body = test ? 'Коли настане час повторювати слова, прийде таке саме.' : 'Гарний момент вивчити кілька нових слів.'; }
  await self.registration.showNotification(title, { body, tag: 'review', renotify: true, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', data: { go: n ? 'review' : 'words', lang: top } });
  if (self.navigator.setAppBadge) (n ? self.navigator.setAppBadge(n) : self.navigator.clearAppBadge()).catch(() => {});
}
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch(x){}
  const test = !!(d.message && d.message.message === 'test');
  e.waitUntil((async () => {
    await remind(test);
    if (!test) await NTF.sync(self.registration, { last: Date.now() }).catch(() => {});
  })());
});
self.addEventListener('pushsubscriptionchange', e => e.waitUntil(NTF.sync(self.registration, { force: true }).catch(() => {})));
self.addEventListener('message', e => { if (e.data === 'sync') e.waitUntil(NTF.sync(self.registration).catch(() => {})); });
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const d = e.notification.data || {};
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(async cs => {
    const c = cs.find(x => x.url.startsWith(self.registration.scope));
    if (c){ await c.focus(); c.postMessage({ go: d.go, lang: d.lang }); }
    else await self.clients.openWindow(`./?go=${d.go || 'home'}&lang=${d.lang || ''}`);
  }));
});
