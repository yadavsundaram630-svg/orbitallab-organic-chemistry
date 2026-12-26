/* OrbitalLab Service Worker — 100% Offline Cache-First Static Architecture */
const CACHE_NAME = 'orbitallab-oc-v3.0.1';

const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './manifest.json',
  './app.js',
  './data/syllabus_map.js',
  './data/class11_data.js',
  './data/class12_data.js',
  './data/poc_biomolecules.js',
  './data/ranking_pools.js',
  './data/twin_reactions.js',
  './data/mam_scripts.js',
  './engine/questionGenerator.js',
  './engine/roadmapGraph.js',
  './engine/simulators.js',
  './engine/animations.js',
  './engine/chemRenderer.js',
  './engine/labChamber.js',
  './engine/mechanismCinema.js',
  './engine/mockAndSM2.js',
  './engine/cheatSheetPrint.js',
  './engine/voiceAndState.js',
  './engine/voiceMam.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        }).catch(() => caches.match('./index.html'));
      })
    );
    return;
  }

  /* Stale-while-revalidate for Google Fonts when online, silent fail offline */
  if (url.hostname.includes('fonts.googleapis.com') || url.hostname.includes('fonts.gstatic.com')) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const net = fetch(req).then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        }).catch(() => cached);
        return cached || net;
      })
    );
  }
});
