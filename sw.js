/* Schuldenmap service worker.
   App-bestanden: eerst internet (altijd de nieuwste versie), offline uit de cache.
   Grote foto-lezer bestanden: uit de cache (veranderen niet).
   Een nieuwe versie neemt meteen over en herlaadt open schermen. */
const V = 'schuldenmap-v7';
const CORE = ['./', './index.html', './gemeenten.js', './instanties.js', './manifest.webmanifest', './ocr/parse.js', './ocr/tesseract.min.js', './icons/icon-192.png', './icons/apple-touch-icon.png'];
const OCR = ['./ocr/ocrworker.js', './ocr/worker.min.js', './ocr/lang/nld.js', './ocr/core/tesseract-core-simd-lstm.wasm.js', './ocr/core/tesseract-core-lstm.wasm.js'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' }))).then(() => c.addAll(OCR).catch(() => {}))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const ks = await caches.keys();
    const old = ks.filter(k => k !== V);
    // grote OCR-bestanden uit de oude cache overnemen, zodat ze niet opnieuw gedownload hoeven
    const c = await caches.open(V);
    for (const k of old) { const oc = await caches.open(k); for (const u of OCR) { if (!(await c.match(u))) { const r = await oc.match(u); if (r) await c.put(u, r); } } await caches.delete(k); }
    await self.clients.claim();
    if (old.length) { const cs = await self.clients.matchAll({ type: 'window' }); cs.forEach(cl => { try { cl.navigate(cl.url); } catch (err) {} }); }
  })());
});
const isOcr = p => p.includes('/ocr/') && !p.endsWith('/ocr/parse.js');
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (isOcr(u.pathname) || u.pathname.includes('/icons/')) {
    e.respondWith(caches.open(V).then(async c => (await c.match(e.request, { ignoreSearch: true })) || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; })));
    return;
  }
  e.respondWith(caches.open(V).then(async c => {
    try {
      const r = await fetch(e.request, { cache: 'no-cache' });
      if (r.ok) c.put(e.request, r.clone());
      return r;
    } catch (err) {
      return (await c.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' ? c.match('./index.html') : Response.error());
    }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) { if ('focus' in c) return c.focus(); }
    return self.clients.openWindow('./#overzicht');
  }));
});
