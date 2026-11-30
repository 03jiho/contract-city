// 엔딩 카드: canvas 1080×1350에 그린 뒤 PNG로 저장하거나 공유한다.
import { CONTRACTORS, GRADE_NAMES } from '../content/contractors';
import { BOND_SUMMARY, ENDINGS } from '../content/endings';
import { UI } from '../content/strings';
import { TRAIT_DEFS } from '../content/traits';
import { TITLE_BY_ID } from '../engine/titles';
import { TRAITS, tierOf } from '../engine/traits';
import type { LifeRecord } from './storage';

const W = 1080;
const H = 1350;
const SERIF = '"Noto Serif KR", "Nanum Myeongjo", "Batang", Georgia, serif';
const C = { bg: '#0d0b0a', panel: '#161311', ink: '#d9d1c7', dim: '#8a8078', faint: '#4a433e', accent: '#b08a5a', gold: '#d4a373', blood: '#8c3b32' };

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

function text(ctx: CanvasRenderingContext2D, s: string, x: number, y: number, size: number, color: string, opts: { weight?: number; align?: CanvasTextAlign; spacing?: number } = {}) {
  ctx.font = `${opts.weight ?? 400} ${size}px ${SERIF}`;
  ctx.fillStyle = color;
  ctx.textAlign = opts.align ?? 'center';
  ctx.letterSpacing = `${opts.spacing ?? 0}px`;
  ctx.fillText(s, x, y);
  ctx.letterSpacing = '0px';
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
  // 단계 경계 25/50/75/100
  ctx.lineWidth = 1.5;
  for (const lvl of [0.25, 0.5, 0.75, 1]) {
    poly(TRAITS.map(() => lvl));
    ctx.strokeStyle = lvl === 1 ? C.faint : 'rgba(74,67,62,0.55)';
    ctx.stroke();
  }
  TRAITS.forEach((_, i) => {
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(...point(i, 1));
    ctx.strokeStyle = 'rgba(74,67,62,0.55)';
    ctx.stroke();
  });
  // 성향
  poly(TRAITS.map((t) => r.traits[t] / 100));
  ctx.fillStyle = 'rgba(176,138,90,0.28)';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = C.accent;
  ctx.stroke();
  // 라벨: 성향 이름 + 단계 이름
  TRAITS.forEach((t, i) => {
    const [x, y] = point(i, 1.22);
    const d = TRAIT_DEFS[t];
    const tier = tierOf(r.traits[t]);
    text(ctx, d.name, x, y - 6, 28, C.dim);
    text(ctx, d.tierNames[tier], x, y + 30, 26, tier >= 2 ? C.gold : C.ink, { weight: tier === 3 ? 700 : 400 });
  });
}

export function drawCard(r: LifeRecord): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  ctx.textBaseline = 'alphabetic';

  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = C.faint;
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, W - 72, H - 72);

  text(ctx, `${UI.title} · ${UI.lifeRecord}`, W / 2, 112, 26, C.dim, { spacing: 8 });

  const name = displayName(r);
  text(ctx, name, W / 2, 210, 72, r.erased ? C.dim : C.ink);
  if (r.erased) {
    ctx.font = `400 72px ${SERIF}`;
    const w = ctx.measureText(name).width;
    ctx.fillStyle = C.blood;
    ctx.fillRect(W / 2 - w / 2, 186, w, 4);
  }
  const c = CONTRACTORS[r.contractor];
  text(ctx, `${UI.lifespan(r.deathAge)} · ${c.name} · ${GRADE_NAMES[r.grade - 1]}`, W / 2, 268, 30, C.dim);
  text(ctx, `— ${ENDINGS[r.ending].name} —`, W / 2, 360, 54, C.accent, { spacing: 12 });

  radar(ctx, r, W / 2, 680, 190);

  // 칭호
  const titles = r.titles.map((id) => TITLE_BY_ID.get(id)?.name ?? id);
  ctx.font = `400 30px ${SERIF}`;
  const chips = titles.length ? titles : [UI.noTitle];
  const widths = chips.map((t) => ctx.measureText(t).width + 48);
  let x = W / 2 - (widths.reduce((a, b) => a + b, 0) + (chips.length - 1) * 20) / 2;
  chips.forEach((t, i) => {
    ctx.strokeStyle = titles.length ? C.accent : C.faint;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, 966, widths[i], 54, 27);
    ctx.stroke();
    text(ctx, t, x + widths[i] / 2, 1003, 30, titles.length ? C.accent : C.dim);
    x += widths[i] + 20;
  });

  // 관계 한 문장
  ctx.font = `italic 400 34px ${SERIF}`;
  wrap(ctx, BOND_SUMMARY[r.bond], 860).forEach((line, i) => {
    ctx.font = `italic 400 34px ${SERIF}`;
    ctx.fillStyle = C.ink;
    ctx.textAlign = 'center';
    ctx.fillText(line, W / 2, 1110 + i * 52);
  });

  text(ctx, r.date.slice(0, 10).replaceAll('-', '.'), W / 2, 1282, 24, C.faint, { spacing: 4 });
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
export function cardPanel(r: LifeRecord, actions: [label: string, fn: () => void, primary?: boolean][]): HTMLElement {
  const wrapEl = document.createElement('div');
  wrapEl.className = 'card-panel';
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
    if (primary) b.className = 'primary';
    b.onclick = fn;
    row.append(b);
  };
  btn(UI.saveImage, () => void saveCard(canvas, r));
  if (canShareFiles()) btn(UI.share, () => void shareCard(canvas, r));
  for (const [label, fn, primary] of actions) btn(label, fn, primary);
  wrapEl.append(img, row);
  return wrapEl;
}
