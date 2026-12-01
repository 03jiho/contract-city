// 첫 입장: 인장이 다 차면, 로딩의 어둠이 인장에서부터 작은 조각으로 흩어지며
// 이미 아래에 그려 둔 표지가 드러난다. 흩어지는 조각 일부는 재처럼 떠오른다.
const DUR = 1500; // 어둠이 다 걷히기까지(ms)
const ASH_MS = 700; // 재 조각이 떠올랐다 사라지는 시간(ms)

const clamp = (v: number) => Math.max(0, Math.min(1, v));

/** layer(로딩 화면)를 origin에서부터 조각내 걷어 낸다. 다 걷히면 onEnd */
export function dissolveLayer(layer: HTMLElement, origin: { x: number; y: number }, onEnd: () => void) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = window.innerWidth;
  const H = window.innerHeight;
  const mk = () => {
    const cv = document.createElement('canvas');
    cv.className = 'ld-canvas';
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    const c = cv.getContext('2d')!;
    c.scale(dpr, dpr);
    return [cv, c] as const;
  };
  const [bgCv, bg] = mk(); // 걷혀 가는 어둠
  const [fxCv, fx] = mk(); // 떠오르는 재
  layer.prepend(bgCv, fxCv);
  bg.fillStyle = getComputedStyle(layer).backgroundColor || '#070606';
  bg.fillRect(0, 0, W, H);
  layer.style.background = 'transparent';

  // 칸마다 사라지는 순서: 인장에서 멀수록 늦게, 절반은 무작위 (가장자리가 거칠게 번진다)
  const cs = Math.max(6, Math.round(Math.min(W, H) / 48));
  const far = Math.hypot(W, H);
  const cells: { x: number; y: number; t: number }[] = [];
  for (let y = 0; y < H; y += cs) {
    for (let x = 0; x < W; x += cs) {
      const d = (Math.hypot(x + cs / 2 - origin.x, y + cs / 2 - origin.y) / far) * 1.7;
      cells.push({ x, y, t: 0.55 * clamp(d) + 0.45 * Math.random() });
    }
  }
  cells.sort((a, b) => a.t - b.t);

  type Ash = { x: number; y: number; vx: number; vy: number; born: number; r: number; hot: boolean };
  const ash: Ash[] = [];
  let i = 0;
  const t0 = performance.now();
  const frame = (now: number) => {
    const k = (now - t0) / DUR;
    while (i < cells.length && cells[i].t <= k) {
      const q = cells[i++];
      bg.clearRect(q.x, q.y, cs + 0.5, cs + 0.5);
      // 일부 칸은 재가 되어 떠오른다. 인장 가까이에서 먼저 흩어진 것만 잠깐 붉게 달아 있다
      if (Math.random() < 0.05) ash.push({ x: q.x + cs / 2, y: q.y + cs / 2, vx: (Math.random() - 0.5) * 24, vy: -(20 + Math.random() * 50), born: now, r: cs * (0.18 + Math.random() * 0.22), hot: q.t < 0.3 && Math.random() < 0.5 });
    }
    fx.clearRect(0, 0, W, H);
    for (let j = ash.length - 1; j >= 0; j--) {
      const a = ash[j];
      const life = (now - a.born) / ASH_MS;
      if (life >= 1) {
        ash.splice(j, 1);
        continue;
      }
      const dt = 1 / 60;
      a.x += a.vx * dt;
      a.y += a.vy * dt;
      const alpha = (1 - life) * 0.75;
      fx.fillStyle = a.hot ? `rgba(214, 96, 60, ${alpha})` : `rgba(150, 136, 124, ${alpha * 0.6})`;
      fx.fillRect(a.x - a.r, a.y - a.r, a.r * 2, a.r * 2);
    }
    if (i < cells.length || ash.length) return void requestAnimationFrame(frame);
    onEnd();
  };
  requestAnimationFrame(frame);
}
