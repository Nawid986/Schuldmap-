/* Laadt de Nederlandse taaldata uit een eigen bestand, zodat de lezer niets van buiten hoeft op te halen. */
importScripts('lang/nld.js');
var realFetch = self.fetch.bind(self);
self.fetch = function (u, o) {
  if (String(u).indexOf('nld.traineddata') !== -1) {
    var s = atob(self.NLD_B64), b = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
    return Promise.resolve(new Response(b));
  }
  return realFetch(u, o);
};
importScripts('worker.min.js');
