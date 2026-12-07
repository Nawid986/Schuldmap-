/* Schuldenmap service worker: werkt offline. Alles uit de cache, daarna stil bijwerken. */
const V = 'schuldenmap-v6';
const CORE = ['./', './index.html', './gemeenten.js', './instanties.js', './manifest.webmanifest', './ocr/parse.js', './ocr/tesseract.min.js', './icons/icon-192.png', './icons/apple-touch-icon.png'];
const OCR = ['./ocr/ocrworker.js', './ocr/worker.min.js', './ocr/lang/nld.js', './ocr/core/tesseract-core-simd-lstm.wasm.js', './ocr/core/tesseract-core-lstm.wasm.js'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE).then(() => c.addAll(OCR).catch(() => {}))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(V).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) { if ('focus' in c) { c.navigate && c.navigate('./#overzicht'); return c.focus(); } }
    return self.clients.openWindow('./#overzicht');
  }));
});
