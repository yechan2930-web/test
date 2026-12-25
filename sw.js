/* 사이트 파일: 인터넷이 되면 새 파일, 안 되면 저장해 둔 파일. 글꼴: 저장해 둔 것 먼저. */
const PRE = 'winter-planner-', SITE = PRE + 'site-v7', FONT = PRE + 'font-v1';
const FILES = ['./', 'firebase-config.js', 'vendor/firebase.js', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SITE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith(PRE) && k !== SITE && k !== FONT).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
const keep = async (name, req, res) => {
  if (res.ok) await (await caches.open(name)).put(req, res.clone());
  return res;
};
self.addEventListener('fetch', e => {
  const { request: r } = e, u = new URL(r.url);
  if (r.method !== 'GET') return;
  if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => keep(FONT, r, res))));
  } else if (u.origin === location.origin) {
    e.respondWith(fetch(r).then(res => keep(SITE, r, res))
      .catch(async () => (await caches.match(r)) || (r.mode === 'navigate' && await caches.match('./')) || Response.error()));
  }
});
