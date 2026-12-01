// 첫 화면들: 로딩(인장에 붉은 잉크가 차오른다) → 표지(밤의 하이델, "장부를 펼친다") → 홈 메뉴(액자 카드).
// 처음 온 사람에게는 표지 위에 이 도시의 이야기와 규칙(입장)을 한 번 보여 준다.
import { ACHIEVEMENTS } from '../content/achievements';
import { ENDINGS } from '../content/endings';
import { RANKS } from '../content/ranks';
import { UI } from '../content/strings';
import { parseFate } from './endingCard';
import { fontButton } from './game';
import { citySceneSvg } from './scene';
import { setMood, soundControl } from './sound';
import { dailyDate, save, type SaveData } from './storage';

export type CodexTab = 'lives' | 'codex' | 'achievements';
export interface TitleActions {
  begin: () => void;
  resume: () => void;
  daily: (date: string) => void;
  replay: (seed: number) => void;
  codex: (tab: CodexTab) => void;
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

const motion = () => !document.documentElement.classList.contains('no-motion');

/** 배경: 도시 그림 + 떠다니는 재 */
export function backdrop(dim = false) {
  const bg = el('div', dim ? 'scene-bg dim' : 'scene-bg');
  bg.innerHTML = citySceneSvg();
  const ash = el('div', 'scene-ash');
  for (let i = 0; i < 26; i++) {
    const p = el('span');
    p.style.left = `${Math.random() * 100}%`;
    p.style.animationDelay = `${(Math.random() * 12).toFixed(1)}s`;
    p.style.animationDuration = `${(9 + Math.random() * 9).toFixed(1)}s`;
    p.style.setProperty('--sz', `${(1.5 + Math.random() * 2.5).toFixed(1)}px`);
    ash.append(p);
  }
  bg.append(ash);
  return bg;
}

function tools(data: SaveData) {
  const t = el('div', 'screen-tools');
  t.append(fontButton(data.settings, () => save(data)), soundControl(data.settings, () => save(data)));
  return t;
}

// ── 로딩 ─────────────────────────────────────────────────────
/** 인장에 붉은 잉크가 차오르는 동안 글꼴을 기다린다. 끝나면 done() */
export function showLoading(root: HTMLElement, done: () => void) {
  if (!motion()) return done();
  const box = el('div', 'loading');
  box.innerHTML = `
    <div class="ld-drip"></div>
    <svg class="ld-seal" viewBox="0 0 120 120" aria-hidden="true">
      <defs><clipPath id="ld-clip"><rect class="ld-level" x="0" y="120" width="120" height="120"/></clipPath></defs>
      <circle cx="60" cy="60" r="50" fill="none" stroke="#6e2a20" stroke-width="2"/>
      <circle cx="60" cy="60" r="44" fill="none" stroke="#6e2a20" stroke-width="1"/>
      <g clip-path="url(#ld-clip)"><circle cx="60" cy="60" r="44" fill="#c4432f"/></g>
      <text x="60" y="76" text-anchor="middle" font-size="46" font-family="'Noto Serif KR', serif" font-weight="700" fill="#efe6d8">契</text>
    </svg>`;
  const label = el('p', 'ld-label', UI.loadingLabel);
  const pct = el('p', 'ld-pct num', '0%');
  box.append(label, pct);
  root.append(box);
  const level = box.querySelector<SVGRectElement>('.ld-level')!;
  const fontsReady = (document as Document & { fonts?: FontFaceSet }).fonts?.ready ?? Promise.resolve();
  let fontsDone = false;
  void fontsReady.then(() => (fontsDone = true));
  const start = performance.now();
  const DUR = 1500;
  const tick = (now: number) => {
    // 글꼴이 늦으면 95%에서 기다린다
    const t = Math.min(1, (now - start) / DUR);
    const p = fontsDone ? t : Math.min(t, 0.95);
    level.setAttribute('y', String(120 - 120 * p));
    pct.textContent = `${Math.round(p * 100)}%`;
    if (p < 1) return void requestAnimationFrame(tick);
    box.classList.add('leaving');
    setTimeout(() => {
      box.remove();
      done();
    }, 450);
  };
  requestAnimationFrame(tick);
}

// ── 이 도시의 이야기와 규칙 ───────────────────────────────────
export function showIntro(onClose: () => void) {
  const overlay = el('div', 'intro-overlay');
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-label', UI.introTitle);
  const panel = el('div', 'intro-panel frame');
  panel.append(el('p', 'intro-label', UI.introLabel), el('h2', 'intro-title', UI.introTitle));
  for (const p of UI.introStory) panel.append(el('p', 'intro-text', p));
  const facts = el('dl', 'intro-facts');
  for (const [n, label] of UI.introFacts) {
    const d = el('div');
    d.append(el('dt', 'num', n), el('dd', '', label));
    facts.append(d);
  }
  panel.append(facts);
  const cols = el('div', 'intro-cols');
  for (const [h, body] of UI.introRules) {
    const c = el('div');
    c.append(el('h3', '', h), el('p', '', body));
    cols.append(c);
  }
  panel.append(cols);
  const notes = el('ul', 'intro-notes');
  for (const n of UI.introNotes) notes.append(el('li', '', n));
  panel.append(notes);
  const enter = el('button', 'btn primary big intro-enter', UI.introEnter);
  const close = () => {
    overlay.remove();
    document.removeEventListener('keydown', onKey, true);
    onClose();
  };
  enter.onclick = close;
  function onKey(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      e.stopPropagation();
      close();
    }
  }
  document.addEventListener('keydown', onKey, true);
  panel.append(enter);
  overlay.append(panel);
  document.body.append(overlay);
  enter.focus();
}

// ── 표지 ─────────────────────────────────────────────────────
export function showTitle(root: HTMLElement, data: SaveData, actions: TitleActions) {
  root.innerHTML = '';
  setMood('calm');
  const screen = el('div', 'title-screen');
  screen.append(backdrop(), tools(data));

  const head = el('header', 'title-head');
  const h1 = el('h1', 'title-name');
  h1.append(el('span', '', '계약의 도시'));
  const seal = el('span', 'seal', '契');
  seal.setAttribute('aria-hidden', 'true');
  h1.append(seal);
  head.append(el('p', 'title-label', UI.coverLabel), h1, el('p', 'title-sub', UI.titleSub));
  const tag = el('p', 'title-tag');
  const [a, b] = tagline(data);
  tag.append(document.createTextNode(a), el('br'), document.createTextNode(b));
  const rules = el('button', 'link-btn', UI.introLink);
  rules.onclick = (e) => {
    e.stopPropagation();
    showIntro(() => {});
  };
  head.append(tag, rules);

  const press = el('div', 'title-press');
  press.append(el('span', 'tp-line'), el('p', 'tp-main', UI.pressStart), el('p', 'tp-sub', UI.pressHint));
  screen.append(head, press);
  root.append(screen);

  const go = () => {
    document.removeEventListener('keydown', onKey);
    showHome(root, data, actions);
  };
  function onKey(e: KeyboardEvent) {
    if (document.querySelector('.intro-overlay')) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      go();
    }
  }
  screen.onclick = (e) => {
    if ((e.target as HTMLElement).closest('button, a, input, .sound-panel')) return;
    go();
  };
  document.addEventListener('keydown', onKey);
  if (!data.settings.introSeen) {
    data.settings.introSeen = true;
    save(data);
    showIntro(() => {});
  }
}

/** 표지의 두 줄: 기록이 쌓일수록 달라진다 */
function tagline(data: SaveData): [string, string] {
  const cur = data.current;
  if (cur) return [UI.tagResume1(cur.flags.includes('name_erased') ? UI.erasedName : cur.name), UI.tagResume2];
  const last = data.history[0];
  if (last) return [UI.tagLives(data.history.length), UI.tagLast(ENDINGS[last.ending].name)];
  return [UI.tagEmpty1, UI.tagEmpty2];
}

// ── 홈 ───────────────────────────────────────────────────────
export function showHome(root: HTMLElement, data: SaveData, actions: TitleActions) {
  root.innerHTML = '';
  setMood('calm');
  const screen = el('div', 'home-screen');
  const top = el('div', 'home-top');
  const back = el('button', 'btn ghost', UI.toTitle);
  back.onclick = () => showTitle(root, data, actions);
  top.append(back, tools(data));
  screen.append(backdrop(true), top);

  const col = el('main', 'home-col');
  col.append(el('h1', 'home-title', '계약의 도시'), el('p', 'home-sub', data.history.length ? UI.homeSubN(data.history.length + 1) : UI.homeSub0));

  // 새로운 생
  const big = el('button', 'frame home-big');
  big.append(el('span', 'hc-label', UI.newLife), el('span', 'hb-main', `✦  ${UI.start}  ✦`), el('span', 'hc-desc', UI.registerHint));
  big.onclick = actions.begin;
  col.append(big);

  // 이어하기
  const cur = data.current;
  if (cur) {
    const row = el('button', 'frame home-row');
    const txt = el('span', 'hr-text');
    txt.append(el('span', 'hc-label', UI.resumeLabel), el('span', 'hr-main', `${cur.flags.includes('name_erased') ? UI.erasedName : cur.name} · ${UI.age(cur.age)}`), el('span', 'hc-desc', RANKS[cur.rank]?.name ?? ''));
    row.append(txt, el('span', 'hr-go', '›'));
    row.onclick = actions.resume;
    col.append(row);
  }

  // 오늘의 운명
  const today = dailyDate();
  const done = data.history.find((h) => h.daily === today);
  const daily = el('button', 'frame home-row daily-row');
  const dt = el('span', 'hr-text');
  dt.append(el('span', 'hc-label', UI.dailyStart(today)), el('span', 'hr-main', UI.dailyTitle), el('span', 'hc-desc', done ? UI.dailyDone(ENDINGS[done.ending].name) : UI.dailyHint));
  daily.append(dt, el('span', 'hr-go', '›'));
  daily.onclick = () => actions.daily(today);
  col.append(daily);

  // 도감 / 지난 생 / 업적
  const got = data.codex.achievements;
  const unseen = got.some((id) => !(data.codex.achievementsSeen ?? []).includes(id));
  const tiles = el('div', 'home-tiles');
  const tile = (icon: string, name: string, count: string, tab: CodexTab, dot = false) => {
    const t = el('button', 'frame home-tile');
    const i = el('span', 'ht-icon');
    i.innerHTML = icon;
    t.append(i, el('span', 'ht-name', name), el('span', 'ht-count num', count));
    if (dot) t.append(el('span', 'ht-dot'));
    t.onclick = () => actions.codex(tab);
    return t;
  };
  tiles.append(
    tile(ICON_BOOK, UI.codex, `${data.codex.endings.length} / ${Object.keys(ENDINGS).length}`, 'codex'),
    tile(ICON_CANDLE, UI.pastLives, UI.livesCount(data.history.length), 'lives'),
    tile(ICON_SEAL, UI.achievements, `${got.length} / ${ACHIEVEMENTS.length}`, 'achievements', unseen),
  );
  col.append(tiles);

  // 운명 번호 · 이야기와 규칙
  const pills = el('div', 'home-pills');
  const fateBtn = el('button', 'btn pill', UI.fatePill);
  const rules = el('button', 'btn pill', UI.introLink);
  rules.onclick = () => showIntro(() => {});
  pills.append(fateBtn, rules);
  const fate = el('form', 'fate-form');
  fate.hidden = true;
  const input = el('input');
  input.placeholder = UI.fatePlaceholder;
  input.maxLength = 7;
  input.autocomplete = 'off';
  input.setAttribute('aria-label', UI.fatePlaceholder);
  const ok = el('button', 'btn', UI.fateGo);
  const err = el('p', 'fate-err');
  err.setAttribute('role', 'alert');
  fate.append(input, ok, err);
  fateBtn.onclick = () => {
    fate.hidden = !fate.hidden;
    if (!fate.hidden) input.focus();
  };
  fate.onsubmit = (e) => {
    e.preventDefault();
    const seed = parseFate(input.value);
    if (seed == null) {
      err.textContent = UI.fateInvalid;
      input.focus();
      return;
    }
    actions.replay(seed);
  };
  col.append(pills, fate);
  screen.append(col);
  root.append(screen);
  (cur ? (col.querySelector('.home-row') as HTMLElement) : big).focus();
}

// 홈 타일 아이콘 (선화)
const svgIcon = (body: string) => `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const ICON_BOOK = svgIcon('<path d="M16 8v18M16 8Q10 5 5 7v17q5-2 11 2M16 8q6-3 11-1v17q-5-2-11 2"/>');
const ICON_CANDLE = svgIcon('<path d="M12 27h8M13 27V14h6v13M16 14v-3"/><path d="M16 4q3 3 0 6q-3-3 0-6z"/>');
const ICON_SEAL = svgIcon('<circle cx="16" cy="14" r="8"/><circle cx="16" cy="14" r="5"/><path d="M11 21l-2 7 7-3 7 3-2-7"/>');
