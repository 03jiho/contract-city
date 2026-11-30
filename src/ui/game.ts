// 게임 화면: 자동 진행 타이머 + 로그 + 선택지 + 상태 패널.
// 엔진이 state.log에 쌓은 항목 중 아직 안 그린 것만 그린다. 매 걸음 뒤 자동 저장.
import { BALANCE, STAGES } from '../content/balance';
import { CONTRACTORS, GRADE_NAMES } from '../content/contractors';
import { BOND_NAMES, DISTRICTS, TREASURES, UI } from '../content/strings';
import { TRAIT_DEFS } from '../content/traits';
import { bondOf } from '../engine/affinity';
import { choose, step, visibleChoices } from '../engine/life';
import { TITLE_BY_ID } from '../engine/titles';
import { TRAITS, tierOf } from '../engine/traits';
import type { LifeState, LogEntry, StepResult } from '../engine/types';
import { cardPanel } from './endingCard';
import { recordLife, save, type SaveData } from './storage';

const SPEEDS = [1, 2, 4, 8];
// 1배속 ≈ 한 판 10분 (글자당 90ms ≈ 초당 11자, 한국어 묵독 속도)
const BASE_DELAY = 1500; // ms, 한 줄 최소 대기
const PER_CHAR = 90; // ms, 글자당 읽기 시간

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

export function applyMotion(on: boolean) {
  document.documentElement.classList.toggle('no-motion', !on);
}

export function startGame(root: HTMLElement, s: LifeState, data: SaveData, onExit: (to?: 'codex') => void) {
  const settings = data.settings;
  root.innerHTML = '';
  const wrap = el('div', 'game');
  const status = el('aside', 'status');
  const main = el('main', 'story');
  const logBox = el('div', 'log');
  logBox.setAttribute('aria-live', 'polite');
  const choiceBox = el('div', 'choices');
  const controls = el('footer', 'controls');
  const pauseBtn = el('button', '', UI.pause);
  const speedBtn = el('button');
  const numBtn = el('button', '', UI.numbers);
  const motionBtn = el('button', '', UI.motion);
  controls.append(pauseBtn, speedBtn, numBtn, motionBtn, el('span', 'keys', UI.hintKeys));
  main.append(logBox, choiceBox);
  wrap.append(status, main, controls);
  root.append(wrap);

  let speedIdx = Math.max(0, SPEEDS.indexOf(settings.speed));
  let paused = false;
  let timer = 0;
  let rendered = 0;
  let done = false;
  let statusOpen = false; // 모바일에서 상태 패널 펼침 여부

  function persist() {
    data.current = s.ending ? null : s;
    save(data);
  }

  function syncControls() {
    pauseBtn.textContent = paused ? UI.resume : UI.pause;
    speedBtn.textContent = `${UI.speed} ×${SPEEDS[speedIdx]}`;
    numBtn.setAttribute('aria-pressed', String(settings.showNumbers));
    motionBtn.setAttribute('aria-pressed', String(settings.motion));
    applyMotion(settings.motion);
  }

  function renderEntry(e: LogEntry) {
    if (e.kind === 'stage') {
      logBox.append(el('h2', 'stage', e.text));
      return;
    }
    const block = el('div', `entry ${e.kind}`);
    if (e.kind === 'event') block.append(el('span', 'age', UI.age(e.age)));
    if (e.kind === 'voice') block.append(el('span', 'speaker', CONTRACTORS[s.contractor.kind].name));
    for (const para of e.text.split('\n\n')) block.append(el('p', '', para));
    logBox.append(block);
  }

  function renderLog() {
    for (; rendered < s.log.length; rendered++) renderEntry(s.log[rendered]);
    main.scrollTop = main.scrollHeight;
  }

  const prevTiers = new Map<string, number>();

  function barRow(name: string, value: number, valueText: string, cls = '') {
    const li = el('li', cls);
    const label = el('div', 'trait-label');
    const shown = settings.showNumbers ? `${valueText} ${Math.round(value)}`.trim() : valueText;
    label.append(el('span', 'trait-name', name), el('span', 'tier', shown));
    const bar = el('div', 'bar');
    const fillEl = el('div', 'fill');
    fillEl.style.width = `${value}%`;
    bar.append(fillEl);
    li.append(label, bar);
    return li;
  }

  function renderStatus() {
    const c = CONTRACTORS[s.contractor.kind];
    status.innerHTML = '';
    status.classList.toggle('open', statusOpen);

    // 요약: 모바일에서 항상 보이는 한 줄. 누르면 펼친다.
    const summary = el('button', 'summary');
    summary.setAttribute('aria-expanded', String(statusOpen));
    const titles = el('span', 'titles');
    if (s.titles.length) for (const id of s.titles) titles.append(el('span', 'title-chip', TITLE_BY_ID.get(id)!.name));
    else titles.append(el('span', 'title-none', UI.noTitle));
    summary.append(
      el('span', s.flags.includes('name_erased') ? 'who erased' : 'who', s.name),
      el('span', 'meta age-line', `${UI.age(s.age)} · ${STAGES[Math.min(s.stageIndex, STAGES.length - 1)].name}`),
      titles,
      el('span', 'toggle', statusOpen ? '▴' : '▾'),
    );
    summary.onclick = () => {
      statusOpen = !statusOpen;
      renderStatus();
    };

    const details = el('div', 'details');
    details.append(
      el('div', 'meta', `${UI.district} · ${DISTRICTS[s.district]}`),
      el('div', 'meta', `${UI.contractor} · ${c.name} (${GRADE_NAMES[s.contractor.grade - 1]})`),
      el('div', 'meta', `${UI.bond} · ${BOND_NAMES[bondOf(s)]}`),
      el('div', 'meta', `${UI.lastWord} · ${'●'.repeat(s.lastWords)}${'○'.repeat(BALANCE.lastWords - s.lastWords)}`),
    );
    if (s.treasure) details.append(el('div', 'meta', `${UI.treasureLabel} · ${TREASURES[s.treasure]}${s.flags.includes('treasure_lost') ? ' (×)' : ''}`));

    const list = el('ul', 'traits');
    for (const t of TRAITS) {
      const d = TRAIT_DEFS[t];
      const tier = tierOf(s.traits[t]);
      const changed = prevTiers.has(t) && prevTiers.get(t) !== tier;
      prevTiers.set(t, tier);
      list.append(barRow(d.name, s.traits[t], d.tierNames[tier], `tier-${tier}${changed ? ' pulse' : ''}`));
    }
    list.append(barRow(UI.toll, s.toll, '', 'toll'));
    details.append(list);
    if (s.losses.length) details.append(el('div', 'losses', `${UI.lost} · ${s.losses.slice(-4).join(', ')}`));

    status.append(summary, details);
  }

  function schedule() {
    clearTimeout(timer);
    if (paused || done) return;
    const last = s.log[s.log.length - 1];
    const delay = (BASE_DELAY + (last?.text.length ?? 0) * PER_CHAR) / SPEEDS[speedIdx];
    timer = window.setTimeout(advance, delay);
  }

  function after(r: StepResult) {
    persist();
    renderLog();
    renderStatus();
    if (r === 'choice') showChoices();
    else if (r === 'ending') showEnding();
    else schedule();
  }

  function advance() {
    after(step(s));
  }

  function showChoices() {
    choiceBox.innerHTML = '';
    visibleChoices(s).forEach((c, i) => {
      const b = el('button', c.lastWord ? 'choice last-word' : 'choice');
      b.append(el('span', 'num', `${i + 1}`), el('span', 'text', c.text));
      if (c.lastWord) b.append(el('span', 'hint', UI.lastWord));
      else if (c.hint) b.append(el('span', 'hint', c.hint));
      b.onclick = () => {
        choiceBox.innerHTML = '';
        after(choose(s, c.index));
      };
      choiceBox.append(b);
    });
    (choiceBox.firstElementChild as HTMLElement | null)?.focus({ preventScroll: true });
    main.scrollTop = main.scrollHeight;
  }

  function showEnding() {
    done = true;
    clearTimeout(timer);
    choiceBox.innerHTML = '';
    const rec = recordLife(data, s);
    save(data);
    choiceBox.append(cardPanel(rec, [[UI.codex, () => exit('codex')], [UI.again, () => exit(), true]]));
    (choiceBox.querySelector('button.primary') as HTMLElement | null)?.focus({ preventScroll: true });
    main.scrollTop = main.scrollHeight;
  }

  function togglePause() {
    paused = !paused;
    syncControls();
    if (!paused && !s.awaiting) schedule();
    else clearTimeout(timer);
  }

  function setSpeed(idx: number) {
    speedIdx = Math.max(0, Math.min(SPEEDS.length - 1, idx));
    settings.speed = SPEEDS[speedIdx];
    persist();
    syncControls();
    if (!paused && !s.awaiting) schedule();
  }

  function onKey(e: KeyboardEvent) {
    if (e.target instanceof HTMLInputElement) return;
    const n = Number(e.key);
    if (n >= 1 && n <= 9 && !done) {
      (choiceBox.children[n - 1] as HTMLButtonElement | undefined)?.click();
    } else if (e.key === ' ') {
      e.preventDefault();
      if (!done) togglePause();
    } else if (e.key === '+' || e.key === '=') setSpeed(speedIdx + 1);
    else if (e.key === '-') setSpeed(speedIdx - 1);
  }

  function exit(to?: 'codex') {
    clearTimeout(timer);
    document.removeEventListener('keydown', onKey);
    onExit(to);
  }

  pauseBtn.onclick = togglePause;
  speedBtn.onclick = () => setSpeed((speedIdx + 1) % SPEEDS.length);
  numBtn.onclick = () => {
    settings.showNumbers = !settings.showNumbers;
    persist();
    syncControls();
    renderStatus();
  };
  motionBtn.onclick = () => {
    settings.motion = !settings.motion;
    persist();
    syncControls();
  };
  document.addEventListener('keydown', onKey);

  syncControls();
  persist();
  renderLog();
  renderStatus();
  if (s.ending) showEnding();
  else if (s.awaiting) showChoices();
  else schedule();
}
