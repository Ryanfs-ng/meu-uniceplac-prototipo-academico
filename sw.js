// rede primeiro, cache quando estiver offline
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open('v1').then(async c => {
    try { const r = await fetch(e.request); c.put(e.request, r.clone()); return r; }
    catch { return (await c.match(e.request)) || Response.error(); }
  }));
});
// guarda os arquivos ja na instalacao, para abrir offline desde a primeira vez
self.addEventListener('install', e => e.waitUntil(caches.open('v1').then(c => c.addAll(
  ['./', 'manifest.json', 'img/banner.png', 'img/icon.png', 'img/ilustracao.png', 'img/logo.png', 'img/qr.png', 'img/ryan.png']))));
