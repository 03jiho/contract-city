// 게임 화면.
//   상단 바: 등록번호·이름 / 성향 미니 막대 / 조작(일시정지, 배속, 자동 결정, 수치, 연출, 나가기)
//   본문: 지금 일어난 일(현재 카드, 선택지 포함) + 지난 기록(최신순 장부)
//   옆: 계약·칭호·성향·대가 카드. 모바일에서는 하단 탭으로 기록/상태를 오간다.
// 매 걸음 뒤 자동 저장. 렌더는 state.log에서 매번 다시 그린다(항목 100여 개라 충분히 가볍다).
import { BALANCE, STAGES } from '../content/balance';
import { CONTRACTORS, GRADE_NAMES } from '../content/contractors';
import { familyOf } from '../content/families';
import { BOND_NAMES, DISTRICTS, TREASURES, UI } from '../content/strings';
import { ENDINGS, FINAL_EVENT, RARITY_NAMES } from '../content/endings';
import { matches } from '../engine/conditions';
import { TIER_LABELS, TRAIT_DEFS } from '../content/traits';
import { bondOf } from '../engine/affinity';
import { ANCIENT_NAME, choose, isAncient, isRisette, isRoyal, rankName, step, visibleChoices, lifespanOf } from '../engine/life';
import { TITLE_BY_ID } from '../engine/titles';
import { TRAITS, tierOf } from '../engine/traits';
import type { ContractorKind, LifeState, LogEntry, StepResult } from '../engine/types';
import { cardPanel, registryNo } from './endingCard';
import { showOath } from './oath';
import { setMood, play as sfx, soundControl } from './sound';
import { omenToSpectacle, showSpectacle, type SpectacleOpts } from './spectacle';
import { showAppraisal } from './appraisal';
import { recordLife, save, unlockLive, type SaveData } from './storage';
import { ACHIEVEMENT_BY_ID, ACHIEVEMENTS } from '../content/achievements';

const SPEEDS = [1, 2, 4, 8];
const YEAR_MS = 4000; // 1배속에서 한 해가 흐르는 시간 (사건이 없는 해도 이만큼 흐른다)
const yearMs = (age: number) => (age < 4 ? YEAR_MS / 2 : YEAR_MS); // 기억도 없는 아기 시절은 빨리 지나간다
const READ_STEPS = [0.6, 1, 1.5]; // 읽기 속도: 글자당 시간에 곱한다 (빠르게 / 보통 / 느리게)
// 1배속 ≈ 한 판 15분. 대기 시간 = 기본 + (새로 나온 글자 수 × 글자당 시간)
const BASE_DELAY = 2200; // ms
const baseDelay = (age: number) => (age < 4 ? BASE_DELAY / 2 : BASE_DELAY); // 아기 시절: 줄 사이 쉼만 반으로 (글 읽는 시간은 그대로)
const PER_CHAR = 105; // ms ≈ 초당 9~10자
const AUTO_DECIDE_DELAY = 6000; // ms, 자동 결정까지 기다리는 시간 (배속으로 나눔)
const AUTO_SPECTACLE_MS = 2800; // ms, 자동 결정 중 전면 연출을 보여 주는 시간 (배속과 무관: 너무 빨리 지나가면 못 본다)

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

/** 글자 크기: html 글자 크기를 바꾸면 rem으로 잰 글자와 여백이 함께 커진다 */
const FONT_STEPS = [0.9, 1, 1.15, 1.3];
export function applyFontScale(n: number) {
  document.documentElement.style.setProperty('--fs', String(n || 1));
}
/** 누를 때마다 작게 → 보통 → 크게 → 아주 크게 */
export function fontButton(settings: { fontScale: number }, onChange: () => void) {
  const b = el('button', 'btn font-btn');
  const label = () => (b.textContent = UI.fontLabel(UI.fontSizes[Math.max(0, FONT_STEPS.indexOf(settings.fontScale))] ?? UI.fontSizes[1]));
  b.setAttribute('aria-label', UI.fontAria);
  b.onclick = () => {
    const i = FONT_STEPS.indexOf(settings.fontScale);
    settings.fontScale = FONT_STEPS[(i + 1) % FONT_STEPS.length];
    applyFontScale(settings.fontScale);
    label();
    onChange();
  };
  label();
  return b;
}

/** 읽기 속도: 글 사이 대기만 바꾼다 (한 해의 길이는 그대로). 누를 때마다 보통 → 느리게 → 빠르게 */
export function readButton(settings: { readSpeed?: number }, onChange: () => void) {
  const b = el('button', 'btn btn-read');
  b.setAttribute('aria-label', UI.readAria);
  b.title = UI.readAria;
  const idx = () => Math.max(0, READ_STEPS.indexOf(settings.readSpeed ?? 1));
  const label = () => (b.textContent = UI.readLabel(UI.readSpeeds[idx()]));
  b.onclick = () => {
    settings.readSpeed = READ_STEPS[(idx() + 1) % READ_STEPS.length];
    label();
    onChange();
  };
  label();
  return b;
}

/** 움직임 줄이기: 기기의 '동작 줄이기' 설정을 따른다 (게임 안 버튼은 없앴다) */
export function applyMotion() {
  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  const sync = () => document.documentElement.classList.toggle('no-motion', mq.matches);
  sync();
  mq.addEventListener('change', sync);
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

export function startGame(root: HTMLElement, s: LifeState, data: SaveData, onExit: (to?: 'codex' | 'heir' | 'replay') => void) {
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
  const pauseBtn = el('button', 'btn btn-pause');
  const seg = el('div', 'seg');
  seg.setAttribute('role', 'group');
  seg.setAttribute('aria-label', UI.speed);
  const speedBtns = SPEEDS.map((v, i) => {
    const b = el('button', 'btn', `${v}×`);
    b.onclick = () => setSpeed(i);
    seg.append(b);
    return b;
  });
  const skipBtn = el('button', 'btn btn-skip', UI.skipToChoice);
  skipBtn.title = UI.skipHint;
  const autoBtn = el('button', 'btn btn-auto', UI.autoDecide);
  const soundBtn = soundControl(settings, () => save(data));
  const fontBtn = fontButton(settings, () => save(data));
  const readBtn = readButton(settings, () => save(data));
  const perChar = () => PER_CHAR * (settings.readSpeed ?? 1);
  const exitBtn = el('button', 'btn', UI.exit);
  ctrl.append(pauseBtn, seg, skipBtn, autoBtn, readBtn, fontBtn, soundBtn, exitBtn);
  // 올해 막대: 한 해가 지나는 동안 차오른다
  const lifeBar = el('div', 'lifebar');
  lifeBar.setAttribute('role', 'img');
  top.append(ident, mini, ctrl, lifeBar, crisisBanner);

  const body = el('div', 'body');
  const story = el('main', 'story');
  const current = el('section', 'current');
  current.setAttribute('aria-live', 'polite');
  const ledgerHead = el('h2', 'ledger-head', UI.ledgerTitle);
  const ledger = el('ol', 'ledger');
  story.append(current, ledgerHead, ledger);
  // 선택지 창: 화면 위에 뜨고, "잠시 접기"로 내려 두면 아래 기록을 읽을 수 있다
  const dialog = el('div', 'choice-dialog');
  dialog.setAttribute('role', 'dialog');
  dialog.hidden = true;
  const side = el('aside', 'side');
  body.append(story, side);

  const tabs = el('nav', 'tabs');
  const tabBtns = (['log', 'status'] as const).map((t) => {
    const b = el('button', 'tab', t === 'log' ? UI.tabLog : UI.tabStatus);
    b.onclick = () => {
      app.dataset.tab = t;
      syncControls();
      // 고르는 도중 상태를 보러 가면 선택지 창을 접어 둔다 (돌아와서 펼치면 된다)
      if (t === 'status' && s.awaiting && !folded) {
        folded = true;
        renderDialog(currentGroup());
      }
    };
    tabs.append(b);
    return b;
  });
  app.append(top, body, tabs, dialog);
  root.append(app);

  let speedIdx = Math.max(0, SPEEDS.indexOf(settings.speed));
  let paused = false;
  let timer = 0;
  let autoTimer = 0;
  let done = !!s.ending;
  let lastCurrentStart = -1;
  let readUpTo = s.log.length; // 여기까지는 이미 읽었다고 본다 (대기 시간 계산용)
  let omenFrom = s.log.length; // 이어하기 때 지난 연출을 다시 띄우지 않는다
  let ledgerAll = false; // "이전 기록 더 보기"를 눌렀는가
  let dialogFor = ''; // 지금 선택지 창이 보여 주는 사건 (같은 사건이면 접힘 상태를 유지)
  let folded = false;
  let busy = false; // 전면 연출(징조·감정식·혈서)이 떠 있는 동안: 뒤에 깔린 선택지를 키보드로 고르지 못하게

  // ── 저장·조작 상태
  function persist() {
    data.current = s.ending ? null : s;
    if (!s.ending) achToast(unlockLive(data, s)); // 결말에서는 recordLife가 판정해 엔딩 카드에 보여 준다
    save(data);
  }
  /** 생 도중에 얻은 업적: 화면 위에 잠깐 띄운다 */
  const toasts = el('div', 'ach-toasts');
  toasts.setAttribute('aria-live', 'polite');
  app.append(toasts);
  function achToast(ids: string[]) {
    for (const id of ids) {
      const a = ACHIEVEMENT_BY_ID.get(id);
      if (!a) continue;
      const t = el('div', 'ach-toast');
      t.append(el('span', 'ach-toast-k', UI.achGot), el('span', 'ach-toast-n', a.name));
      toasts.append(t);
      setTimeout(() => t.remove(), 4500);
    }
  }

  function syncControls() {
    pauseBtn.textContent = paused ? UI.resume : UI.pause;
    pauseBtn.setAttribute('aria-pressed', String(paused));
    speedBtns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === speedIdx)));
    autoBtn.setAttribute('aria-pressed', String(settings.autoDecide));
    ctrl.classList.toggle('ended', done); // 생이 끝나면 진행 조작은 거둔다
    syncYear();
    tabBtns.forEach((b, i) => b.setAttribute('aria-pressed', String((i === 0 ? 'log' : 'status') === app.dataset.tab)));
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

  // ── 처음 보는 것: 혈서·정산·기질·계층 같은 장치가 처음 나오는 순간에만 한 줄로 알려 준다 (처음 세 생 동안)
  // 첫 생에는 기질 막대도 숨겨 두었다가, 기질이 처음 바뀔 때 안내와 함께 나타난다
  const firstLife = data.history.length === 0;
  const tipOn = data.history.length < 3;
  // 첫 생: 조작 줄을 가볍게 (자동 결정·글자 크기는 둘째 생부터. 글자 크기는 표지에서도 바꿀 수 있다)
  if (firstLife) for (const b of [autoBtn, readBtn, fontBtn]) b.style.display = 'none';
  const tipsSeen = new Set(settings.tips ?? []);
  let tip = '';
  let tipStart = -1;
  let tipScan = s.log.length;
  function pickTip(curStart: number) {
    if (!tipOn) return;
    const fresh = s.log.slice(tipScan);
    tipScan = s.log.length;
    const keys: string[] = [];
    if (s.awaiting && !done) {
      const vc = visibleChoices(s);
      if (s.awaiting === FINAL_EVENT.id) keys.push('final');
      if (vc.some((c) => c.lastWord)) keys.push('lastWord');
      if (vc.some((c) => c.risky)) keys.push('risky');
      // 선택지 아래 "의심↑"·"친밀↑"가 처음 보일 때 바로 알려 준다 (기질이 실제로 바뀔 때까지 기다리면 늦다)
      if (vc.some((c) => c.traits && Object.keys(c.traits).length)) keys.push('trait');
      if (vc.some((c) => c.affinity || c.dominance)) keys.push('bond');
    }
    for (const e of fresh) {
      if (e.kind !== 'change') continue;
      if (e.text.startsWith(`${UI.rank} ·`)) keys.push('rank');
      else if (e.text.startsWith(`${UI.bond} ·`)) keys.push('bond');
      else if (e.text.startsWith(`${UI.lost} ·`)) keys.push('lost');
      else if (e.text === UI.abandonedChange) keys.push('abandoned');
      else if (TRAITS.some((k) => e.text.startsWith(`${TRAIT_DEFS[k].name} ·`))) keys.push('trait');
    }
    if (s.seen[s.seen.length - 1]?.startsWith('h_')) keys.push('house');
    const k = keys.find((x) => !tipsSeen.has(x) && UI.tips[x]);
    if (!k) return;
    tipsSeen.add(k);
    settings.tips = [...tipsSeen];
    save(data);
    tip = UI.tips[k];
    tipStart = curStart;
  }
  function tipLine() {
    const p = el('p', 'tip');
    p.append(el('span', 'tip-label', UI.tipLabel), document.createTextNode(tip));
    return p;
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
    // 생애 단계 이름은 지난 기록의 묶음 제목에만 둔다: 지금 카드에는 나이만 (결말 카드는 결말 표시)
    meta.append(el('span', 'num', UI.age(head.age)));
    if (head.kind === 'ending') meta.append(el('span', '', isAncient(s) ? UI.ancientFinal : isRoyal(s) ? UI.royalFinal : isRisette(s) ? UI.risetteFinal : UI.finalStage));
    current.append(meta);
    const text = el('div', 'cur-text');
    for (const para of head.text.split('\n\n')) text.append(el('p', '', para));
    current.append(text);
    if (rest.length) {
      const follow = el('div', 'cur-follow');
      rest.forEach((e) => followLine(e, follow));
      current.append(follow);
    }
    if (tip && g.start === tipStart) current.append(tipLine());
    if (done) {
      const rec = recordLife(data, s);
      save(data);
      const actions: [string, () => void, boolean?][] = [[UI.codex, () => exit('codex')], [UI.replayFate, () => exit('replay')], [UI.again, () => exit(), true]];
      if (s.ending === 'inheritance') actions.splice(1, 0, [UI.heirContinue, () => exit('heir'), true]);
      const { endings, achievements, contractors } = data.codex;
      const progress = UI.progressLine([endings.length, Object.keys(ENDINGS).length], [achievements.length, ACHIEVEMENTS.length], [contractors.length, Object.keys(CONTRACTORS).length]);
      const panel = cardPanel(rec, actions, progress);
      // 버튼 줄은 결말 글 전체에 걸쳐 화면 아래에 붙도록 카드 묶음 밖(결말 칸 바로 아래)으로 뺀다
      current.append(panel, panel.querySelector('.card-actions')!);
    }
  }

  /**
   * 지난 기록: 최신이 위. 단계마다 묶고, 묶음의 머리글이 그 단계 기록들 "위"에 오게 한다.
   * 한 줄 = 나이 + 본문. 사건은 본문 아래에 ◆고른 선택 / 결과 / 계약체의 말 / 변화 꼬리표가 붙는다.
   */
  const LEDGER_LIMIT = 24;
  function renderLedger(groups: Group[]) {
    ledger.innerHTML = '';
    // 시간순으로 단계 묶음을 만든다
    const blocks: { title?: LogEntry; rows: Group[] }[] = [];
    for (const g of groups) {
      if (g.kind === 'stage') blocks.push({ title: g.items[0], rows: [] });
      else (blocks[blocks.length - 1] ?? (blocks[0] = { rows: [] })).rows.push(g);
    }
    const total = blocks.reduce((a, b) => a + b.rows.length, 0);
    let budget = ledgerAll ? Infinity : LEDGER_LIMIT;
    for (const b of blocks.slice().reverse()) {
      if (budget <= 0) break;
      if (b.title && b.rows.length) {
        // (지금 단계의 첫 사건은 위의 현재 카드에 있으므로, 비어 있는 단계 머리글은 그리지 않는다)
        const st = STAGES.find((x) => x.name === b.title!.text);
        const li = el('li', 'l-stage');
        li.append(el('span', '', b.title.text), el('span', 'num', st ? `${st.ageMin}–${st.ageMax}` : ''));
        ledger.append(li);
      }
      for (const g of b.rows.slice().reverse()) {
        if (budget-- <= 0) break;
        ledger.append(ledgerRow(g));
      }
    }
    if (!ledgerAll && total > LEDGER_LIMIT) {
      const li = el('li', 'l-more');
      const more = el('button', 'btn', UI.ledgerMore(total - LEDGER_LIMIT));
      more.onclick = () => {
        ledgerAll = true;
        render();
      };
      li.append(more);
      ledger.append(li);
    }
    ledgerHead.hidden = !ledger.children.length;
  }

  function ledgerRow(g: Group) {
    const [head, ...rest] = g.items;
    const li = el('li', g.kind === 'filler' ? 'l-row l-filler' : 'l-row');
    li.append(el('span', 'l-age num', UI.age(head.age)));
    const body = el('div', 'l-body');
    if (head.kind === 'choice') rest.unshift(head); // 사건 본문 없이 시작한 묶음 (드묾)
    else for (const para of head.text.split('\n\n')) body.append(el('p', 'l-text', para));
    const chips = el('div', 'l-chips');
    for (const e of rest) {
      if (e.kind === 'choice') body.append(el('p', 'l-pick', e.text));
      else if (e.kind === 'result') body.append(el('p', 'l-result', e.text));
      else if (e.kind === 'voice') {
        const v = el('p', 'l-voice');
        v.append(el('span', 'who', voiceName), document.createTextNode(e.text));
        body.append(v);
      } else if (e.kind === 'change') chips.append(el('span', 'chip', e.text));
      else if (e.kind === 'title') chips.append(el('span', 'chip title', e.text));
      else body.append(el('p', 'l-text', e.text));
    }
    if (chips.childNodes.length) body.append(chips);
    li.append(body);
    return li;
  }

  /** 정산의 날: 조건을 못 채운 결말을 흐리게 보여 준다. 본 적 없는 결말은 이름도 ???. */
  function lockedEndings() {
    const box = el('div', 'locked-endings');
    box.append(el('p', 'le-head', UI.lockedEndings));
    for (const c of FINAL_EVENT.choices ?? []) {
      const id = c.effects?.ending;
      if (!id || matches(s, c.when)) continue;
      const e = ENDINGS[id];
      const row = el('div', 'le-row');
      row.append(el('span', 'le-name', data.codex.endings.includes(id) ? e.name : '???'), el('span', 'le-hint', e.lockedHint ?? ''));
      box.append(row);
    }
    return box;
  }

  /** 선택지 창 (성배가 차는 밤처럼 화면 위에 뜬다). 접어 두면 아래 기록을 읽을 수 있다. */
  function renderDialog(g: Group | undefined) {
    if (!s.awaiting || done) {
      dialog.hidden = true;
      dialog.innerHTML = '';
      dialogFor = '';
      return;
    }
    const key = `${s.awaiting}@${s.log.length}`;
    const fresh = key !== dialogFor;
    if (fresh) folded = false;
    dialogFor = key;
    dialog.hidden = false;
    // 상단 바(와 모바일 하단 탭)는 가리지 않는다: 그 높이만큼 비워 두고, 그 위에 올라앉게 한다 (style.css)
    dialog.style.paddingTop = `${top.offsetHeight + 12}px`;
    dialog.style.paddingBottom = `${(tabs.offsetHeight || 0) + 12}px`;
    dialog.classList.toggle('folded', folded);
    dialog.innerHTML = '';
    const panel = el('div', 'cd-panel');
    const head = el('div', 'cd-head');
    head.append(el('span', 'num', UI.age(s.age)));
    const fold = el('button', 'btn cd-fold', folded ? UI.unfoldChoice : UI.foldChoice);
    fold.onclick = () => {
      folded = !folded;
      renderDialog(g);
    };
    head.append(fold);
    panel.append(head);
    if (!folded) {
      const ev = g?.items[0];
      if (ev?.kind === 'event') {
        const text = el('div', 'cd-text');
        for (const para of ev.text.split('\n\n')) text.append(el('p', '', para));
        panel.append(text);
      }
      if (tip && g?.start === tipStart) panel.append(tipLine());
      panel.append(choiceList());
      if (s.awaiting === FINAL_EVENT.id && !firstLife) panel.append(lockedEndings()); // 첫 생의 마지막 장면은 고를 것만 보여 준다
      if (settings.autoDecide && !visibleChoices(s).some((c) => !c.lastWord && !c.final)) panel.append(el('p', 'cd-note', UI.autoHold));
      panel.append(el('p', 'cd-keys', UI.keyHelp));
    }
    dialog.append(panel);
    if (fresh && !folded) (panel.querySelector('.opt') as HTMLElement | null)?.focus({ preventScroll: true });
  }

  // 한 해는 늘 같은 길이로 흐른다(YEAR_MS, 배속 반영). 막대는 '올해': 비어서 차오르고, 해가 바뀌면 다시 처음부터.
  // 이야기가 몇 해를 건너뛰면(사건 없는 해), 다음 글은 그 해들이 막대 위에서 하나씩 다 지나간 뒤에야 나온다.
  // 선택을 기다리거나 멈추거나 전면 연출이 떠 있는 동안에는 시간도 멈춘다
  let shownAge = s.age;
  let ageTimer = 0; // '다음 선택까지'로 건너뛸 때만 쓰는 빠른 넘김
  let yearAnim: Animation | null = null;
  let pending: StepResult | null = null; // 해가 다 지나기를 기다리는 다음 글
  let fullYear = true; // 빠른 넘김이 아닌, 제 길이로 흐르는 해
  let rateScale = 1; // 올해 읽을 글이 한 해보다 길면 막대를 그만큼 천천히 채운다 (꽉 찬 채로 멈춰 있지 않게)
  const ageSpan = el('span', 'age-tick num');
  const yearFill = el('span', 'yb-fill');
  lifeBar.append(yearFill);
  let yearLen = YEAR_MS; // 지금 흐르는 해의 제 길이
  /** ms를 주면 빠른 넘김, 안 주면 그 나이의 제 길이로 */
  function startYear(ms?: number) {
    fullYear = ms === undefined;
    if (fullYear) ms = yearLen = yearMs(shownAge);
    yearAnim?.cancel();
    yearAnim = yearFill.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: ms, easing: 'linear', fill: 'forwards' });
    rateScale = 1;
    yearAnim.onfinish = yearDone;
    syncYear();
  }
  function syncYear() {
    if (!yearAnim) return;
    if (fullYear) yearAnim.playbackRate = SPEEDS[speedIdx] * rateScale;
    if (yearAnim.playState === 'finished') return;
    if (paused || done || busy || (s.awaiting && pending === null)) yearAnim.pause();
    else yearAnim.play();
  }
  function showAge(age: number, bump: boolean) {
    ageSpan.textContent = UI.age(age);
    lifeBar.setAttribute('aria-label', UI.age(age));
    if (!bump) return;
    ageSpan.classList.remove('bump');
    void ageSpan.offsetWidth;
    ageSpan.classList.add('bump');
  }
  /** 한 해가 다 찼다: 기다리는 글이 있으면 다음 해로 넘어가고, 그 해에 닿으면 글을 내놓는다 */
  function yearDone() {
    if (pending === null || shownAge >= s.age) {
      // 막대가 다 찼는데 다음 글이 아직 대기 중이다(어림이 빗나감): 꽉 찬 채로 기다리지 않고 바로 넘긴다
      if (pending === null && timer && !paused && !done && !busy && !s.awaiting) { clearTimeout(timer); timer = 0; advance(); }
      return;
    }
    showAge(++shownAge, true);
    startYear();
    if (shownAge >= s.age) {
      const r = pending;
      pending = null;
      after(r);
    }
  }
  /** 사건 없는 해를 건너뛰지 않는다: 나이가 올랐으면 그만큼의 해를 다 보낸 뒤에 after() */
  function afterYears(r: StepResult) {
    if (s.age <= shownAge || !yearAnim) return after(r);
    clearTimeout(timer);
    pending = r;
    if (yearAnim.playState === 'finished') yearDone();
    else syncYear();
  }
  /** 올해 남은 글을 미리 읽어 본다(복사본으로, 실제 상태는 건드리지 않는다): 다 읽는 데 걸릴 시간에 맞춰 막대가 꽉 차게 */
  function planYear(firstDelay: number) {
    if (!yearAnim || !fullYear || pending !== null || yearAnim.playState === 'finished') return;
    const need = firstDelay * SPEEDS[speedIdx] + restOfYear(structuredClone(s), 'continue'); // 1배속 기준 ms
    const left = (1 - (Number(yearAnim.effect?.getComputedTiming().progress) || 0)) * yearLen;
    rateScale = need > left ? left / need : 1;
    syncYear();
  }
  /** 복사본 c에서 올해 남은 글을 다 읽는 데 드는 막대 시간(1배속 ms). 선택지를 만나면(고르는 동안 막대는 멈춘다)
   *  고를 수 있는 선택마다 결과와 그 뒤 올해 글까지 따져 가장 긴 쪽을 잡는다: 고른 뒤 막대가 꽉 찬 채로 글만 이어지지 않게 */
  function restOfYear(c: LifeState, r: StepResult, deep = false): number {
    let need = 0;
    for (let i = 0; i < 60; i++) {
      if (r === 'choice') {
        if (deep) return need;
        let worst = 0;
        for (const ch of visibleChoices(c)) {
          const d = structuredClone(c);
          const read = d.log.length;
          const rr = choose(d, ch.index);
          if (d.age !== s.age || rr === 'ending') continue;
          worst = Math.max(worst, baseDelay(s.age) + chars(d.log.slice(read)) + restOfYear(d, rr, true));
        }
        return need + worst;
      }
      const read = c.log.length;
      r = step(c);
      if (c.age !== s.age || r === 'ending') break;
      if (r !== 'choice') need += baseDelay(s.age) + chars(c.log.slice(read)); // 선택지 글은 막대가 멈춘 동안 읽는다
    }
    return need;
  }
  const chars = (es: LogEntry[]) => es.reduce((a, e) => a + e.text.length, 0) * perChar();
  function tickAge() {
    clearTimeout(ageTimer);
    ageTimer = 0;
    if (shownAge > s.age) shownAge = s.age;
    if (shownAge >= s.age) return showAge(shownAge, false);
    const gap = s.age - shownAge;
    showAge(++shownAge, true);
    const quick = gap > 12 ? 70 : 140;
    startYear(gap > 1 ? quick : undefined);
    if (gap > 1) ageTimer = window.setTimeout(tickAge, quick);
  }

  function renderIdent() {
    ident.innerHTML = '';
    ident.append(
      el('span', 'reg num', registryNo(s.seed)),
      el('span', s.flags.includes('name_erased') ? 'name erased' : 'name', s.name),
    );
    const sub = el('span', 'sub');
    sub.append(ageSpan, ` · ${rankName(s)}`);
    ident.append(sub);
    if (!yearAnim) startYear();
    if (!ageTimer && pending === null) tickAge(); // 세는 중이거나 해가 지나기를 기다리는 중이면 그대로 둔다
    syncYear();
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
      kv(UI.rank, rankName(s)),
      kv(UI.district, isAncient(s) ? UI.ancientCity : isRoyal(s) ? UI.royalPlace : DISTRICTS[s.district]),
      kv(UI.contractor, c.name),
      kv(UI.grade, s.flags.includes('appraised') ? GRADE_NAMES[s.contractor.grade - 1] : UI.unappraised),
    );
    const fam = familyOf(s.family);
    if (fam && !firstLife) contract.append(kv(UI.family, fam.name)); // 가문은 둘째 생부터 보인다 (출생 연출과 같게)
    const oaths = kv(UI.lastWordFull, '');
    oaths.classList.add('oaths');
    const marks = oaths.querySelector('.v')!;
    for (let i = 0; i < BALANCE.lastWords; i++) marks.append(el('span', i < s.lastWords ? 'oath-mark live' : 'oath-mark spent'));
    marks.append(el('span', 'oath-count', UI.oathsLeft(s.lastWords)));
    contract.append(oaths, kv(UI.lifespanLabel, UI.lifespanAt(lifespanOf(s))));
    if (s.treasure) contract.append(kv(UI.treasureLabel, TREASURES[s.treasure] + (s.flags.includes('treasure_lost') ? ` (${UI.taken})` : '')));
    contract.append(el('p', 'note', c.nature + '.'));
    if (c.about) contract.append(el('p', 'note about', c.about));

    // 그것과 당신: 관계 단계 + 그 계약체다운 한 줄 묘사 + 친밀(단계 경계 눈금) + 주도권(가운데가 0인 축)
    const rel = card(UI.relationCard);
    const bond = bondOf(s);
    const abandoned = s.flags.includes('abandoned');
    rel.classList.add('relation', `bond-${bond}`);
    const relHead = el('div', 'rel-head');
    const stage = el('span', 'rel-stage');
    stage.append(el('small', 'rel-k', UI.bondLabel), abandoned ? UI.abandonedShort : BOND_NAMES[bond]);
    relHead.append(stage, el('span', 'rel-kind', c.name));
    rel.append(relHead, el('p', 'rel-desc', abandoned ? UI.relAbandoned : c.relation[bond]));
    const meter = (label: string, track: HTMLElement, value: number) => {
      const row = el('div', 'rel-meter');
      row.append(el('span', 'k', label), track);
      return row;
    };
    const aTrack = el('span', 'rel-track');
    const aFill = el('span', 'fill');
    aFill.style.width = `${s.affinity}%`;
    aTrack.append(aFill);
    for (const t of BALANCE.bondThresholds) {
      const tick = el('span', 'tick');
      tick.style.left = `${t}%`;
      aTrack.append(tick);
    }
    const dTrack = el('span', 'rel-track axis');
    const dFill = el('span', s.dominance >= 0 ? 'fill you' : 'fill it');
    dFill.style.left = `${s.dominance >= 0 ? 50 : 50 + s.dominance / 2}%`;
    dFill.style.width = `${Math.abs(s.dominance) / 2}%`;
    dTrack.append(dFill, el('span', 'mid'));
    const sides = el('div', 'rel-sides');
    sides.append(el('span', '', UI.sideIt), el('span', 'lean', UI.domLean(s.dominance)), el('span', '', UI.sideYou));
    rel.append(meter(UI.affinity, aTrack, s.affinity), meter(UI.dominance, dTrack, s.dominance), sides);
    // 다음 관계 단계: 친밀 눈금이 무엇인지 처음 보는 사람도 알 수 있게
    const [t1, t2, t3] = BALANCE.bondThresholds;
    const next = s.affinity < t1 ? UI.bondNext(t1, BOND_NAMES.companion) : s.affinity < t2 ? UI.bondNext(t2, BOND_NAMES.accomplice) : s.affinity < t3 ? UI.bondNextTop(t3) : '';
    if (next && !abandoned) rel.append(el('p', 'rel-next', next));

    const titles = card(UI.titles);
    const stamps = el('div', 'stamps');
    if (s.titles.length) for (const id of s.titles) stamps.append(el('span', 'stamp', TITLE_BY_ID.get(id)!.name));
    else stamps.append(el('span', 'none', UI.noTitle));
    titles.append(stamps);

    // 치른 대가: 오른쪽 패널 맨 위. 50에서 가장 아끼는 것을 빼앗기고, 100이면 정산된다
    const toll = card(UI.toll);
    toll.classList.add('toll-card');
    const pct = Math.round(s.toll);
    const big = el('div', 'toll-big');
    big.append(el('span', 'num toll-n', String(pct)), el('span', 'toll-of', '/ 100'));
    const tollMeter = el('div', 'toll-meter');
    const fill = el('span', 'fill');
    fill.style.width = `${pct}%`;
    tollMeter.append(fill);
    for (const [at, label] of [[BALANCE.treasureTakenAt, UI.tollMarkTreasure], [100, UI.tollMarkEnd]] as const) {
      const m = el('span', 'toll-mark', label);
      m.style.left = `${at}%`;
      tollMeter.append(m);
    }
    toll.append(big, tollMeter, el('p', 'toll-note', UI.tollNote(pct)));
    if (s.losses.length) {
      toll.append(el('p', 'toll-sub', UI.lostTitle));
      const ul = el('ul', 'losses');
      for (const l of s.losses) ul.append(el('li', '', l));
      toll.append(ul);
    }

    side.append(toll, titles, rel, contract, el('p', 'keys', UI.hintKeys));
  }

  function lastEpisode(groups: Group[]) {
    for (let i = groups.length - 1; i >= 0; i--) if (groups[i].kind === 'episode') return i;
    return -1;
  }
  function currentGroup() {
    const groups = group(s.log);
    return groups[lastEpisode(groups)];
  }

  function render() {
    const seal = s.flags.includes('crisis') && !s.flags.includes('crisis_over');
    const doom = s.flags.includes('calamity_awake');
    app.classList.toggle('crisis', !s.ending && (seal || doom));
    app.dataset.d = isAncient(s) ? 'ancient' : isRoyal(s) ? 'royal' : isRisette(s) ? 'risette' : s.district; // 은은한 배경 그림 (style.css .game::before)
    // 백 년 전: 세 줄의 밤(서른셋)에는 배경이 지하실의 거울로 바뀐다
    app.classList.toggle('three-lines', isRisette(s) && s.age >= 33 && s.flags.includes('rs_founded'));
    if (isRisette(s) && s.age >= 31) new Image().src = '/bg-risette-night.webp';
    // 천 년 전: 하늘의 금이 나이와 함께 벌어지고, 서른 살부터는 멸망의 날이 화면을 붉게 물들인다
    if (isAncient(s)) app.style.setProperty('--rift', Math.min(1, 0.12 + s.age / 31).toFixed(2));
    else app.style.removeProperty('--rift');
    app.classList.toggle('doomsday', isAncient(s) && s.age >= 30);
    if (isAncient(s) && s.age >= 27) new Image().src = '/bg-ancient-doom.webp'; // 멸망의 날 그림을 미리 받아 둔다
    crisisBanner.textContent = doom && !seal ? UI.calamityBanner : UI.crisisBanner;
    setMood(!s.ending && (seal || doom) ? 'crisis' : 'calm');
    const groups = group(s.log);
    const curIdx = lastEpisode(groups);
    pickTip(groups[curIdx]?.start ?? -1);
    top.classList.toggle('no-traits', firstLife && !tipsSeen.has('trait'));
    renderCurrent(groups[curIdx]);
    renderLedger(groups.filter((_, i) => i !== curIdx));
    renderDialog(groups[curIdx]);
    renderIdent();
    renderMini();
    renderSide();
  }

  // ── 진행
  function schedule() {
    clearTimeout(timer);
    syncYear();
    if (paused || done || pending !== null) return; // 해가 지나기를 기다리는 중이면 그 해들이 끝날 때 after()가 이어 간다
    // 마지막 한 줄이 아니라, 지난번 이후 새로 나온 글 전체를 읽을 시간을 준다
    // (선택 직후 결과 문단 + 대사 + 변화가 한꺼번에 나오므로)
    const chars = s.log.slice(readUpTo).reduce((a, e) => a + e.text.length, 0);
    readUpTo = s.log.length;
    const delay = (baseDelay(s.age) + chars * perChar()) / SPEEDS[speedIdx];
    timer = window.setTimeout(advance, delay);
    planYear(delay);
  }

  function scheduleAutoDecide() {
    clearTimeout(autoTimer);
    if (!settings.autoDecide || paused || !s.awaiting) return;
    autoTimer = window.setTimeout(() => {
      // 혈서·결말·되돌릴 수 없는 선택은 자동으로 고르지 않는다. 남는 게 없으면 플레이어를 기다린다
      const pool = visibleChoices(s).filter((c) => !c.lastWord && !c.final);
      if (!pool.length) return;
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
    busy = !!next;
    syncYear();
    if (!next) return then();
    // 자동 결정 중에는 연출도 잠시 보여 준 뒤 스스로 넘어간다
    const autoMs = settings.autoDecide ? AUTO_SPECTACLE_MS : undefined;
    if (next.art === 'appraisal') return showAppraisal(Number(next.title), next.sub as ContractorKind, () => play(queue, then), autoMs);
    showSpectacle(next, () => play(queue, then), autoMs);
  }

  function after(r: StepResult) {
    clearTimeout(autoTimer);
    if (r === 'ending') {
      done = true;
      clearTimeout(timer);
      syncControls();
    }
    persist();
    render();
    const queue = s.log.slice(omenFrom).filter((e) => e.kind === 'omen').map((e) => omenToSpectacle(e.text));
    omenFrom = s.log.length;
    if (r === 'ending' && s.ending === 'ancient_first') {
      queue.push({ art: ENDINGS.ancient_first.art, tone: 'glory', label: UI.renameLabel, title: ANCIENT_NAME, sub: UI.renameSub(s.name), rename: [UI.ancientCity, ANCIENT_NAME, UI.renameStamp] });
    }
    if (r === 'ending') queue.push(endingSpectacle());
    // 연출(감정식 등)이 먼저: 그동안 선택지 창은 감춰 두었다가 연출이 끝나면 띄운다
    if (queue.length) dialog.hidden = true;
    play(queue, () => {
      if (r === 'choice') {
        if (dialog.hidden) renderDialog(currentGroup());
        readUpTo = s.log.length; // 고르는 동안 읽었다
        scheduleAutoDecide();
      } else if (r === 'continue') schedule();
    });
  }

  function advance() {
    afterYears(step(s));
  }

  /** 다음 선택까지: 선택지(또는 결말)가 나올 때까지 한 번에 넘긴다. 사이에 쌓인 징조 연출은 after()가 차례로 띄운다 */
  function skipToChoice() {
    if (busy || done) return;
    clearTimeout(timer);
    let r: StepResult;
    if (pending !== null) { // 해가 지나기를 기다리던 글부터 꺼낸다
      r = pending;
      pending = null;
      if (r !== 'continue') return after(r);
    } else if (s.awaiting) return;
    r = step(s);
    for (let i = 0; r === 'continue' && i < 500; i++) r = step(s);
    readUpTo = s.log.length;
    after(r);
  }

  function choiceList() {
    const vc = visibleChoices(s);
    // 선택지가 많으면 두 줄로 놓아 한 화면에 들어오게 (폰에서는 글이 짧을 때만: style.css)
    const box = el('div', vc.length > 4 ? (vc.every((c) => c.text.length <= 16) ? 'opts many short' : 'opts many') : 'opts');
    vc.forEach((c, i) => {
      const b = el('button', c.lastWord ? 'opt last-word' : 'opt');
      b.append(el('span', 'key num', String(i + 1)), el('span', 'txt', c.text));
      const fx = el('span', 'hint');
      if (c.lastWord) fx.append(el('span', 'lw', UI.lastWord));
      if (c.risky) fx.append(el('span', 'fx risk', UI.risky));
      const arrows = Object.entries(c.traits ?? {})
        .filter(([, v]) => v)
        .sort(([, a], [, b]) => Math.abs(b!) - Math.abs(a!));
      for (const [t, v] of arrows) {
        const up = v! > 0;
        const mark = Math.abs(v!) >= 8 ? (up ? '↑↑' : '↓↓') : up ? '↑' : '↓';
        fx.append(el('span', up ? 'fx up' : 'fx down', `${TRAIT_DEFS[t as keyof typeof TRAIT_DEFS].name}${mark}`));
      }
      // 관계를 직접 움직이는 선택: 친밀 / 주도권
      for (const [label, v] of [[UI.affinity, c.affinity], [UI.dominance, c.dominance]] as const) {
        if (v) fx.append(el('span', 'fx rel', `${label}${v > 0 ? '↑' : '↓'}`));
      }
      if (!arrows.length && !c.lastWord && !c.affinity && !c.dominance && c.hint) fx.append(document.createTextNode(c.hint));
      if (fx.childNodes.length) b.append(fx);
      b.onclick = () => {
        if (!s.awaiting || busy) return; // 이미 고른 뒤의 두 번째 클릭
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
        busy = true;
        dialog.hidden = true; // 이미 고른 선택지를 혈서 뒤에 남겨 두지 않는다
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
    if (e.target instanceof HTMLInputElement || busy) return;
    const n = Number(e.key);
    if (n >= 1 && n <= 9 && s.awaiting && !folded) {
      (dialog.querySelectorAll<HTMLButtonElement>('.opt')[n - 1])?.click();
    } else if (e.key === '0' && s.awaiting) {
      folded = !folded; // 0: 선택지 창 접기/펼치기
      render();
    } else if (e.key === ' ') {
      e.preventDefault();
      if (!done) togglePause();
    } else if (e.key === 's' || e.key === 'S') skipToChoice();
    else if (e.key === '+' || e.key === '=') setSpeed(speedIdx + 1);
    else if (e.key === '-') setSpeed(speedIdx - 1);
    else if (e.key === 'r' || e.key === 'R') readBtn.click(); // 읽기 속도
  }

  function exit(to?: 'codex' | 'heir' | 'replay') {
    clearTimeout(timer);
    clearTimeout(autoTimer);
    document.removeEventListener('keydown', onKey);
    document.removeEventListener('visibilitychange', onHidden);
    onExit(to);
  }
  // 다른 탭·앱으로 가면 멈춘다 (안 보는 사이 글이 넘어가거나 자동 결정이 고르지 않게). 돌아와도 멈춘 채로 둔다
  function onHidden() {
    if (document.hidden && !paused && !done) togglePause();
  }

  pauseBtn.onclick = togglePause;
  skipBtn.onclick = skipToChoice;
  autoBtn.onclick = () => {
    settings.autoDecide = !settings.autoDecide;
    persist();
    syncControls();
    scheduleAutoDecide();
  };
  exitBtn.onclick = () => exit(); // 진행 상황은 이미 저장돼 있다
  document.addEventListener('keydown', onKey);
  document.addEventListener('visibilitychange', onHidden);

  syncControls();
  persist();
  render();
  if (s.awaiting) scheduleAutoDecide();
  else if (!done) schedule();
}
