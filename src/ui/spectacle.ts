// 전면 연출: 왕가 탄생, 규격 외, 히든 이벤트, 엔딩.
//   glory   : 금빛 · 반짝이는 입자 · 빛줄기 (드물고 좋은 일)
//   dread   : 붉은 섬광 · 화면 흔들림 · 노이즈 (재앙)
//   mystery : 보랏빛 안개 (설명할 수 없는 일)
//   doom    : 검붉은 암전 · 긴 진동 · 하늘의 균열 (종언)
// 클릭/Space/Enter로 닫는다 (처음 0.8초는 실수로 넘기지 않게 막는다). 자동 결정 중에는 잠시 뒤 스스로 닫힌다.
import { UI } from '../content/strings';
import { artSvg } from './art';
import { play } from './sound';

export interface SpectacleOpts {
  art: string;
  tone: 'glory' | 'dread' | 'mystery' | 'doom';
  label?: string;
  title: string;
  sub?: string;
  badge?: string; // 엔딩 희귀도 등
  /** [옛 이름, 새 이름, 도장]: 옛 이름이 한 글자씩 지워지고 새 이름이 새겨진 뒤 도장이 찍힌다 (첫 계약) */
  rename?: [string, string, string];
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

/** autoMs: 자동 결정 중이면 그만큼 보여 준 뒤 스스로 닫는다. */
export function showSpectacle(o: SpectacleOpts, onClose: () => void, autoMs?: number) {
  const overlay = el('div', `spectacle tone-${o.tone}`);
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-label', o.title);

  // 분위기 입자: 금빛 반짝임 / 붉은 재 / 보랏빛 안개 조각
  const particles = el('div', 'sp-particles');
  const count = o.tone === 'glory' ? 46 : o.tone === 'doom' ? 70 : o.tone === 'dread' ? 30 : 18;
  for (let i = 0; i < count; i++) {
    const p = el('span');
    p.style.left = `${Math.random() * 100}%`;
    p.style.top = `${Math.random() * 100}%`;
    p.style.animationDelay = `${(Math.random() * 2.4).toFixed(2)}s`;
    p.style.setProperty('--sz', `${(2 + Math.random() * (o.tone === 'mystery' ? 90 : 5)).toFixed(1)}px`);
    particles.append(p);
  }

  const art = el('div', 'sp-art');
  art.innerHTML = artSvg(o.art);
  const text = el('div', 'sp-text');
  if (o.label) text.append(el('p', 'sp-label num', o.label));
  if (o.rename) {
    const [from, to, stamp] = o.rename;
    const h = el('h1', 'sp-title sp-rename');
    const old = el('span', 'rn-old');
    const neu = el('span', 'rn-new');
    [...from].forEach((c, i) => old.append(Object.assign(el('span', '', c), { style: `animation-delay:${1.2 + i * 0.45}s` })));
    [...to].forEach((c, i) => neu.append(Object.assign(el('span', '', c), { style: `animation-delay:${2.8 + i * 0.5}s` })));
    h.append(old, neu);
    text.append(h, el('p', 'sp-stamp', stamp));
  } else text.append(el('h1', 'sp-title', o.title));
  if (o.sub) text.append(el('p', 'sp-sub', o.sub));
  if (o.badge) text.append(el('p', 'sp-badge', o.badge));
  const hint = el('p', 'birth-hint', UI.birthHint);
  overlay.append(particles, el('div', 'sp-flash'), ...(o.tone === 'doom' ? [el('div', 'sp-crack')] : []), art, text, hint);
  document.body.append(overlay);
  play(o.tone);

  const openedAt = Date.now();
  const guardMs = o.rename ? 4600 : o.tone === 'doom' ? 2200 : 800; // 종언·개명은 끝까지 보게 한다
  let closed = false;
  const close = () => {
    if (closed || Date.now() - openedAt < guardMs) return;
    closed = true;
    document.removeEventListener('keydown', onKey, true);
    overlay.classList.add('leaving');
    window.setTimeout(() => {
      overlay.remove();
      onClose();
    }, 260);
  };
  function onKey(e: KeyboardEvent) {
    if (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      close();
    }
  }
  overlay.onclick = close;
  document.addEventListener('keydown', onKey, true);
  if (autoMs) window.setTimeout(close, Math.max(autoMs, guardMs));
}

/** 'omen' 로그 항목(그림|제목|부제|분위기)을 연출 옵션으로 */
export function omenToSpectacle(text: string): SpectacleOpts {
  const [art, title, sub, tone] = text.split('|');
  return { art, title, sub: sub || undefined, tone: (tone as SpectacleOpts['tone']) || 'glory' };
}
