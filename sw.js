/* 갓생 아카데미 PWA 서비스 워커
 * 정적 셸(HTML/JS/아이콘/매니페스트/펫 이미지)은 캐시하고,
 * /api/* 요청은 절대 캐시하지 않고 네트워크로만 보냅니다.
 * 캐시 버전을 바꾸면 새 배포에서 오래된 파일이 정리됩니다.
 */
const CACHE_NAME = 'godsaeng-academy-v10';
const PET_ASSETS = [
  '/assets/pets/pigeon.webp',
  '/assets/pets/alpaca.webp',
  '/assets/pets/corgi.webp',
  '/assets/pets/tuxcat.webp',
  '/assets/pets/otter.webp',
  '/assets/pets/redpanda.webp',
  '/assets/pets/arcticfox.webp',
  '/assets/pets/harpseal.webp',
  '/assets/pets/quokka.webp',
  '/assets/pets/snowleopard.webp',
  '/assets/pets/goldeneagle.webp',
  '/assets/pets/whitepeacock.webp',
  '/assets/pets/whitetiger.webp',
  '/assets/pets/whiteceerdeer.webp',
  '/assets/pets/kangmin_shadow_knight_v3.webp',
  '/assets/pets/goldenphoenix.webp',
  '/assets/pets/whiteserpent.webp',
  '/assets/pets/kangmin_shadow_monarch_v2.webp'
];
const SHELL_ASSETS = [
  '/',
  '/index.html',
  '/academy.js',
  '/pwa-extra.js',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png',
  '/apple-touch-icon.png',
  '/favicon.ico'
].concat(PET_ASSETS);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // API·사진은 항상 네트워크에서 (오프라인 캐시 금지)
  if (url.pathname.startsWith('/api/')) return;
  if (url.pathname === '/sw.js') return;

  // 페이지 이동: 네트워크 우선, 실패하면 캐시된 셸
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put('/index.html', copy)).catch(() => {});
        return res;
      }).catch(() => caches.match('/index.html').then((r) => r || caches.match('/')))
    );
    return;
  }

  // 정적 자산: 캐시 우선 + 백그라운드 갱신 (stale-while-revalidate)
  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req).then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
