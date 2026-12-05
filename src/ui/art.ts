// 출생 연출용 SVG 선화. 모두 코드로 그린다(외부 이미지 없음).
//   strataSvg  : 하이델 단면도 — 위에서부터 금빛 회랑 / 계약소 / 재의 골목 / 이름 없는 우물
//   skylineSvg : 구역별 거리 실루엣 (시드로 매번 조금씩 다름)
//   crestSvg   : 가문 문장 12종
//   sigilSvg   : 계약체 인(印) 10종 + 발밑의 두 그림자
// 선은 pathLength=1 로 정규화해서 CSS(.draw)가 stroke-dashoffset으로 "그려지는" 애니메이션을 준다.
import type { CrestMotif } from '../content/families';
import { DISTRICTS } from '../content/strings';
import { DISTRICT_GUIDE } from '../content/city';
import { rand } from '../engine/rng';
import type { ContractorKind, District } from '../engine/types';

const svg = (viewBox: string, body: string, cls = '', aspect = 'xMidYMid meet') =>
  `<svg class="art draw ${cls}" viewBox="${viewBox}" preserveAspectRatio="${aspect}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

/** 그려지는 선. i는 순서(지연) */
const line = (d: string, i = 0, extra = '') => `<path pathLength="1" d="${d}" style="animation-delay:${(i * 0.09).toFixed(2)}s" ${extra}/>`;
const circ = (cx: number, cy: number, r: number) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
const ell = (cx: number, cy: number, rx: number, ry: number) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0`;

// ── 하이델 단면도 ───────────────────────────────────────────
// 세로로 긴 단면: 꼭대기의 금빛 회랑부터 땅속의 이름 없는 우물까지. 띠마다 그 구역다운 그림과 층 이름.
const BANDS: { d: District; shape: string; texture: string[]; glow?: string; labelY: number }[] = [
  {
    d: 'gilded',
    shape: 'M20 140V96H34L42 50L50 96H64V76L78 60L92 76V96H104V62H112L120 18L128 62H136V96H148V76L162 60L176 76V96H190L198 44L206 96H220V80H232V96H240V140Z',
    texture: ['M104 96Q120 72 136 96', 'M120 18V8L134 13L120 18', 'M20 120H240', 'M40 104V112', 'M58 104V112', 'M84 104V112', 'M156 104V112', 'M182 104V112', 'M212 104V112', 'M110 140V128Q120 116 130 128V140'],
    labelY: 88,
  },
  {
    d: 'registry',
    shape: 'M20 140H240V270H20Z',
    texture: ['M108 270V158H152V270', 'M108 158L130 148L152 158', 'M116 186Q130 168 144 186V204H116Z', 'M125 201Q130 188 135 201Z', 'M34 162V250', 'M54 162V250', 'M76 162V250', 'M184 162V250', 'M204 162V250', 'M226 162V250', 'M28 260H96', 'M164 260H232'],
    labelY: 205,
  },
  {
    d: 'ash',
    shape: 'M20 270H240V400H20Z',
    texture: ['M30 400V336L50 316L70 336V400', 'M84 400V344L108 322L132 344V400', 'M148 400V330L170 310L192 330V400', 'M200 400V348L218 332L236 348V400', 'M58 320V294', 'M178 314V290', 'M58 290Q67 281 58 272', 'M178 286Q187 277 178 268', 'M30 362Q130 382 236 362', circ(76, 369, 2.5), circ(130, 373, 2.5), circ(184, 369, 2.5)],
    labelY: 335,
  },
  {
    d: 'well',
    shape: 'M20 400H240L194 556H66Z',
    texture: [ell(130, 424, 60, 11), 'M78 432L104 546', 'M182 432L156 546', 'M114 444V536M146 444V536', 'M114 466H146M114 490H146M114 514H146', 'M86 462Q130 478 174 462'],
    glow: ell(130, 547, 26, 6),
    labelY: 470,
  },
];

export function strataSvg(): string {
  const body = BANDS.map(
    (b, bi) =>
      `<g class="band" data-d="${b.d}">${b.glow ? `<path class="glow" d="${b.glow}"/>` : ''}${line(b.shape, bi * 2, 'class="shape"')}${b.texture.map((t, i) => line(t, bi * 2 + i * 0.3, 'class="tex"')).join('')}` +
      `<line class="tick" x1="248" x2="264" y1="${b.labelY}" y2="${b.labelY}"/>` +
      `<text class="name" x="272" y="${b.labelY + 6}">${DISTRICTS[b.d]}</text>` +
      `<text class="lvl" x="272" y="${b.labelY + 30}">${DISTRICT_GUIDE[b.d].level}</text></g>`,
  ).join('');
  return svg('0 0 470 572', body, 'strata-art');
}

/** 왕좌: 단면도에 없던 열다섯 번째 층. 금빛 회랑 첨탑 위 허공에 계단이 이어지고, 그 끝에 왕좌와 왕관 (viewBox를 위로 넓혀 붙인다) */
export function throneBand(name: string, level: string): string {
  const rays = Array.from({ length: 12 }, (_, k) => {
    const a = (k / 12) * Math.PI * 2;
    const [c, s] = [Math.cos(a), Math.sin(a)];
    return `M${(120 + c * 30).toFixed(1)} ${(-120 + s * 30).toFixed(1)}L${(120 + c * 44).toFixed(1)} ${(-120 + s * 44).toFixed(1)}`;
  });
  return (
    `<g class="band throne"><circle class="halo" cx="120" cy="-112" r="46"/>` +
    line('M72 -2H90V-16H98V-30H106V-44H134V-30H142V-16H150V-2H168', 0, 'class="shape"') +
    line('M110 -44V-84Q120 -92 130 -84V-44M104 -58H136M104 -44V-64M136 -44V-64', 3) +
    line('M105 -104L101 -126L112 -116L120 -134L128 -116L139 -126L135 -104Z', 6, 'class="crown"') +
    rays.map((d, i) => line(d, 8 + i * 0.3, 'class="ray"')).join('') +
    `<line class="tick" x1="248" x2="264" y1="-78" y2="-78"/><text class="name" x="272" y="-72">${name}</text><text class="lvl" x="272" y="-48">${level}</text></g>`
  );
}

// ── 거리 실루엣 ─────────────────────────────────────────────
type Rng = { rng: number };
const between = (r: Rng, a: number, b: number) => a + rand(r) * (b - a);
const G = 236; // 지면

function windows(r: Rng, x: number, w: number, top: number, density: number): string {
  let out = '';
  for (let y = top + 14; y < G - 10; y += 16)
    for (let wx = x + 8; wx < x + w - 8; wx += 14)
      if (rand(r) < density) out += `<rect class="win" x="${wx.toFixed(0)}" y="${y.toFixed(0)}" width="4" height="6" style="animation-delay:${(1.2 + rand(r) * 1.5).toFixed(2)}s"/>`;
  return out;
}

export function skylineSvg(district: District, seed: number): string {
  const r: Rng = { rng: seed ^ 0x5eed };
  const parts: string[] = [line(`M0 ${G}H1200`)];
  let wins = '';
  let i = 1;
  let x = between(r, -20, 10);

  if (district === 'well') {
    // 우물: 가장자리의 판잣집 몇 채와 가운데의 거대한 갱도, 도르래
    for (const [from, to] of [[0, 330], [870, 1200]]) {
      x = from;
      while (x < to) {
        const w = between(r, 36, 64), h = between(r, 26, 58);
        parts.push(line(`M${x} ${G}V${G - h}L${x + w * 0.5} ${G - h - between(r, 8, 18)}L${x + w} ${G - h}V${G}`, i++));
        if (rand(r) < 0.4) wins += windows(r, x, w, G - h, 0.25);
        x += w + between(r, 6, 30);
      }
    }
    parts.push(
      line(ell(600, 204, 150, 24), i++),
      line('M450 204L470 236M750 204L730 236', i++),
      line('M490 204V84M710 204V84M470 84H730', i++),
      line(circ(600, 84, 14), i++),
      line('M600 98V176', i++),
      line('M586 176H614L610 192H590Z', i++),
    );
    wins += `<rect class="win" x="596" y="70" width="8" height="8" style="animation-delay:2s"/>`;
    return svg('0 0 1200 240', parts.join('') + wins, 'skyline-art', 'xMidYMax slice');
  }

  while (x < 1200) {
    let w: number, h: number;
    if (district === 'gilded') {
      w = between(r, 44, 96);
      h = between(r, 90, 190);
      const kind = rand(r);
      if (kind < 0.4) {
        // 첨탑
        parts.push(line(`M${x} ${G}V${G - h}L${x + w / 2} ${G - h - between(r, 40, 80)}L${x + w} ${G - h}V${G}`, i++));
      } else if (kind < 0.7) {
        // 돔
        parts.push(line(`M${x} ${G}V${G - h}A${w / 2} ${w / 2.4} 0 0 1 ${x + w} ${G - h}V${G}`, i++));
        parts.push(line(`M${x + w / 2} ${G - h - w / 2.4}V${G - h - w / 2.4 - 18}`, i++));
      } else {
        parts.push(line(`M${x} ${G}V${G - h}H${x + w}V${G}`, i++));
      }
      wins += windows(r, x, w, G - h, 0.35);
    } else if (district === 'registry') {
      w = between(r, 60, 110);
      h = between(r, 70, 120);
      if (x > 540 && x < 640) {
        // 시계탑
        w = 80;
        h = 200;
        parts.push(line(`M${x} ${G}V${G - h}L${x + 40} ${G - h - 30}L${x + 80} ${G - h}V${G}`, i++));
        parts.push(line(circ(x + 40, G - h + 34, 20), i++));
        parts.push(line(`M${x + 40} ${G - h + 34}V${G - h + 20}M${x + 40} ${G - h + 34}L${x + 50} ${G - h + 40}`, i++));
      } else {
        parts.push(line(`M${x} ${G}V${G - h}H${x + w}V${G}M${x} ${G - h + 10}H${x + w}`, i++));
      }
      wins += windows(r, x, w, G - h + 10, 0.55);
    } else {
      // 재의 골목: 기운 지붕, 굴뚝, 연기
      w = between(r, 38, 72);
      h = between(r, 36, 84);
      const tilt = between(r, -10, 10);
      parts.push(line(`M${x} ${G}V${G - h}L${x + w / 2 + tilt} ${G - h - between(r, 14, 30)}L${x + w} ${G - h + tilt / 2}V${G}`, i++));
      if (rand(r) < 0.5) {
        const cx = x + w * between(r, 0.2, 0.7);
        const top = G - h - 34;
        parts.push(line(`M${cx} ${G - h}V${top}H${cx + 8}V${G - h}`, i++));
        parts.push(line(`M${cx + 4} ${top - 4}Q${cx + 16} ${top - 18} ${cx + 4} ${top - 30}Q${cx - 8} ${top - 42} ${cx + 6} ${top - 56}`, i++, 'class="smoke"'));
      }
      wins += windows(r, x, w, G - h, 0.18);
    }
    x += w + between(r, 0, district === 'ash' ? 14 : 8);
  }
  return svg('0 0 1200 240', parts.join('') + wins, 'skyline-art', 'xMidYMax slice');
}

// ── 가문 문장 ───────────────────────────────────────────────
function spiral(): string {
  let d = '';
  for (let t = 0; t <= Math.PI * 7; t += 0.15) {
    const rr = 4 + t * 2.4;
    d += `${d ? 'L' : 'M'}${(100 + Math.cos(t) * rr).toFixed(1)} ${(100 + Math.sin(t) * rr).toFixed(1)}`;
  }
  return d;
}

const MOTIFS: Record<CrestMotif, string[]> = {
  crown: ['M58 132L52 72L80 100L100 58L120 100L148 72L142 132Z', 'M58 146H142', circ(100, 120, 6)],
  key: [circ(100, 68, 18), 'M100 86V152', 'M100 132H120', 'M100 146H114'],
  scale: ['M100 48V150', 'M84 150H116', 'M58 70H142', 'M58 70L46 108M58 70L70 108', 'M42 108Q58 124 74 108Z', 'M142 70L130 108M142 70L154 108', 'M126 108Q142 124 158 108Z'],
  moon: ['M118 50A52 52 0 1 0 118 150A42 42 0 1 1 118 50Z', 'M138 78l4 0', 'M146 96l3 0'],
  eye: ['M42 100Q100 52 158 100Q100 148 42 100Z', circ(100, 100, 17), circ(100, 100, 5)],
  quill: ['M66 150Q86 96 140 50Q122 104 66 150Z', 'M66 150L118 76', 'M58 158L72 144'],
  chain: [ell(70, 100, 24, 14), ell(100, 100, 24, 14), ell(130, 100, 24, 14)],
  bell: ['M68 132Q66 72 100 64Q134 72 132 132Z', 'M60 132H140', circ(100, 142, 6), 'M100 64V54', circ(100, 47, 7)],
  rope: ['M64 100C64 56 136 144 136 100C136 56 64 144 64 100Z', 'M100 100V158', 'M92 158H108'],
  candle: ['M88 92H112V150H88Z', 'M100 58Q114 78 100 90Q86 78 100 58Z', 'M76 150H124'],
  hand: ['M78 150V106Q78 96 86 96Q93 96 93 106V84Q93 70 100 70Q107 70 107 84V80Q107 70 114 70Q122 70 122 80V114Q122 142 100 152Q82 150 78 150Z', circ(100, 120, 7)],
  spiral: [spiral()],
  thorn: ['M100 48V156', 'M100 70L82 60', 'M100 92L120 80', 'M100 114L80 104', 'M100 136L118 126'],
};

export function crestSvg(motif: CrestMotif): string {
  const ticks = Array.from({ length: 24 }, (_, k) => {
    const a = (k / 24) * Math.PI * 2;
    const [c, s] = [Math.cos(a), Math.sin(a)];
    return `M${(100 + c * 82).toFixed(1)} ${(100 + s * 82).toFixed(1)}L${(100 + c * 88).toFixed(1)} ${(100 + s * 88).toFixed(1)}`;
  }).join('');
  const body =
    line(circ(100, 100, 94), 0, 'class="ring"') +
    line(circ(100, 100, 76), 1, 'class="ring"') +
    line(ticks, 2, 'class="ticks"') +
    MOTIFS[motif].map((d, i) => line(d, 4 + i, 'class="motif"')).join('');
  return svg('0 0 200 200', body, 'crest-art');
}

// ── 계약체 인 ───────────────────────────────────────────────
// 인(印)은 봉인 문양처럼 그린다: 날카롭고 대칭에 가까운 선, 테두리를 뚫고 나오는 핵심 형상.
// '!'로 시작하는 선은 눈·심장처럼 빛나는 핵심(accent)이다.
const P = (cx: number, cy: number, r: number, a: number) => `${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`;
const TAU = Math.PI * 2;

/** 원 둘레의 빛살·눈금. skip(k)가 참인 자리는 비운다 (부서진 후광) */
function halo(cx: number, cy: number, r1: number, r2: number, n: number, skip: (k: number) => boolean = () => false): string {
  let d = '';
  for (let k = 0; k < n; k++) {
    if (skip(k)) continue;
    const a = (k / n) * TAU - Math.PI / 2;
    d += `M${P(cx, cy, r1, a)}L${P(cx, cy, k % 2 ? r1 + (r2 - r1) * 0.55 : r2, a)}`;
  }
  return d;
}
/** 안쪽을 향한 이빨 고리 */
function teeth(cx: number, cy: number, rOut: number, rIn: number, n: number, off = 0): string {
  let d = '';
  for (let k = 0; k < n; k++) {
    const a = ((k + off) / n) * TAU, w = (0.42 / n) * TAU;
    d += `M${P(cx, cy, rOut, a - w)}L${P(cx, cy, rIn, a)}L${P(cx, cy, rOut, a + w)}`;
  }
  return d;
}
/** 핵을 감아 도는 세 줄기 소용돌이 (정령) */
function swirl(cx: number, cy: number): string[] {
  return [0, 1, 2].flatMap((k) => {
    const a = (k / 3) * TAU - Math.PI / 2;
    return [
      `M${P(cx, cy, 14, a)}Q${P(cx, cy, 58, a + 1.3)} ${P(cx, cy, 80, a + 2.7)}`,
      `M${P(cx, cy, 18, a + 0.5)}Q${P(cx, cy, 44, a + 1.6)} ${P(cx, cy, 60, a + 2.6)}`,
    ];
  });
}

const SIGILS: Record<ContractorKind, string[]> = {
  // 악마: 계약의 원을 뚫고 솟은 두 뿔, 칼날 같은 가면, 찢어진 눈. 턱 아래에 거꾸로 선 계약의 삼각인
  demon: [
    // 뿔이 지나가는 윗부분은 원을 끊는다 (선이 뿔을 가로지르지 않게)
    `M${P(100, 92, 74, -Math.PI / 6)}A74 74 0 1 1 ${P(100, 92, 74, (-5 * Math.PI) / 6)}`,
    halo(100, 92, 66, 70, 48, (k) => k < 9 || k > 39 || (k >= 23 && k <= 25)),
    'M72 60Q34 48 28 2Q50 32 86 56', 'M128 60Q166 48 172 2Q150 32 114 56',
    'M70 58L130 58L122 100L100 140L78 100Z',
    'M76 70L100 82L124 70',
    '!M80 82L97 90L80 88Z', '!M120 82L103 90L120 88Z',
    'M100 102V118', 'M91 112L100 121L109 112',
    '!M88 144H112L100 158Z',
  ],
  // 망령: 고딕 아치 같은 두건, 얼굴 자리의 어둠과 두 점의 눈빛, 앙상한 손이 끌어안은 모래시계, 칼끝처럼 찢긴 자락
  wraith: [
    'M100 14Q60 34 58 96L52 158', 'M100 14Q140 34 142 96L148 158',
    'M100 40Q78 54 80 86Q100 100 120 86Q122 54 100 40Z',
    '!M88 70L96 73', '!M112 70L104 73',
    '!M89 106H111L100 121L111 136H89L100 121Z',
    'M57 110Q76 102 89 108', 'M56 124Q76 120 90 134', 'M143 110Q124 102 111 108', 'M144 124Q124 120 110 134',
    'M52 158L66 146L74 164L88 148L100 168L112 148L126 164L134 146L148 158',
  ],
  // 정령: 선악을 모르는 바람의 소용돌이, 그 한가운데 빛나는 핵, 기울어진 궤도
  spirit: [
    ...swirl(100, 90),
    '!' + circ(100, 90, 9), circ(100, 90, 3),
    circ(100, 90, 86),
  ],
  // 신의 잔재: 부서진 후광과 빛살, 금 간 무표정의 가면, 이마의 세 번째 눈, 무너진 제단
  godRemnant: [
    'M51.1 46.3A50 50 0 0 1 86.2 21.9', 'M113.8 21.9A50 50 0 0 1 148.9 46.3', 'M149.2 78.7A50 50 0 0 1 136.1 104.6',
    halo(100, 70, 56, 76, 28, (k) => (k > 7 && k < 22) || k === 24 || k === 25),
    'M74 52Q100 38 126 52L122 106Q100 130 78 106Z',
    'M76 50L78 30L90 44L100 22L110 44L122 30L124 50',
    '!M88 70Q100 60 112 70Q100 80 88 70Z', '!' + circ(100, 70, 3),
    'M84 90L94 92', 'M116 90L106 92', 'M100 98V106',
    'M118 50L114 60L119 72L115 84',
    'M64 140H136', 'M72 150H128', 'M80 140V150M120 140V150',
  ],
  // 아귀: 끝없이 안으로 말려 드는 이빨의 고리, 바늘구멍 같은 목구멍. 테두리를 움켜쥔 앙상한 손가락
  hungry: [
    circ(100, 90, 66), teeth(100, 90, 66, 50, 20), circ(100, 90, 42), teeth(100, 90, 42, 28, 14, 0.5),
    circ(100, 90, 16), '!' + circ(100, 90, 4),
    'M86 154.5V164', 'M100 156V174', 'M114 154.5V162',
  ],
  // 도플갱어: 뾰족한 거울 안에서 서로를 보는 두 옆얼굴 — 하나는 눈을 감았고, 금 간 쪽의 하나는 눈을 뜨고 있다
  mirror: [
    'M100 6Q154 28 154 90Q154 150 100 172Q46 150 46 90Q46 28 100 6Z',
    'M100 18Q144 36 144 90Q144 142 100 160Q56 142 56 90Q56 36 100 18Z',
    'M68 36Q88 40 90 58L98 74L90 78Q94 86 90 92Q96 98 88 102Q86 120 70 130',
    'M132 36Q112 40 110 58L102 74L110 78Q106 86 110 92Q104 98 112 102Q114 120 130 130',
    'M76 60Q80 63 84 60',
    '!M116 60Q120 55 124 60Q120 64 116 60Z',
    'M152 96L142 104L148 112L138 122',
    'M100 172V180',
  ],
  // 아누비스: 옆얼굴의 자칼 머리(곧은 두 귀, 긴 주둥이, 먹선 그은 눈), 줄무늬 두건과 목깃,
  //   심장과 깃털을 단 기운 저울
  ledger: [
    'M92 48L100 14L110 44', 'M76 54L80 12L96 46',
    'M70 82Q64 56 84 46Q104 40 116 50L150 62Q156 66 150 70L124 72Q112 84 92 86',
    '!M98 56Q106 51 114 57Q106 60 98 56Z', 'M114 57L123 59',
    'M70 82L60 116', 'M92 86L98 116', 'M67 94L94 97', 'M64 104L96 107',
    'M56 116Q78 130 102 116', 'M62 123Q78 133 96 123',
    circ(120, 106, 3), 'M120 109V168', 'M104 168H136', 'M78 132L162 124',
    'M78 132L68 152M78 132L88 152', 'M64 152Q78 164 92 152Z', '!M78 151Q70 145 72 140Q75 136 78 140Q81 136 84 140Q86 145 78 151Z',
    'M162 124L152 144M162 124L172 144', 'M148 144Q162 156 176 144Z', 'M162 143Q171 127 163 110Q155 127 162 143Z', 'M162 143L163 114',
  ],
  // 베히모스: 방패처럼 육중한 머리, 갑주 같은 이마 비늘, 땅을 떠받친 두 뿔과 엄니. 잠든 눈 가운데 하나만 반쯤 열려 있다
  beast: [
    'M50 62L100 44L150 62L144 114L120 150H80L56 114Z',
    'M51 70Q14 68 10 26Q30 50 60 58', 'M149 70Q186 68 190 26Q170 50 140 58',
    'M84 60L100 54L116 60', 'M88 70L100 66L112 70',
    'M62 80L100 92L138 80',
    'M70 96L88 100',
    '!M112 100L130 95L127 102Z',
    'M100 92V124', 'M90 128L95 136', 'M110 128L105 136',
    'M68 132Q46 146 40 118Q52 136 74 141', 'M132 132Q154 146 160 118Q148 136 126 141',
  ],
  // 세이렌: 깃털 날개를 편 새의 몸에 여인의 얼굴(옛 세이렌의 모습). 눈을 감고 노래하며, 노랫소리가 동심원으로 번진다
  singer: [
    'M84 54Q84 34 100 32Q116 34 116 54Q116 72 100 78Q84 72 84 54Z',
    'M89 50Q93 53 97 50', 'M103 50Q107 53 111 50', '!' + ell(100, 65, 3.5, 5),
    'M90 76Q58 62 30 22', 'M34 28L30 62', 'M46 40L42 78', 'M60 52L57 90', 'M74 62L73 96', 'M30 62Q54 92 88 94',
    'M110 76Q142 62 170 22', 'M166 28L170 62', 'M154 40L158 78', 'M140 52L143 90', 'M126 62L127 96', 'M170 62Q146 92 112 94',
    'M90 88Q88 116 100 128Q112 116 110 88',
    'M94 127L82 162Q100 172 118 162L106 127', 'M100 130V166',
    'M92 118L84 128M108 118L116 128',
    'M84 24Q100 14 116 24', 'M74 14Q100 -2 126 14',
  ],
  // 종언: 일식처럼 가려진 검은 해, 그 한가운데 세로로 찢어진 눈, 땅까지 번지는 균열
  calamity: [
    circ(100, 84, 40), circ(100, 84, 48), halo(100, 84, 54, 80, 22, (k) => k > 5 && k < 17),
    '!M76 84Q100 60 124 84Q100 108 76 84Z', '!M100 68V100',
    'M100 132L94 144L104 154L98 166',
    'M22 166H74M126 166H178',
  ],
};

/** '!' 표시를 떼고 accent 클래스를 붙인다 */
const sigilLine = (d: string, i: number) => (d[0] === '!' ? line(d.slice(1), i, 'class="motif accent"') : line(d, i, 'class="motif"'));

export function sigilSvg(kind: ContractorKind): string {
  const parts = SIGILS[kind];
  const body =
    parts.map(sigilLine).join('') +
    line(ell(84, 184, 42, 6), parts.length, 'class="shadow-own"') +
    line(ell(118, 187, 42, 6), parts.length + 2, 'class="shadow-other"');
  return svg('0 0 200 200', body, `sigil-art sigil-${kind}`);
}

// ── 혈서: 손바닥과 세 줄 ────────────────────────────────────
const PALM =
  'M62 232L60 146Q58 124 64 112L64 62Q64 50 73 50Q82 50 82 62L82 104L84 42Q84 30 93 30Q102 30 102 42L102 100L104 36Q104 24 113 24Q122 24 122 36L122 102L124 48Q124 36 133 36Q142 36 142 48L142 124L152 98Q158 86 166 92Q173 98 167 112L148 160Q142 200 132 232Z';
const OATH_LINES = ['M72 150Q100 138 134 146', 'M70 170Q102 160 138 168', 'M74 190Q104 182 132 190'];

/**
 * 손바닥에 그어진 혈서 세 줄.
 * remaining = 아직 남은 줄 수, burning = 지금 타오르는 줄의 순번(없으면 -1)
 */
export function palmSvg(remaining: number, burning = -1): string {
  const used = OATH_LINES.length - remaining; // 앞에서부터 쓴 줄
  const lines = OATH_LINES.map((d, i) => {
    const cls = i === burning ? 'oath-line burn' : i < used ? 'oath-line spent' : 'oath-line live';
    return line(d, 6 + i * 2, `class="${cls}"`);
  }).join('');
  return svg('0 0 220 250', line(PALM, 0, 'class="palm"') + lines, 'palm-art');
}

// ── 전면 연출 그림 (왕관·규격 외·히든 이벤트·엔딩) ─────────────────
function burst(cx: number, cy: number, r1: number, r2: number, n: number): string {
  let d = '';
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2;
    const r = k % 2 ? r2 * 0.7 : r2;
    d += `M${(cx + Math.cos(a) * r1).toFixed(1)} ${(cy + Math.sin(a) * r1).toFixed(1)}L${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`;
  }
  return d;
}
const figure = (x: number, y: number, s = 1) =>
  [circ(x, y - 46 * s, 9 * s), `M${x - 12 * s} ${y}Q${x - 10 * s} ${y - 30 * s} ${x} ${y - 36 * s}Q${x + 10 * s} ${y - 30 * s} ${x + 12 * s} ${y}Z`];

const ART: Record<string, string[]> = {
  crown: [burst(100, 95, 70, 92, 24), 'M40 140L30 70L70 105L100 45L130 105L170 70L160 140Z', 'M40 152H160', 'M46 164H154', circ(100, 122, 7), circ(68, 126, 5), circ(132, 126, 5), circ(30, 64, 5), circ(100, 38, 6), circ(170, 64, 5)],
  star: [burst(100, 100, 30, 88, 16), circ(100, 100, 22), 'M100 112Q94 124 100 132Q106 124 100 112Z'],
  seal: [circ(100, 100, 82), circ(100, 100, 64), burst(100, 100, 66, 80, 36), 'M100 18L92 58L112 78L86 108L106 132L94 182', 'M112 78L140 70', 'M86 108L60 118', 'M106 132L132 150'],
  ruin: ['M14 184H186', 'M30 184V96L44 86V184', 'M62 184L72 102L88 98L82 184', 'M104 184V72L112 50L120 72V118L138 128', 'M146 184V112L164 106V184', 'M128 60L136 66M150 84L156 76M60 70L66 78M92 40L96 48', 'M40 184L58 160L76 184', 'M120 184L130 168L142 184'],
  moon: [circ(100, 78, 46), 'M24 96Q58 86 84 96', 'M116 104Q148 92 178 102', ...figure(100, 186, 0.7), ell(108, 190, 26, 4)],
  void: [...figure(100, 160, 1.1), ell(118, 170, 40, 6)],
  eye: ['M24 104Q100 34 176 104Q100 174 24 104Z', circ(100, 104, 26), 'M100 82V126', burst(100, 104, 84, 96, 20), ell(100, 176, 78, 14)],
  // 종언: 갈라진 하늘의 눈, 그 아래 작은 사람과 도시보다 큰 그림자
  calamity: [burst(100, 62, 34, 70, 30), 'M8 30L40 46L34 66L70 58L80 30L100 44L120 28L132 58L168 64L162 42L192 30', 'M58 62Q100 30 142 62Q100 94 58 62Z', circ(100, 62, 13), 'M100 50V74', 'M10 186H190', 'M94 186Q62 150 74 112Q100 92 126 112Q138 150 106 186', ...figure(100, 186, 0.36)],
  calamity_chained: ['M58 70Q100 92 142 70', 'M66 78L60 88M86 84L84 96M114 84L116 96M134 78L140 88', ell(30, 140, 9, 5), ell(48, 140, 9, 5), ell(66, 140, 9, 5), ell(134, 140, 9, 5), ell(152, 140, 9, 5), ell(170, 140, 9, 5), 'M76 140H124', 'M40 172Q100 150 160 172', ...figure(100, 140, 0.55), burst(100, 70, 50, 70, 20)],
  end_devoured: ['M24 120Q100 10 176 120', 'M24 120Q100 196 176 120', 'M36 108L46 124L56 104L66 126L76 102L86 128L96 100L106 128L116 102L126 126L136 104L146 124L156 106L166 120', ...figure(100, 140, 0.6)],
  end_rampage: ['M8 186H192', 'M20 186V128L32 120V186', 'M50 186L58 136L72 132L66 186', 'M150 186V140L166 134V186', 'M124 186L130 150L142 160L138 186', 'M6 40L48 56L40 80L84 66L98 34L118 58L140 40L150 72L194 60', 'M64 70Q100 44 136 70Q100 96 64 70Z', circ(100, 70, 11), 'M100 59V81', 'M96 186Q78 140 100 112Q122 140 104 186'],
  end_chain: [circ(100, 120, 76), circ(100, 120, 58), ...figure(92, 158, 0.75), 'M110 158Q114 128 104 116', ell(54, 186, 8, 5), ell(70, 186, 8, 5), ell(130, 186, 8, 5), ell(146, 186, 8, 5), burst(100, 120, 60, 72, 24)],
  end_unmade: [...figure(100, 172, 0.9), ell(100, 180, 30, 5), 'M40 100A60 60 0 0 1 80 46', 'M120 46A60 60 0 0 1 160 100', 'M156 130A60 60 0 0 1 124 158', 'M44 130A60 60 0 0 0 76 158', burst(100, 100, 8, 22, 12)],
  end_conquest: ['M70 150V76Q100 56 130 76V150', 'M70 116H130', 'M62 150H138', 'M82 44L76 18L92 30L100 8L108 30L124 18L118 44Z', circ(100, 176, 18), 'M82 176H118M100 158V194', ell(40, 170, 22, 10), ell(160, 170, 22, 10), 'M62 170H82M118 170H138', burst(100, 30, 28, 46, 16)],
  end_lamp: ['M86 150H114V110H86Z', 'M100 110V96', 'M100 76Q112 90 100 96Q88 90 100 76Z', burst(100, 88, 22, 40, 14), ...figure(52, 176, 0.6), ...figure(148, 176, 0.6), 'M60 186H140'],
  end_book: ['M100 52V168', 'M100 52Q66 40 28 50V156Q66 146 100 168', 'M100 52Q134 40 172 50V156Q134 146 100 168', 'M42 74H86M42 92H86M42 110H80', 'M114 74H158M114 92H158M114 110H150', 'M114 132L150 128'],
  end_heir: [...figure(78, 170, 1.15), ...figure(130, 170, 0.7), ell(140, 176, 22, 4), ell(124, 179, 22, 4)],
  end_fusion: [...figure(100, 168, 1.1), 'M60 120Q100 60 140 120Q100 180 60 120Z', burst(100, 120, 50, 64, 18)],
  end_thread: [ell(62, 160, 36, 7), ell(138, 160, 36, 7), 'M66 152Q82 112 96 120', 'M104 120Q118 112 134 152', burst(100, 120, 6, 18, 10)],
  end_dominion: ['M64 150L136 150L100 96Z', 'M64 150Q50 124 70 108', 'M136 150Q150 124 130 108', ell(80, 166, 14, 8), ell(100, 166, 14, 8), ell(120, 166, 14, 8), ...figure(100, 80, 0.7), burst(100, 40, 14, 26, 12)],
  end_throne: ['M66 176V84Q100 58 134 84V176', 'M66 132H134', 'M58 176H142', 'M80 46L74 18L90 32L100 10L110 32L126 18L120 46Z', burst(100, 32, 30, 44, 16)],
  end_gate: ['M54 180V92Q100 44 146 92V180', 'M70 180V100Q100 66 130 100V180', 'M100 180L100 120', ...figure(100, 130, 0.45), ell(76, 186, 30, 5)],
  end_wellcrown: [ell(100, 150, 70, 16), 'M30 150V178Q100 198 170 178V150', 'M70 92L64 64L82 78L100 54L118 78L136 64L130 92Z', 'M70 100H130', burst(100, 76, 40, 54, 16)],
  end_seal: [circ(100, 150, 70), circ(100, 150, 54), ...figure(100, 140, 0.9), burst(100, 94, 48, 66, 20)],
  // 천 년 전의 결말: 첫 계약서와 핏방울 / 우물 바닥의 눈 / 하늘이 갈라진 칼데온의 성문
  end_first_pact: ['M50 40H150V150Q125 140 100 150Q75 140 50 150Z', 'M50 40Q40 40 40 50Q40 60 50 60', 'M150 40Q160 40 160 50Q160 60 150 60', 'M66 64H134M66 80H134M66 96H120', 'M100 112Q90 126 100 136Q110 126 100 112Z', burst(100, 124, 22, 36, 12), ...figure(100, 194, 0.5), ell(84, 194, 22, 3), ell(116, 194, 22, 3)],
  end_well_eye: [ell(100, 70, 72, 18), 'M28 70V150Q100 176 172 150V70', 'M64 140Q100 112 136 140Q100 168 64 140Z', circ(100, 140, 11), 'M100 130V150', ...figure(100, 104, 0.4), burst(100, 140, 40, 54, 18)],
  end_kaldeon: ['M6 34L40 50L34 72L72 60L84 30L104 48L124 26L136 60L172 66L166 44L194 32', 'M40 186V96Q100 52 160 96V186', 'M58 186V104Q100 72 142 104V186', 'M100 72L94 96L104 112L96 136', 'M8 186H192', ...figure(100, 186, 0.45), ell(76, 188, 26, 3), ell(124, 188, 26, 3)],
  // 왕의 생: 갈라지는 그림자 위의 왕관 / 그림자 둘만 남은 초상 / 우물로 떨어지는 부서진 왕관 / 탑의 창
  coronation: ['M70 58L64 26L82 42L100 16L118 42L136 26L130 58Z', 'M70 66H130', burst(100, 40, 34, 50, 18), ...figure(100, 150, 0.8), 'M92 152Q60 170 22 186', 'M108 152Q140 170 178 186', 'M96 152Q100 172 100 196'],
  end_royal_seal: ['M44 24H156V176H44Z', 'M54 34H146V166H54Z', ...figure(100, 140, 0.7), 'M92 142Q76 152 58 162', 'M108 142Q124 152 142 162', 'M78 64L74 46L86 56L100 40L114 56L126 46L122 64Z'],
  end_royal_last: [ell(100, 156, 70, 16), 'M30 156V184Q100 200 170 184V156', 'M66 74L60 46L78 60L94 38', 'M106 40L122 60L140 46L134 74', 'M66 82H92M108 82H134', 'M100 92V140', burst(100, 60, 44, 58, 14), ...figure(100, 134, 0.35)],
  end_royal_tower: ['M66 196V60H134V196', 'M60 60V44H72V52H84V44H96V52H108V44H120V52H128V44H140V60Z', 'M88 92Q100 78 112 92V116H88Z', ...figure(100, 116, 0.32), 'M8 196H192', 'M20 196L40 170L60 196', 'M140 196L162 166L184 196'],
  // 리세트의 생: 거울을 사이에 둔 둘 / 자리를 바꾼 둘 / 빈 그림자 자리 / 실이 묶인 교수대
  risette_mirror: ['M100 24V188', 'M84 24H116M84 188H116', ...figure(64, 170, 0.8), ...figure(136, 170, 0.8), ell(64, 174, 22, 4), ell(136, 174, 22, 4), 'M76 120Q100 108 124 120'],
  end_risette_swap: ['M100 30V186', ...figure(66, 150, 0.8), circ(132, 168, 7), 'M140 164Q160 160 180 166Q160 172 140 170Z', 'M78 112Q100 100 122 112Q130 140 136 160', ell(66, 154, 24, 4), 'M20 176H180'],
  end_risette_empty: ['M16 176H184', circ(56, 166, 7), 'M64 162Q90 154 120 162Q90 170 64 168Z', ell(150, 172, 26, 5), 'M150 172V172', 'M96 150Q104 120 98 92Q92 70 100 48', burst(100, 40, 10, 20, 10)],
  end_risette_hanged: ['M54 192V34H146', 'M54 58L78 34', 'M146 34V62', 'M146 62Q152 80 144 98Q138 112 146 124', 'M20 192H180', circ(30, 180, 6), circ(46, 182, 6), circ(160, 180, 6), circ(176, 182, 6), circ(100, 184, 6), circ(116, 180, 6)],
  end_ruin: ['M14 184H186', 'M30 184V96L44 86V184', 'M62 184L72 102L88 98L82 184', 'M104 184V72L112 50L120 72V118L138 128', 'M146 184V112L164 106V184', circ(100, 40, 22), 'M128 60L136 66M150 84L156 76M60 70L66 78'],
};

/** 전면 연출용 그림. key는 이벤트 spectacle.art / 엔딩 art */
export function artSvg(key: string): string {
  const parts = ART[key] ?? SIGILS[key as ContractorKind] ?? ART.star;
  return svg('0 0 200 200', parts.map(sigilLine).join(''), `spectacle-art art-${key}`);
}
