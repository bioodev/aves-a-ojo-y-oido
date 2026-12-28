/* Aves: a ojo y oído · service worker
 * Precachea la app completa (23 aves: fotos, audios, espectrogramas) para jugar sin conexión.
 * Sube VERSION al cambiar cualquier archivo del app para invalidar la caché.
 */
const VERSION = 'aves-a-ojo-y-oido-v1.0.3';
const SCOPE = self.registration.scope;
const INDEX = new URL('./index.html', SCOPE).href;

const PRECACHE = [
  './',
  './index.html',
  './css/fonts.css',
  './css/base.css',
  './css/inicio.css',
  './css/juego.css',
  './css/ficha-libreta.css',
  './css/navegacion.css',
  './css/fuentes-duelo.css',
  './css/responsive.css',
  './js/datos.js',
  './js/utilidades.js',
  './js/audio.js',
  './js/ronda.js',
  './js/rutas.js',
  './js/vistas.js',
  './js/render-eventos.js',
  './js/duelo.js',
  './js/arranque.js',
  './vendor/trystero.bundle.js',
  './aves.json',
  './manifest.webmanifest',
  './favicon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './assets/fonts/Inter.woff2',
  './assets/fonts/SpaceGrotesk.woff2',
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await cache.addAll(PRECACHE);
    try {
      const res = await fetch('./aves.json', { cache: 'no-store' });
      const data = await res.json();
      const media = [];
      for (const b of data.aves || []) {
        media.push('./' + b.image.url, './' + b.audio.url, './' + b.spectrogram.url);
      }
      await cache.addAll(media);
    } catch (err) {
      // Si falla el precache de medios, el instalador queda con el núcleo;
      // el fetch handler los irá guardando al usarlos.
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        const cache = await caches.open(VERSION);
        cache.put(INDEX, fresh.clone());
        return fresh;
      } catch (err) {
        const cache = await caches.open(VERSION);
        return (await cache.match(INDEX)) || (await cache.match(SCOPE)) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const cached = await cache.match(req, { ignoreSearch: true });
    if (cached) return cached;
    try {
      const fresh = await fetch(req);
      if (fresh && fresh.ok) cache.put(req, fresh.clone());
      return fresh;
    } catch (err) {
      return Response.error();
    }
  })());
});
