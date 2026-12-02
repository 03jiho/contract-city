// 계약 감정식 연출: 은침의 핏방울 → 유리판에 피로 그려지는 계약체의 문장 → 여섯 칸 등급 눈금이 아래부터 차오름 → 등급 도장.
// 등급마다 무게가 다르다. 최하는 잿빛으로 금이 가고, 상등급은 금빛, 특등급은 빛줄기와 금가루가 쏟아지고,
// 규격 외는 눈금이 넘쳐 깨지며 붉은 섬광과 함께 화면이 흔들린다.
// 처음 클릭은 연출을 끝 장면으로 건너뛰고, 그다음 클릭(또는 Space/Enter)으로 닫는다.
import { CONTRACTORS, GRADE_NAMES } from '../content/contractors';
import { UI } from '../content/strings';
import { voiceOf } from '../content/voices';
import type { ContractorKind } from '../engine/types';
import { sigilSvg } from './art';
import { play } from './sound';

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

/** 등급 → 계약체 반응 대사의 키 (content/voices.ts) */
const reactionKey = (g: number) => (g <= 2 ? 'ap_low' : g === 3 ? 'ap_mid' : g === 4 ? 'ap_high' : g === 5 ? 'ap_top' : 'ap_out');

export function showAppraisal(grade: number, kind: ContractorKind, onClose: () => void) {
  const g = Math.max(1, Math.min(6, grade));
  const overlay = el('div', `appraisal g${g}`);
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-label', `${UI.apLabel} · ${GRADE_NAMES[g - 1]}`);

  // 왼쪽: 은침과 유리판, 피로 그려지는 문장
  const plate = el('div', 'ap-plate');
  plate.append(el('span', 'ap-needle'), el('span', 'ap-drop'), el('span', 'ap-ripple'));
  const sigil = el('div', 'ap-sigil');
  sigil.innerHTML = sigilSvg(kind);
  plate.append(sigil);

  // 오른쪽: 여섯 칸 눈금 (위가 규격 외)
  const gauge = el('ol', 'ap-gauge');
  const cells = GRADE_NAMES.map((name, i) => {
    const li = el('li', '', name);
    li.dataset.g = String(i + 1);
    return li;
  });
  for (const c of [...cells].reverse()) gauge.append(c);

  // 도장과 말
  const stamp = el('div', 'ap-stamp');
  stamp.append(el('span', 'ap-stamp-name', GRADE_NAMES[g - 1]));
  const words = el('div', 'ap-words');
  // 누가 하는 말인지 이름표를 붙인다: 감정관 / 내 계약체
  const line = (cls: string, who: string, text: string) => {
    const p = el('p', cls);
    p.append(el('span', 'ap-who', who), document.createTextNode(text));
    return p;
  };
  words.append(line('ap-judge', UI.apJudgeWho, UI.apJudge[g - 1]), line('ap-voice', CONTRACTORS[kind].name, voiceOf(reactionKey(g), kind) ?? ''));
  // 여는 장면: 무슨 날인지 먼저 알려 준다
  const intro = el('div', 'ap-intro');
  intro.append(el('h2', 'ap-intro-title', UI.apLabel), el('p', 'ap-intro-sub', UI.apIntro));

  const fx = el('div', 'ap-fx'); // 상·특등급 금가루, 규격 외 붉은 재
  if (g >= 4) {
    const n = g === 5 ? 60 : g === 4 ? 16 : 30;
    for (let i = 0; i < n; i++) {
      const p = el('span');
      p.style.left = `${Math.random() * 100}%`;
      p.style.animationDelay = `${(Math.random() * 2).toFixed(2)}s`;
      p.style.setProperty('--sz', `${(2 + Math.random() * 3).toFixed(1)}px`);
      fx.append(p);
    }
  }

  const stage = el('div', 'ap-stage');
  stage.append(plate, gauge);
  overlay.append(fx, intro, el('p', 'ap-label num', UI.apLabel), stage, stamp, words, el('p', 'birth-hint', UI.birthHint));
  document.body.append(overlay);

  // ── 순서: 핏방울(0.5s) → 문장(0.9s) → 눈금(2.1s~) → 도장 → 말
  const timers: number[] = [];
  const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    timers.forEach(clearTimeout);
    cells.forEach((c, i) => c.classList.toggle('on', i < g));
    cells[g - 1].classList.add('hit');
    overlay.classList.add('begun', 'dropped', 'drawn', 'stamped', 'spoken');
    if (g === 6) overlay.classList.add('broken');
  };

  const motion = !document.documentElement.classList.contains('no-motion');
  if (!motion) finish();
  else {
    // 여는 장면(무슨 날인지) → 유리판이 드러나고 → 핏방울 → 문장 → 눈금 → 도장. 긴장되도록 천천히
    at(2400, () => overlay.classList.add('begun'));
    at(3600, () => {
      overlay.classList.add('dropped');
      play('drip');
    });
    at(4300, () => overlay.classList.add('drawn'));
    let t = 7200;
    let delay = 420;
    for (let i = 0; i < g; i++) {
      if (i === g - 1 && g >= 4) t += g === 4 ? 500 : g === 5 ? 1300 : 900; // 높은 등급일수록 마지막 칸 앞에서 숨을 고른다
      const idx = i;
      at(t, () => {
        cells[idx].classList.add('on');
        play('tick');
      });
      t += delay;
      delay *= 1.3;
    }
    if (g === 6) {
      at(t, () => overlay.classList.add('broken'));
      t += 700;
    }
    t += 500;
    at(t, () => {
      cells[g - 1].classList.add('hit');
      overlay.classList.add('stamped');
      play('stamp');
      if (g >= 4) play(g === 6 ? 'dread' : 'glory');
    });
    at(t + 1400, () => {
      overlay.classList.add('spoken');
      finished = true;
    });
  }

  const close = () => {
    if (!finished) return finish(); // 첫 클릭: 끝 장면으로
    document.removeEventListener('keydown', onKey, true);
    overlay.classList.add('leaving');
    window.setTimeout(() => {
      overlay.remove();
      onClose();
    }, 280);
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
}
