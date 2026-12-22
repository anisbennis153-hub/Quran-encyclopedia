/* عامل الخدمة: يجعل المصحف يعمل دون إنترنت بعد أول زيارة */
const CACHE = 'mushaf-v10';
/* نواة خفيفة فقط — تسجيل سريع وناجح حتى على شبكات المحمول الضعيفة */
const CORE = ['./', './index.html', './manifest.webmanifest', './icon.svg', './phase2.js', './adhan.mp3',
              './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  /* كل ملف مستقل: فشل واحد لا يُسقط التسجيل (وليس addAll الذرية) */
  e.waitUntil(
    caches.open(CACHE).then(c =>
      Promise.all(CORE.map(u =>
        fetch(u).then(r => { if (r && r.ok) return c.put(u, r); }).catch(() => {})
      ))
    ).then(() => self.skipWaiting())
  );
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
  /* ملفات الكود والبيانات (lib + js + css + manifest): الشبكة أولًا كي يصل التحديث دائمًا */
  if (url.pathname.indexOf('/lib/') !== -1 || url.pathname.endsWith('.js') ||
      url.pathname.endsWith('.css') || url.pathname.endsWith('.webmanifest')) {
    e.respondWith(
      fetch(req).then(r => {
        const copy = r.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
        return r;
      }).catch(() => caches.match(req))
    );
    return;
  }

  /* بقية الملفات (الأيقونات والصور): من الكاش أولًا */
  e.respondWith(caches.match(req).then(r => r || fetch(req).then(resp => {
    const copy = resp.clone();
    caches.open(CACHE).then(c => c.put(req, copy));
    return resp;
  })));
});
