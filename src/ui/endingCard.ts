// 엔딩 카드: "정산 기록" 한 장. canvas 1080×1350에 그린 뒤 PNG로 저장하거나 공유한다.
// 화면과 같은 장부 콘셉트: 괘선, 붉은 여백선, 엔딩 인장, 계약체 서명란.
import { BALANCE } from '../content/balance';
import { CONTRACTORS, GRADE_NAMES } from '../content/contractors';
import { bondLine, ENDINGS } from '../content/endings';
import { RANKS } from '../content/ranks';
import { BOND_NAMES, UI } from '../content/strings';
import { TIER_LABELS, TRAIT_DEFS } from '../content/traits';
import { endingEra } from '../engine/life';
import { TITLE_BY_ID } from '../engine/titles';
import { TRAITS, tierOf } from '../engine/traits';
import { ACHIEVEMENT_BY_ID } from '../content/achievements';
import type { LifeRecord } from './storage';

const W = 1080;
const H = 1350;
const MARGIN_X = 150; // 붉은 여백선 위치
const SERIF = '"Noto Serif KR", "Nanum Myeongjo", "AppleMyungjo", "Batang", serif';
const SANS = '"Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", system-ui, sans-serif';
const MONO = '"D2Coding", "JetBrains Mono", ui-monospace, Consolas, monospace';
const C = {
  bg: '#141210', rule: '#26231f', rule2: '#3a3631', ink: '#e9e2d6', dim: '#9b9287', faint: '#645d55',
  seal: '#c4432f', sealInk: '#e0644f', sealDim: '#6e2a20',
};

export const registryNo = (seed: number) => `No.${String(seed % 100000).padStart(5, '0')}`;
/** 운명 번호: 시드를 36진수로. 이 번호로 태어나면 같은 출생(구역·가문·계약체·재능·징조)을 다시 산다 */
export const fateCode = (seed: number) => (seed >>> 0).toString(36).toUpperCase();
/** 오늘의 운명 결과를 친구에게 보낼 한 덩어리 글로 */
export function dailyShareText(r: LifeRecord): string {
  const d = r.daily ?? '';
  const who = [ENDINGS[r.ending].name, `${r.deathAge}세`, CONTRACTORS[r.contractor].name, r.rank != null ? RANKS[r.rank]?.name : ''].filter(Boolean);
  return `계약의 도시 · 오늘의 운명 ${Number(d.slice(5, 7))}월 ${Number(d.slice(8, 10))}일\n「${who[0]}」 · ${who.slice(1).join(' · ')}\nhttps://contract-city.vercel.app`;
}

/** 클립보드에 복사 (권한이 없으면 옛 방식으로) */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.append(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }
}

export function parseFate(code: string): number | null {
  const c = code.trim().toLowerCase();
  if (!/^[0-9a-z]{1,7}$/.test(c)) return null;
  const n = parseInt(c, 36);
  return n >= 0 && n < 2 ** 32 ? n : null;
}
const displayName = (r: LifeRecord) => (r.erased ? UI.erasedName : r.name);

/** 공백 기준으로 줄바꿈하고, 한 단어가 너무 길면 글자 단위로 자른다. */
function wrap(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    const tryLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(tryLine).width <= maxW) {
      line = tryLine;
      continue;
    }
    if (line) lines.push(line);
    line = '';
    for (const ch of word) {
      if (ctx.measureText(line + ch).width > maxW) {
        lines.push(line);
        line = '';
      }
      line += ch;
    }
  }
  if (line) lines.push(line);
  return lines;
}

type TextOpts = { font?: string; weight?: number; align?: CanvasTextAlign; italic?: boolean };
function text(ctx: CanvasRenderingContext2D, s: string, x: number, y: number, size: number, color: string, o: TextOpts = {}) {
  ctx.font = `${o.italic ? 'italic ' : ''}${o.weight ?? 400} ${size}px ${o.font ?? SERIF}`;
  ctx.fillStyle = color;
  ctx.textAlign = o.align ?? 'left';
  ctx.fillText(s, x, y);
}

/** 기울어진 이중 테두리 인장 */
function stamp(ctx: CanvasRenderingContext2D, label: string, cx: number, cy: number, size: number, angle: number) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.font = `700 ${size}px ${SERIF}`;
  const w = ctx.measureText(label).width + size * 1.1;
  const h = size * 1.75;
  ctx.strokeStyle = C.seal;
  ctx.lineWidth = size * 0.09;
  ctx.strokeRect(-w / 2, -h / 2, w, h);
  ctx.lineWidth = size * 0.035;
  const inset = size * 0.16;
  ctx.strokeRect(-w / 2 + inset, -h / 2 + inset, w - inset * 2, h - inset * 2);
  ctx.fillStyle = C.sealInk;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 0, size * 0.04);
  ctx.restore();
  ctx.textBaseline = 'alphabetic';
}

function radar(ctx: CanvasRenderingContext2D, r: LifeRecord, cx: number, cy: number, radius: number) {
  const point = (i: number, v: number): [number, number] => {
    const a = -Math.PI / 2 + (i * Math.PI * 2) / TRAITS.length;
    return [cx + Math.cos(a) * radius * v, cy + Math.sin(a) * radius * v];
  };
  const poly = (vals: number[]) => {
    ctx.beginPath();
    vals.forEach((v, i) => (i ? ctx.lineTo(...point(i, v)) : ctx.moveTo(...point(i, v))));
    ctx.closePath();
  };
  ctx.lineWidth = 1.5;
  for (const lvl of [0.25, 0.5, 0.75, 1]) {
    poly(TRAITS.map(() => lvl));
    ctx.strokeStyle = lvl === 1 ? C.rule2 : C.rule;
    ctx.stroke();
  }
  TRAITS.forEach((_, i) => {
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(...point(i, 1));
    ctx.strokeStyle = C.rule;
    ctx.stroke();
  });
  poly(TRAITS.map((t) => r.traits[t] / 100));
  ctx.fillStyle = 'rgba(196, 67, 47, 0.22)';
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = C.ink;
  ctx.stroke();
  TRAITS.forEach((t, i) => {
    const [x, y] = point(i, 1.27);
    const d = TRAIT_DEFS[t];
    const tier = tierOf(r.traits[t]);
    text(ctx, d.name, x, y - 8, 24, C.faint, { font: SANS, align: 'center' });
    text(ctx, TIER_LABELS[tier], x, y + 24, 26, tier === 3 ? C.sealInk : C.ink, { align: 'center', weight: tier === 3 ? 700 : 400 });
  });
}

export function drawCard(r: LifeRecord): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  // 장부 종이: 바탕, 괘선, 붉은 여백선
  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = C.rule;
  for (let y = 120; y < H - 60; y += 54) ctx.fillRect(0, y, W, 1);
  ctx.fillStyle = C.sealDim;
  ctx.fillRect(MARGIN_X, 0, 2, H);

  // 머리: 등록번호 · 기록 종류
  text(ctx, registryNo(Number(r.id)), MARGIN_X - 24, 92, 22, C.faint, { font: MONO, align: 'right' });
  text(ctx, `${UI.coverLabel.split(' · ')[0]} · ${UI.settlementRecord}`, MARGIN_X + 36, 92, 22, C.dim, { font: MONO });

  // 이름과 생애
  const name = displayName(r);
  text(ctx, name, MARGIN_X + 36, 238, 96, r.erased ? C.dim : C.ink, { weight: 700 });
  if (r.erased) {
    ctx.font = `700 96px ${SERIF}`;
    ctx.fillStyle = C.seal;
    ctx.fillRect(MARGIN_X + 36, 205, ctx.measureText(name).width, 5);
  }
  const c = CONTRACTORS[r.contractor];
  text(ctx, `${UI.lifespan(r.deathAge)}${r.rank != null ? `  ·  ${RANKS[r.rank].name}` : ''}`, MARGIN_X + 36, 300, 30, C.dim, { font: SANS });
  text(ctx, `${c.name} ${GRADE_NAMES[r.grade - 1]}  ·  ${BOND_NAMES[r.bond]}`, MARGIN_X + 36, 344, 26, C.faint, { font: SANS });

  // 엔딩 인장 (오른쪽 위, 비스듬히). 이름이 길면 글자를 줄여 카드 안에 들어오게 한다
  const endName = ENDINGS[r.ending].name;
  let stampSize = 64;
  ctx.font = `700 ${stampSize}px ${SERIF}`;
  while (stampSize > 30 && ctx.measureText(endName).width + stampSize * 1.1 > 330) {
    stampSize -= 2;
    ctx.font = `700 ${stampSize}px ${SERIF}`;
  }
  const stampW = ctx.measureText(endName).width + stampSize * 1.1;
  stamp(ctx, endName, W - 60 - stampW / 2, 205, stampSize, -0.11);

  // 성향
  radar(ctx, r, MARGIN_X + (W - MARGIN_X) / 2, 690, 205);

  // 칭호: 작은 인장들
  const titles = r.titles.map((id) => TITLE_BY_ID.get(id)?.name ?? id);
  text(ctx, UI.titles, MARGIN_X - 24, 1030, 22, C.faint, { font: MONO, align: 'right' });
  if (titles.length) {
    let x = MARGIN_X + 36;
    titles.forEach((t, i) => {
      ctx.font = `700 34px ${SERIF}`;
      const w = ctx.measureText(t).width + 40;
      stamp(ctx, t, x + w / 2, 1022, 34, i % 2 ? 0.03 : -0.04);
      x += w + 36;
    });
  } else {
    text(ctx, UI.noTitle, MARGIN_X + 36, 1032, 30, C.faint);
  }

  // 관계 한 문장
  ctx.font = `italic 400 34px ${SERIF}`;
  wrap(ctx, bondLine(r.contractor, r.bond), W - MARGIN_X - 110).forEach((line, i) => {
    text(ctx, line, MARGIN_X + 36, 1140 + i * 54, 34, C.ink, { italic: true });
  });

  // 서명란: 계약체의 서명
  const sy = H - 80;
  ctx.fillStyle = C.rule2;
  ctx.fillRect(MARGIN_X + 36, sy, 360, 1);
  text(ctx, `${UI.contractor} · ${c.name}`, MARGIN_X + 36, sy + 34, 22, C.faint, { font: SANS });
  text(ctx, r.date.slice(0, 10).replaceAll('-', '.'), W - 70, sy + 34, 22, C.faint, { font: MONO, align: 'right' });
  return canvas;
}

const fileName = (r: LifeRecord) => `contract-city-${displayName(r)}-${r.ending}.png`;
const toBlob = (canvas: HTMLCanvasElement) =>
  new Promise<Blob>((ok, fail) => canvas.toBlob((b) => (b ? ok(b) : fail(new Error('toBlob failed'))), 'image/png'));

export async function saveCard(canvas: HTMLCanvasElement, r: LifeRecord) {
  const url = URL.createObjectURL(await toBlob(canvas));
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName(r);
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Web Share(파일 공유)를 지원하는 기기에서만 true. 주로 모바일. */
export function canShareFiles(): boolean {
  try {
    return !!navigator.canShare?.({ files: [new File([''], 'x.png', { type: 'image/png' })] });
  } catch {
    return false;
  }
}

export async function shareCard(canvas: HTMLCanvasElement, r: LifeRecord) {
  const file = new File([await toBlob(canvas)], fileName(r), { type: 'image/png' });
  try {
    await navigator.share({ files: [file], title: UI.title });
  } catch {
    // 사용자가 공유 시트를 닫음
  }
}

/** 카드 이미지 + 버튼 묶음. 엔딩 화면과 생애 기록에서 같이 쓴다. */
export function cardPanel(r: LifeRecord, actions: [label: string, fn: () => void, primary?: boolean][], progress?: string): HTMLElement {
  const wrapEl = document.createElement('div');
  wrapEl.className = 'card-panel';
  let nextBox: HTMLElement | null = null;
  // 다음 생에 남는 것: 결말 화면에서만 (progress가 있을 때). 다시 태어날 이유를 눈에 보이게
  if (progress) {
    const box = document.createElement('section');
    box.className = 'next-life';
    const line = (cls: string, t: string) => {
      const p = document.createElement('p');
      p.className = cls;
      p.textContent = t;
      box.append(p);
    };
    line('nl-head', UI.nextLife);
    if (r.worldLeft) line('nl-item', UI.worldLeftLine(r.worldLeft));
    if (r.thread) line('nl-item', UI.threadLine(ENDINGS[r.thread].name, ENDINGS[r.thread].lockedHint ?? ''));
    line('nl-item nl-dim', progress);
    nextBox = box;
  }
  // 이 생에서 일어난 일: 긴 기록을 거슬러 읽지 않아도 한눈에
  if (r.summary?.length) {
    const box = document.createElement('section');
    box.className = 'life-summary';
    const head = document.createElement('p');
    head.className = 'ls-head';
    head.textContent = UI.lifeSummary;
    const dl = document.createElement('dl');
    for (const [k, v] of r.summary) {
      const dt = document.createElement('dt');
      dt.textContent = k;
      const dd = document.createElement('dd');
      dd.textContent = v;
      dl.append(dt, dd);
    }
    box.append(head, dl);
    wrapEl.append(box);
  }
  if (r.achievements?.length) {
    const got = document.createElement('div');
    got.className = 'new-achievements';
    const head = document.createElement('p');
    head.className = 'na-head';
    head.textContent = UI.newAchievements;
    got.append(head);
    for (const id of r.achievements) {
      const a = ACHIEVEMENT_BY_ID.get(id);
      if (!a) continue;
      const item = document.createElement('p');
      item.className = 'na-item';
      const name = document.createElement('strong');
      name.textContent = a.name;
      item.append(name, document.createTextNode(` · ${a.desc}`));
      got.append(item);
    }
    wrapEl.append(got);
  }
  if (nextBox) wrapEl.append(nextBox); // 이 생의 정리를 다 읽은 뒤에
  if (r.rankHistory?.length) wrapEl.append(lifeGraph(r));
  if (r.bondHistory?.length) wrapEl.append(bondGraph(r));
  const canvas = drawCard(r);
  const img = document.createElement('img');
  img.className = 'card-img';
  img.alt = `${displayName(r)} — ${ENDINGS[r.ending].name}`;
  img.src = canvas.toDataURL('image/png');
  const row = document.createElement('div');
  row.className = 'card-actions';
  const btn = (label: string, fn: () => void, primary = false) => {
    const b = document.createElement('button');
    b.textContent = label;
    b.className = primary ? 'btn primary' : 'btn';
    b.onclick = fn;
    row.append(b);
  };
  btn(UI.saveImage, () => void saveCard(canvas, r));
  if (canShareFiles()) btn(UI.share, () => void shareCard(canvas, r));
  if (r.daily) {
    const share = document.createElement('button');
    share.className = 'btn';
    share.textContent = UI.copyDaily;
    share.onclick = () =>
      void copyText(dailyShareText(r)).then((ok) => {
        share.textContent = ok ? UI.copied : UI.copyFailed;
        setTimeout(() => (share.textContent = UI.copyDaily), 1600);
      });
    row.append(share);
  }
  for (const [label, fn, primary] of actions) btn(label, fn, primary);
  const fate = document.createElement('p');
  fate.className = 'fate-code';
  // 천 년 전의 생은 운명 번호로 다시 열리지 않는다 (비밀 이름으로만)
  fate.textContent = endingEra(r.ending) ? UI.ancientFate : UI.fateLine(fateCode(Number(r.id))) + (r.daily ? ` · ${UI.dailyLine(r.daily)}` : '');
  const whisper = document.createElement('p');
  whisper.className = 'ledger-whisper';
  if (!endingEra(r.ending)) whisper.textContent = UI.ledgerWhispers[Number(r.id) % UI.ledgerWhispers.length];
  wrapEl.append(img, fate, ...(whisper.textContent ? [whisper] : []), row);
  return wrapEl;
}

/** 생애 그래프: 나이(가로) × 계층(세로)의 계단선. 오르내린 삶이 한눈에 보이게 */
function lifeGraph(r: LifeRecord): HTMLElement {
  const box = document.createElement('figure');
  box.className = 'life-graph';
  const W2 = 320, H2 = 120, pad = 18;
  const pts = r.rankHistory!.slice().sort((a, b) => a[0] - b[0]);
  const maxAge = Math.max(r.deathAge, 1);
  const x = (age: number) => pad + ((W2 - pad * 2) * age) / maxAge;
  const y = (rank: number) => H2 - pad - ((H2 - pad * 2) * rank) / (RANKS.length - 1);
  let d = `M${x(0)} ${y(pts[0][1])}`;
  for (const [age, rank] of pts.slice(1)) d += `H${x(age).toFixed(1)}V${y(rank).toFixed(1)}`;
  d += `H${x(maxAge)}`;
  const dots = pts.map(([age, rank]) => `<circle cx="${x(age).toFixed(1)}" cy="${y(rank).toFixed(1)}" r="3"/>`).join('');
  const startName = RANKS[pts[0][1]].name;
  const endName = RANKS[pts[pts.length - 1][1]].name;
  box.innerHTML =
    `<figcaption>${UI.lifeGraph}</figcaption>` +
    `<svg viewBox="0 0 ${W2} ${H2}" role="img" aria-label="${startName}에서 ${endName}까지">` +
    `<line class="axis" x1="${pad}" y1="${H2 - pad}" x2="${W2 - pad}" y2="${H2 - pad}"/>` +
    `<line class="axis" x1="${pad}" y1="${y(3.5)}" x2="${W2 - pad}" y2="${y(3.5)}"/>` +
    `<line class="axis" x1="${pad}" y1="${y(5.5)}" x2="${W2 - pad}" y2="${y(5.5)}"/>` +
    `<path class="line" d="${d}"/>${dots}` +
    `<text x="${pad}" y="12">${startName}</text><text x="${W2 - pad}" y="12" text-anchor="end">${endName}</text>` +
    `<text x="${pad}" y="${H2 - 4}">0</text><text x="${W2 - pad}" y="${H2 - 4}" text-anchor="end">${r.deathAge}세</text></svg>`;
  return box;
}

/** 관계 그래프: 나이(가로) × 친밀(금색 실선)·주도권(붉은 점선). 점선 눈금은 관계 단계가 바뀌는 친밀 값 */
function bondGraph(r: LifeRecord): HTMLElement {
  const box = document.createElement('figure');
  box.className = 'life-graph bond-graph';
  const W2 = 320, H2 = 120, pad = 18;
  const pts = r.bondHistory!.slice().sort((a, b) => a[0] - b[0]);
  const maxAge = Math.max(r.deathAge, 1);
  const x = (age: number) => pad + ((W2 - pad * 2) * age) / maxAge;
  const y = (v: number) => H2 - pad - ((H2 - pad * 2) * v) / 100; // 0~100
  const step = (val: (p: (typeof pts)[number]) => number) => {
    let d = `M${x(0)} ${y(val(pts[0])).toFixed(1)}`;
    for (const p of pts.slice(1)) d += `H${x(p[0]).toFixed(1)}V${y(val(p)).toFixed(1)}`;
    return d + `H${x(maxAge)}`;
  };
  const ticks = BALANCE.bondThresholds.map((t) => `<line class="tick" x1="${pad}" y1="${y(t)}" x2="${W2 - pad}" y2="${y(t)}"/>`).join('');
  box.innerHTML =
    `<figcaption>${UI.bondGraph} <span class="lg aff">— ${UI.affinity}</span> <span class="lg dom">··· ${UI.dominance}</span></figcaption>` +
    `<svg viewBox="0 0 ${W2} ${H2}" role="img" aria-label="${UI.bondGraph}">` +
    `<line class="axis" x1="${pad}" y1="${H2 - pad}" x2="${W2 - pad}" y2="${H2 - pad}"/>` +
    `<line class="axis" x1="${pad}" y1="${y(50)}" x2="${W2 - pad}" y2="${y(50)}"/>${ticks}` +
    `<path class="dom" d="${step((p) => (p[2] + 100) / 2)}"/>` + // 주도권 -100~100 → 0~100 (가운데 줄 = 0)
    `<path class="aff" d="${step((p) => p[1])}"/>` +
    `<text x="${pad}" y="${H2 - 4}">0</text><text x="${W2 - pad}" y="${H2 - 4}" text-anchor="end">${r.deathAge}세</text></svg>`;
  return box;
}
