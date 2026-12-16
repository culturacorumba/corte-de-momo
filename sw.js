// Guarda o site no tablet: se a internet cair e a página recarregar, ela abre do mesmo jeito.
const C = 'corte-de-momo-v1';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.add('./'))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith((async () => {
    const c = await caches.open(C), guardada = await c.match('./');
    const rede = fetch(e.request, { cache: 'no-store' }).then(r => { if (r.ok) c.put('./', r.clone()); return r; });
    if (!guardada) return rede;
    const espera = new Promise(r => setTimeout(() => r(guardada), 3000));
    return Promise.race([rede.catch(() => guardada), espera]);
  })());
});
