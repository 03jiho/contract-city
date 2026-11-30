// 게임 화면.
//   상단 바: 등록번호·이름 / 성향 미니 막대 / 조작(일시정지, 배속, 자동 결정, 수치, 연출, 나가기)
//   본문: 지금 일어난 일(현재 카드, 선택지 포함) + 지난 기록(최신순 장부)
//   옆: 계약·칭호·성향·대가 카드. 모바일에서는 하단 탭으로 기록/상태를 오간다.
// 매 걸음 뒤 자동 저장. 렌더는 state.log에서 매번 다시 그린다(항목 100여 개라 충분히 가볍다).
import { BALANCE, STAGES } from '../content/balance';
import { CONTRACTORS, GRADE_NAMES } from '../content/contractors';
import { familyOf } from '../content/families';
import { RANKS } from '../content/ranks';
import { BOND_NAMES, DISTRICTS, TREASURES, UI } from '../content/strings';
import { ENDINGS, RARITY_NAMES } from '../content/endings';
import { TIER_LABELS, TRAIT_DEFS } from '../content/traits';
import { bondOf } from '../engine/affinity';
import { choose, step, visibleChoices } from '../engine/life';
import { TITLE_BY_ID } from '../engine/titles';
import { TRAITS, tierOf } from '../engine/traits';
import type { LifeState, LogEntry, StepResult } from '../engine/types';
import { cardPanel, registryNo } from './endingCard';
import { showOath } from './oath';
import { setMood, play as sfx, soundControl } from './sound';
import { omenToSpectacle, showSpectacle, type SpectacleOpts } from './spectacle';
import { recordLife, save, type SaveData } from './storage';

const SPEEDS = [1, 2, 4, 8];
// 1배속 ≈ 한 판 15분. 대기 시간 = 기본 + (새로 나온 글자 수 × 글자당 시간)
const BASE_DELAY = 2200; // ms
const PER_CHAR = 105; // ms ≈ 초당 9~10자
const AUTO_DECIDE_DELAY = 6000; // ms, 자동 결정까지 기다리는 시간 (배속으로 나눔)

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

export function applyMotion(on: boolean) {
  document.documentElement.classList.toggle('no-motion', !on);
}

/** 로그를 장부 단위로 묶는다: 단계 머리글 / 사건(이벤트 + 뒤따른 선택·결과·대사·변화) / 한 줄 */
type Group = { kind: 'stage' | 'episode' | 'filler'; start: number; items: LogEntry[] };
function group(log: LogEntry[]): Group[] {
  const out: Group[] = [];
  log.forEach((e, i) => {
    if (e.kind === 'omen') return; // 전면 연출 표식은 기록에 그리지 않는다
    if (e.kind === 'stage') out.push({ kind: 'stage', start: i, items: [e] });
    else if (e.kind === 'event' || e.kind === 'ending') out.push({ kind: 'episode', start: i, items: [e] });
    else if (e.kind === 'filler') out.push({ kind: 'filler', start: i, items: [e] });
    else {
      const last = out[out.length - 1];
      if (last?.kind === 'episode') last.items.push(e);
      else out.push({ kind: 'episode', start: i, items: [e] });
    }
  });
  return out;
}

export function startGame(root: HTMLElement, s: LifeState, data: SaveData, onExit: (to?: 'codex' | 'heir') => void) {
  const settings = data.settings;
  const voiceName = CONTRACTORS[s.contractor.kind].name;
  root.innerHTML = '';

  // ── 뼈대
  const app = el('div', 'game');
  app.dataset.tab = 'log';
  const top = el('header', 'topbar');
  const ident = el('div', 'ident');
  const crisisBanner = el('div', 'crisis-banner', UI.crisisBanner);
  const mini = el('ul', 'mini');
  const ctrl = el('div', 'ctrl');
  const pauseBtn = el('button', 'btn');
  const seg = el('div', 'seg');
  seg.setAttribute('role', 'group');
  seg.setAttribute('aria-label', UI.speed);
  const speedBtns = SPEEDS.map((v, i) => {
    const b = el('button', 'btn', `${v}×`);
    b.onclick = () => setSpeed(i);
    seg.append(b);
    return b;
  });
  const autoBtn = el('button', 'btn', UI.autoDecide);
  const numBtn = el('button', 'btn', UI.numbers);
  const motionBtn = el('button', 'btn', UI.motion);
  const soundBtn = soundControl(settings, () => save(data));
  const exitBtn = el('button', 'btn', UI.exit);
  ctrl.append(pauseBtn, seg, autoBtn, numBtn, motionBtn, soundBtn, exitBtn);
  top.append(ident, mini, ctrl, crisisBanner);

  const body = el('div', 'body');
  const story = el('main', 'story');
  const current = el('section', 'current');
  current.setAttribute('aria-live', 'polite');
  const ledgerHead = el('h2', 'ledger-head', UI.ledger);
  const ledger = el('ol', 'ledger');
  story.append(current, ledgerHead, ledger);
  const side = el('aside', 'side');
  body.append(story, side);

  const tabs = el('nav', 'tabs');
  const tabBtns = (['log', 'status'] as const).map((t) => {
    const b = el('button', 'tab', t === 'log' ? UI.tabLog : UI.tabStatus);
    b.onclick = () => {
      app.dataset.tab = t;
      syncControls();
    };
    tabs.append(b);
    return b;
  });
  app.append(top, body, tabs);
  root.append(app);

  let speedIdx = Math.max(0, SPEEDS.indexOf(settings.speed));
  let paused = false;
  let timer = 0;
  let autoTimer = 0;
  let done = !!s.ending;
  let lastCurrentStart = -1;
  let readUpTo = s.log.length; // 여기까지는 이미 읽었다고 본다 (대기 시간 계산용)
  let omenFrom = s.log.length; // 이어하기 때 지난 연출을 다시 띄우지 않는다
  const prevTiers = new Map<string, number>();

  // ── 저장·조작 상태
  function persist() {
    data.current = s.ending ? null : s;
    save(data);
  }

  function syncControls() {
    pauseBtn.textContent = paused ? UI.resume : UI.pause;
    pauseBtn.setAttribute('aria-pressed', String(paused));
    speedBtns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === speedIdx)));
    autoBtn.setAttribute('aria-pressed', String(settings.autoDecide));
    numBtn.setAttribute('aria-pressed', String(settings.showNumbers));
    motionBtn.setAttribute('aria-pressed', String(settings.motion));
    tabBtns.forEach((b, i) => b.setAttribute('aria-pressed', String((i === 0 ? 'log' : 'status') === app.dataset.tab)));
    applyMotion(settings.motion);
  }

  // ── 그리기
  function followLine(e: LogEntry, into: HTMLElement) {
    if (e.kind === 'choice') into.append(el('p', 'f-choice', e.text));
    else if (e.kind === 'voice') {
      const v = el('p', 'f-voice');
      v.append(el('span', 'who', voiceName), document.createTextNode(e.text));
      into.append(v);
    } else if (e.kind === 'change') into.append(el('p', 'f-change', e.text));
    else if (e.kind === 'title') into.append(el('p', 'f-title', e.text));
    else for (const para of e.text.split('\n\n')) into.append(el('p', 'f-text', para));
  }

  function renderCurrent(g: Group | undefined) {
    current.innerHTML = '';
    if (!g) return;
    const [head, ...rest] = g.items;
    const fresh = g.start !== lastCurrentStart;
    lastCurrentStart = g.start;
    current.classList.toggle('enter', fresh);
    current.classList.toggle('is-ending', head.kind === 'ending');

    const meta = el('div', 'cur-meta');
    meta.append(el('span', 'num', UI.age(head.age)), el('span', '', head.kind === 'ending' ? UI.finalStage : STAGES[Math.min(s.stageIndex, STAGES.length - 1)].name));
    current.append(meta);
    const text = el('div', 'cur-text');
    for (const para of head.text.split('\n\n')) text.append(el('p', '', para));
    current.append(text);
    if (rest.length) {
      const follow = el('div', 'cur-follow');
      rest.forEach((e) => followLine(e, follow));
      current.append(follow);
    }
    if (s.awaiting) current.append(choiceList());
    if (done) {
      const rec = recordLife(data, s);
      save(data);
      const actions: [string, () => void, boolean?][] = [[UI.codex, () => exit('codex')], [UI.again, () => exit(), true]];
      if (s.ending === 'inheritance') actions.splice(1, 0, [UI.heirContinue, () => exit('heir'), true]);
      current.append(cardPanel(rec, actions));
    }
  }

  function renderLedger(groups: Group[]) {
    ledger.innerHTML = '';
    // 나이는 바로 앞(시간순) 기록과 달라졌을 때만 적는다
    const showAge = new Set<Group>();
    let lastAge = -1;
    for (const g of groups) {
      if (g.kind === 'stage') continue;
      if (g.items[0].age !== lastAge) showAge.add(g);
      lastAge = g.items[0].age;
    }
    for (const g of groups.slice().reverse()) {
      const [head, ...rest] = g.items;
      if (g.kind === 'stage') {
        const st = STAGES.find((x) => x.name === head.text);
        const li = el('li', 'l-stage');
        li.append(el('span', '', head.text), el('span', 'num', st ? `${st.ageMin}–${st.ageMax}` : ''));
        ledger.append(li);
        continue;
      }
      const li = el('li', g.kind === 'filler' ? 'l-row l-filler' : 'l-row');
      li.append(el('span', 'l-age num', showAge.has(g) ? String(head.age) : ''));
      const content = el('div', 'l-body');
      followLine(head, content);
      rest.forEach((e) => followLine(e, content));
      li.append(content);
      ledger.append(li);
    }
    ledgerHead.hidden = !ledger.children.length;
  }

  function renderIdent() {
    ident.innerHTML = '';
    ident.append(
      el('span', 'reg num', registryNo(s.seed)),
      el('span', s.flags.includes('name_erased') ? 'name erased' : 'name', s.name),
      el('span', 'sub', `${UI.age(s.age)} · ${STAGES[Math.min(s.stageIndex, STAGES.length - 1)].name} · ${RANKS[s.rank]?.name ?? ''}`),
    );
  }

  function bar(value: number, cls = 'bar') {
    const b = el('span', cls);
    const f = el('span', 'fill');
    f.style.width = `${value}%`;
    b.append(f);
    return b;
  }

  function renderMini() {
    mini.innerHTML = '';
    for (const t of TRAITS) {
      const d = TRAIT_DEFS[t];
      const tier = tierOf(s.traits[t]);
      const li = el('li', `t${tier}`);
      li.title = `${d.name} · ${TIER_LABELS[tier]}`;
      const head = el('span', 'mh');
      head.append(el('span', 'k', d.name), el('span', 'lv', TIER_LABELS[tier]));
      li.append(head, bar(s.traits[t], 'bar mini-bar'));
      mini.append(li);
    }
  }

  function card(title: string) {
    const c = el('section', 'card');
    c.append(el('h3', '', title));
    return c;
  }

  function kv(k: string, v: string) {
    const row = el('div', 'kv');
    row.append(el('span', 'k', k), el('span', 'v', v));
    return row;
  }

  function renderSide() {
    side.innerHTML = '';
    const c = CONTRACTORS[s.contractor.kind];

    const contract = card(UI.cardContract);
    contract.append(
      kv(UI.rank, RANKS[s.rank]?.name ?? ''),
      kv(UI.district, DISTRICTS[s.district]),
      kv(UI.contractor, c.name),
      kv(UI.grade, s.flags.includes('appraised') ? GRADE_NAMES[s.contractor.grade - 1] : UI.unappraised),
      kv(UI.bond, BOND_NAMES[bondOf(s)]),
    );
    const fam = familyOf(s.family);
    if (fam) contract.append(kv(UI.family, fam.name));
    const oaths = kv(UI.lastWordFull, '');
    oaths.classList.add('oaths');
    const marks = oaths.querySelector('.v')!;
    for (let i = 0; i < BALANCE.lastWords; i++) marks.append(el('span', i < s.lastWords ? 'oath-mark live' : 'oath-mark spent'));
    contract.append(oaths);
    if (s.treasure) contract.append(kv(UI.treasureLabel, TREASURES[s.treasure] + (s.flags.includes('treasure_lost') ? ` (${UI.taken})` : '')));
    contract.append(el('p', 'note', c.nature + '.'));

    const titles = card(UI.titles);
    const stamps = el('div', 'stamps');
    if (s.titles.length) for (const id of s.titles) stamps.append(el('span', 'stamp', TITLE_BY_ID.get(id)!.name));
    else stamps.append(el('span', 'none', UI.noTitle));
    titles.append(stamps);

    const traits = card(UI.cardTraits);
    const list = el('ul', 'traits');
    for (const t of TRAITS) {
      const d = TRAIT_DEFS[t];
      const tier = tierOf(s.traits[t]);
      const changed = prevTiers.has(t) && prevTiers.get(t) !== tier;
      prevTiers.set(t, tier);
      const li = el('li', `t${tier}${changed ? ' pulse' : ''}`);
      const head = el('div', 'row');
      head.append(el('span', 'k', d.name), el('span', 'v', TIER_LABELS[tier]));
      if (settings.showNumbers) head.append(el('span', 'n num', String(Math.round(s.traits[t]))));
      li.append(head, bar(s.traits[t]));
      list.append(li);
    }
    traits.append(list);

    const toll = card(UI.toll);
    const tollHead = el('div', 'row');
    tollHead.append(el('span', 'k', UI.paid), el('span', 'n num', `${Math.round(s.toll)} / 100`));
    toll.append(tollHead, bar(s.toll, 'bar toll'));
    if (s.losses.length) {
      const ul = el('ul', 'losses');
      for (const l of s.losses) ul.append(el('li', '', l));
      toll.append(ul);
    }

    side.append(contract, titles, traits, toll, el('p', 'keys', UI.hintKeys));
  }

  function render() {
    const seal = s.flags.includes('crisis') && !s.flags.includes('crisis_over');
    const doom = s.flags.includes('calamity_awake');
    app.classList.toggle('crisis', !s.ending && (seal || doom));
    crisisBanner.textContent = doom && !seal ? UI.calamityBanner : UI.crisisBanner;
    setMood(!s.ending && (seal || doom) ? 'crisis' : 'calm');
    const groups = group(s.log);
    let curIdx = -1;
    for (let i = groups.length - 1; i >= 0; i--) if (groups[i].kind === 'episode') { curIdx = i; break; }
    renderCurrent(groups[curIdx]);
    renderLedger(groups.filter((_, i) => i !== curIdx));
    renderIdent();
    renderMini();
    renderSide();
  }

  // ── 진행
  function schedule() {
    clearTimeout(timer);
    if (paused || done) return;
    // 마지막 한 줄이 아니라, 지난번 이후 새로 나온 글 전체를 읽을 시간을 준다
    // (선택 직후 결과 문단 + 대사 + 변화가 한꺼번에 나오므로)
    const chars = s.log.slice(readUpTo).reduce((a, e) => a + e.text.length, 0);
    readUpTo = s.log.length;
    const delay = (BASE_DELAY + chars * PER_CHAR) / SPEEDS[speedIdx];
    timer = window.setTimeout(advance, delay);
  }

  function scheduleAutoDecide() {
    clearTimeout(autoTimer);
    if (!settings.autoDecide || paused || !s.awaiting) return;
    autoTimer = window.setTimeout(() => {
      const opts = visibleChoices(s);
      const plain = opts.filter((c) => !c.lastWord); // 마지막 한마디는 자동으로 쓰지 않는다
      const pool = plain.length ? plain : opts;
      after(choose(s, pool[Math.floor(Math.random() * pool.length)].index));
    }, AUTO_DECIDE_DELAY / SPEEDS[speedIdx]);
  }

  function endingSpectacle(): SpectacleOpts {
    const e = ENDINGS[s.ending!];
    const DOOM: (typeof s.ending)[] = ['devoured', 'rampage', 'conquest'];
    const tone = DOOM.includes(s.ending) ? 'doom' : s.ending === 'ruin' ? 'dread' : e.rarity === 'legendary' ? 'glory' : 'mystery';
    return { art: e.art, tone, label: UI.endingLabel, title: e.name, sub: e.epitaph, badge: RARITY_NAMES[e.rarity] };
  }

  /** 전면 연출을 차례로 띄운다. 그동안 진행은 멈춘다. */
  function play(queue: SpectacleOpts[], then: () => void) {
    const next = queue.shift();
    if (!next) return then();
    showSpectacle(next, () => play(queue, then));
  }

  function after(r: StepResult) {
    clearTimeout(autoTimer);
    if (r === 'ending') {
      done = true;
      clearTimeout(timer);
    }
    persist();
    render();
    const queue = s.log.slice(omenFrom).filter((e) => e.kind === 'omen').map((e) => omenToSpectacle(e.text));
    omenFrom = s.log.length;
    if (r === 'ending') queue.push(endingSpectacle());
    play(queue, () => {
      if (r === 'choice') {
        readUpTo = s.log.length; // 고르는 동안 읽었다
        scheduleAutoDecide();
      } else if (r === 'continue') schedule();
    });
  }

  function advance() {
    after(step(s));
  }

  function choiceList() {
    const box = el('div', 'opts');
    visibleChoices(s).forEach((c, i) => {
      const b = el('button', c.lastWord ? 'opt last-word' : 'opt');
      b.append(el('span', 'key num', String(i + 1)), el('span', 'txt', c.text));
      const fx = el('span', 'hint');
      if (c.lastWord) fx.append(el('span', 'lw', UI.lastWord));
      const arrows = Object.entries(c.traits ?? {})
        .filter(([, v]) => v)
        .sort(([, a], [, b]) => Math.abs(b!) - Math.abs(a!));
      for (const [t, v] of arrows) {
        const up = v! > 0;
        const mark = Math.abs(v!) >= 8 ? (up ? '↑↑' : '↓↓') : up ? '↑' : '↓';
        fx.append(el('span', up ? 'fx up' : 'fx down', `${TRAIT_DEFS[t as keyof typeof TRAIT_DEFS].name}${mark}`));
      }
      if (!arrows.length && !c.lastWord && c.hint) fx.append(document.createTextNode(c.hint));
      if (fx.childNodes.length) b.append(fx);
      b.onclick = () => {
        sfx('choice');
        if (!c.lastWord) return after(choose(s, c.index));
        // 혈서: 결과를 먼저 정하고 저장한 뒤, 전면 연출을 보여 주고 나서 화면을 갱신한다
        clearTimeout(timer);
        clearTimeout(autoTimer);
        const remainingBefore = s.lastWords;
        const twistsBefore = s.twists;
        const logFrom = s.log.length;
        const r = choose(s, c.index);
        persist();
        const reaction = s.log.slice(logFrom).find((e) => e.kind === 'voice')?.text ?? '';
        showOath({ s, command: c.text, remainingBefore, twisted: s.twists > twistsBefore, reaction }, () => after(r));
      };
      box.append(b);
    });
    return box;
  }

  function togglePause() {
    paused = !paused;
    syncControls();
    if (paused) {
      clearTimeout(timer);
      clearTimeout(autoTimer);
    } else if (s.awaiting) scheduleAutoDecide();
    else schedule();
  }

  function setSpeed(idx: number) {
    speedIdx = Math.max(0, Math.min(SPEEDS.length - 1, idx));
    settings.speed = SPEEDS[speedIdx];
    persist();
    syncControls();
    if (paused) return;
    if (s.awaiting) scheduleAutoDecide();
    else schedule();
  }

  function onKey(e: KeyboardEvent) {
    if (e.target instanceof HTMLInputElement) return;
    const n = Number(e.key);
    if (n >= 1 && n <= 9 && s.awaiting) {
      (current.querySelectorAll<HTMLButtonElement>('.opt')[n - 1])?.click();
    } else if (e.key === ' ') {
      e.preventDefault();
      if (!done) togglePause();
    } else if (e.key === '+' || e.key === '=') setSpeed(speedIdx + 1);
    else if (e.key === '-') setSpeed(speedIdx - 1);
  }

  function exit(to?: 'codex' | 'heir') {
    clearTimeout(timer);
    clearTimeout(autoTimer);
    document.removeEventListener('keydown', onKey);
    onExit(to);
  }

  pauseBtn.onclick = togglePause;
  autoBtn.onclick = () => {
    settings.autoDecide = !settings.autoDecide;
    persist();
    syncControls();
    scheduleAutoDecide();
  };
  numBtn.onclick = () => {
    settings.showNumbers = !settings.showNumbers;
    persist();
    syncControls();
    renderSide();
  };
  motionBtn.onclick = () => {
    settings.motion = !settings.motion;
    persist();
    syncControls();
  };
  exitBtn.onclick = () => exit(); // 진행 상황은 이미 저장돼 있다
  document.addEventListener('keydown', onKey);

  syncControls();
  persist();
  render();
  if (s.awaiting) scheduleAutoDecide();
  else if (!done) schedule();
}
