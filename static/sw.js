const PREFIXO = 'labsc-';
const CACHE = PREFIXO + 'v2';
const NUCLEO = ['/', '/assets/estilo.css', '/assets/site.js', '/assets/favicon.svg', '/manifest.webmanifest'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(NUCLEO)).then(() => self.skipWaiting()));
});

// remove apenas versões antigas do próprio site
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIXO) && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const guarda = (e, req, res) => {
  if (res && res.ok && res.type === 'basic') {
    const copia = res.clone();
    e.waitUntil(caches.open(CACHE).then(c => c.put(req, copia)));
  }
  return res;
};

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  if (url.pathname.endsWith('.mp4') || req.headers.has('range')) return;

  // páginas: rede primeiro; sem rede, cópia guardada ou a capa
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(res => guarda(e, req, res))
        .catch(() => caches.match(req).then(r => r || caches.match('/')))
    );
    return;
  }

  // CSS, JS e dados: rede primeiro; sem rede, só a cópia do próprio arquivo
  if (/\.(css|js|xml|json|webmanifest)$/.test(url.pathname)) {
    e.respondWith(
      fetch(req).then(res => guarda(e, req, res))
        .catch(() => caches.match(req).then(r => r || Response.error()))
    );
    return;
  }

  // imagens e demais arquivos: cópia guardada, atualizada em segundo plano
  e.respondWith(
    caches.match(req).then(hit => {
      const rede = fetch(req).then(res => guarda(e, req, res)).catch(() => hit || Response.error());
      return hit || rede;
    })
  );
});
