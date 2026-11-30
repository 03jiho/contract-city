// 혈서 연출: 혈서 선택지를 고르면 화면 전체를 덮고 순서대로 보여 준다.
//   1. 손바닥의 세 줄 중 한 줄이 타오른다
//   2. 명령문이 크게 찍힌다
//   3. 계약체의 인과 반응 대사, 이행/뒤틀림 판정, 신분에 따른 한 줄
// 클릭 한 번이면 끝 장면으로 건너뛰고, 한 번 더 누르면 닫힌다.
import { BALANCE } from '../content/balance';
import { CONTRACTORS } from '../content/contractors';
import { classOf } from '../content/ranks';
import { UI } from '../content/strings';
import type { LifeState } from '../engine/types';
import { palmSvg, sigilSvg } from './art';
import { play } from './sound';

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

export interface OathScene {
  s: LifeState; // choose() 이후의 상태
  command: string;
  remainingBefore: number;
  twisted: boolean;
  reaction: string;
}

export function showOath(scene: OathScene, onClose: () => void) {
  const { s, command, remainingBefore, twisted, reaction } = scene;
  const burning = BALANCE.lastWords - remainingBefore; // 이번에 타는 줄의 순번
  const motion = !document.documentElement.classList.contains('no-motion');

  const overlay = el('div', 'oath-overlay');
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-label', UI.lastWordFull);
  const palm = el('div', 'oath-palm');
  palm.innerHTML = palmSvg(remainingBefore);
  const label = el('p', 'oath-label num', UI.oathLabel);
  const cmd = el('p', 'oath-command', command);
  const answer = el('div', 'oath-answer');
  const sigil = el('div', 'oath-sigil');
  sigil.innerHTML = sigilSvg(s.contractor.kind);
  const words = el('div', 'oath-words');
  words.append(
    el('p', 'oath-voice', reaction),
    el('p', twisted ? 'oath-verdict twisted' : 'oath-verdict', twisted ? UI.oathTwisted : UI.oathObeyed),
    el('p', 'oath-class', UI.oathClass[classOf(s.rank)]),
  );
  if (s.lastWords === 0) words.append(el('p', 'oath-last', UI.oathLast));
  words.append(el('p', 'oath-left num', `${CONTRACTORS[s.contractor.kind].name} · ${UI.oathLeft(s.lastWords)}`));
  answer.append(sigil, words);
  const hint = el('p', 'birth-hint', UI.birthHint);
  overlay.append(label, palm, cmd, answer, hint);
  document.body.append(overlay);
  play('oath');

  const timers: number[] = [];
  let stage = 0;
  const burn = () => (palm.innerHTML = palmSvg(remainingBefore, burning));
  const steps: (() => void)[] = [
    () => { burn(); overlay.classList.add('s1'); },
    () => overlay.classList.add('s2'),
    () => overlay.classList.add('s3'),
  ];
  const runTo = (n: number) => {
    while (stage < n) steps[stage++]();
  };
  if (motion) {
    timers.push(window.setTimeout(() => runTo(1), 900));
    timers.push(window.setTimeout(() => runTo(2), 2100));
    timers.push(window.setTimeout(() => runTo(3), 3400));
  } else runTo(3);

  const close = () => {
    timers.forEach(clearTimeout);
    document.removeEventListener('keydown', onKey, true);
    overlay.remove();
    onClose();
  };
  const advance = () => {
    if (stage < steps.length) {
      timers.forEach(clearTimeout);
      runTo(steps.length);
    } else close();
  };
  function onKey(e: KeyboardEvent) {
    if (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      advance();
    }
  }
  overlay.onclick = advance;
  document.addEventListener('keydown', onKey, true);
}
