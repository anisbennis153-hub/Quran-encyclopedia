/* عامل الخدمة: يجعل المصحف يعمل دون إنترنت بعد أول زيارة */
const CACHE = 'mushaf-v5';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon.svg', './phase2.js', './icon-192.png', './icon-512.png',
              './lib/tafdata.js', './lib/hadith.js', './lib/seerah.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  /* الصوت (everyayah / islamic.network) لا يُخزَّن — يُبثّ من الشبكة */
  if (url.origin !== location.origin) return;

  /* الصفحة الرئيسية: من الشبكة أولًا مع تحديث الكاش، وإلا فمن الكاش */
  if (req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('index.html')) {
    e.respondWith(
      fetch(req).then(r => {
        const copy = r.clone();
        caches.open(CACHE).then(c => c.put('./index.html', copy));
        return r;
      }).catch(() => caches.match('./index.html').then(r => r || caches.match('./')))
    );
    return;
  }
  /* ملفات المكتبة (lib): الشبكة أولًا كي يصل التحديث، وإلا فمن الكاش */
  if (url.pathname.indexOf('/lib/') !== -1) {
    e.respondWith(
      fetch(req).then(r => {
        const copy = r.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
        return r;
      }).catch(() => caches.match(req))
    );
    return;
  }

  /* بقية الملفات: من الكاش أولًا */
  e.respondWith(caches.match(req).then(r => r || fetch(req).then(resp => {
    const copy = resp.clone();
    caches.open(CACHE).then(c => c.put(req, copy));
    return resp;
  })));
});
