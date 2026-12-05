// 오프라인 캐시용 서비스 워커 (프로덕션 빌드에서만 등록됨).
// - 페이지(HTML): 네트워크 우선 → 실패하면 캐시. 새 배포가 바로 반영된다.
// - 그 외 같은 출처 파일(/assets/*는 해시 이름): 캐시 우선 → 없으면 받아서 저장.
// 캐시 구조를 바꾸면 CACHE 이름의 숫자를 올릴 것. 옛 캐시는 activate에서 지운다.
const CACHE = 'contract-city-v6';

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['/', '/manifest.webmanifest', '/icon-192.png', '/favicon.ico'])));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))),
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('/', copy));
          return res;
        })
        .catch(() => caches.match('/')),
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          // 없는 파일에 서버가 index.html(200)을 돌려주는 경우가 있다: 그걸 그림 자리에 저장하지 않는다
          if (res.ok && !(res.headers.get('content-type') || '').startsWith('text/html')) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        }),
    ),
  );
});
