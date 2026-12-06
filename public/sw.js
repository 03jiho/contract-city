// 오프라인 캐시용 서비스 워커 (프로덕션 빌드에서만 등록됨).
// - 페이지(HTML): 네트워크 우선 → 실패하면 캐시. 새 배포가 바로 반영된다.
// - 그 외 같은 출처 파일(/assets/*는 해시 이름): 캐시 우선 → 없으면 받아서 저장.
// - 새 해시 파일(index-XXXXXXXX.js 등)을 저장하면 같은 이름의 옛 해시 파일은 지운다 (배포마다 쌓이지 않게).
// 캐시 구조를 바꾸면 CACHE 이름의 숫자를 올릴 것. 옛 캐시는 activate에서 지운다.
const CACHE = 'contract-city-v7';
const HASHED = /^\/assets\/(.+)-[\w-]{8}\.(js|css)$/; // Vite의 해시 이름

/** 방금 저장한 해시 파일과 이름·확장자가 같은 옛 파일을 캐시에서 지운다 */
async function pruneOld(c, url) {
  const path = new URL(url).pathname;
  const m = path.match(HASHED);
  if (!m) return;
  for (const req of await c.keys()) {
    const p = new URL(req.url).pathname;
    const o = p.match(HASHED);
    if (o && o[1] === m[1] && o[2] === m[2] && p !== path) await c.delete(req);
  }
}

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
            caches.open(CACHE).then((c) => c.put(req, copy).then(() => pruneOld(c, req.url)));
          }
          return res;
        }),
    ),
  );
});
