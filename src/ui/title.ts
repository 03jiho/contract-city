// 첫 화면들: 로딩(인장에 붉은 잉크가 차오른다) → 표지(밤의 하이델, "장부를 펼친다") → 홈 메뉴(액자 카드).
// 처음 온 사람에게는 표지 위에 이 도시의 이야기와 규칙(입장)을 한 번 보여 준다.
import { ACHIEVEMENTS } from '../content/achievements';
import { ENDINGS } from '../content/endings';
import { UI } from '../content/strings';
import { copyText, dailyShareText, parseFate, registryNo } from './endingCard';
import { fontButton, readButton } from './game';
import { citySceneSvg } from './scene';
import { dissolveLayer } from './wipe';
import { showCityGuide } from './guide';
import { setMood, soundControl } from './sound';
import { dailyDate, dailyStreak, save, type SaveData } from './storage';
import { rankName } from '../engine/life';
import type { Era } from '../engine/types';

/** 빌드 시각 (vite.config.ts) */
declare const __BUILD__: string;

export type CodexTab = 'lives' | 'codex' | 'achievements';
export interface TitleActions {
  begin: () => void;
  resume: () => void;
  daily: (date: string) => void;
  replay: (seed: number, era?: Era) => void;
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
/** 그림 위 효과의 자리 (그림 가로·세로에 대한 %). 그림을 바꾸면 여기만 다시 잰다 */
const ART = {
  src: '/bg-city.webp',
  well: [52.5, 72] as const, // 붉은 우물 한가운데
  castle: [68, 19] as const, // 언덕 위 성 (왕좌의 금빛)
  windows: [[98.7, 60.6], [76.5, 55.5], [56.5, 62], [35, 62], [16, 55.5], [70.6, 50], [52.5, 31], [84, 47], [27, 49]] as const,
};

/**
 * 배경: 그림(public/bg-city.webp, Higgsfield로 생성) 위에 움직임을 얹는다.
 *   우물의 붉은 빛이 숨 쉬고, 창 몇 곳이 깜빡이고, 안개가 흐르고, 계절 입자가 내린다.
 *   도시 상태는 그림 위에 색을 덧입힌다(무너짐: 붉은 하늘 / 봉인: 푸른 우물 / 왕좌: 성의 금빛).
 *   그림을 불러오기 전과 못 불러올 때는 코드로 그린 SVG 도시를 보여 준다.
 */
export function backdrop(dim = false, world: string[] = []) {
  const bg = el('div', dim ? 'scene-bg dim' : 'scene-bg');
  bg.innerHTML = citySceneSvg(1177, { world });
  // 그림과 같은 비율의 상자를 화면에 꽉 차게(cover) 놓고, 효과는 그 상자 안의 %로 붙인다 → 어떻게 잘려도 제자리
  const art = el('div', 'scene-art');
  const pin = (cls: string, [x, y]: readonly [number, number]) => {
    const d = el('div', cls);
    d.style.left = `${x}%`;
    d.style.top = `${y}%`;
    art.append(d);
    return d;
  };
  art.append(el('div', 'art-img'));
  if (world.includes('world_ruined')) art.append(el('div', 'art-tint ruined'));
  pin(world.includes('world_sealed') ? 'art-glow well sealed' : 'art-glow well', ART.well);
  if (world.includes('world_throne')) pin('art-glow throne', ART.castle);
  // 천 년 전의 결말을 본 도시: 하늘에 희미한 금이 남는다
  if (world.some((w) => w === 'world_first_pact' || w === 'world_well_eye' || w === 'world_kaldeon')) art.append(el('div', 'art-rift'));
  ART.windows.forEach((p, i) => (pin('art-win', p).style.animationDelay = `${(i * 1.7) % 9}s`));
  bg.append(art, el('div', 'art-fog'));
  const img = new Image();
  img.onload = () => bg.classList.add('has-art');
  img.src = ART.src;
  const season = seasonNow();
  const fx = el('div', `scene-fx scene-${season}`);
  const n = season === 'snow' ? 60 : season === 'rain' ? 70 : 26;
  for (let i = 0; i < n; i++) {
    const p = el('span');
    p.style.left = `${Math.random() * 100}%`;
    p.style.animationDelay = `${(Math.random() * (season === 'rain' ? 2 : 12)).toFixed(1)}s`;
    p.style.animationDuration = `${(season === 'rain' ? 0.7 + Math.random() * 0.5 : 9 + Math.random() * 9).toFixed(2)}s`;
    p.style.setProperty('--sz', `${(1.5 + Math.random() * (season === 'snow' ? 3.5 : 2.5)).toFixed(1)}px`);
    fx.append(p);
  }
  bg.append(fx);
  return bg;
}

/** 한국 날짜 기준 계절: 겨울(12~2월)엔 눈, 장마(6~7월)엔 비, 그 밖엔 우물의 불씨 */
function seasonNow(): 'snow' | 'rain' | 'ash' {
  const m = Number(new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Seoul', month: 'numeric' }).format(new Date()));
  return m === 12 || m <= 2 ? 'snow' : m === 6 || m === 7 ? 'rain' : 'ash';
}

function tools(data: SaveData) {
  const t = el('div', 'screen-tools');
  t.append(readButton(data.settings, () => save(data)), fontButton(data.settings, () => save(data)), soundControl(data.settings, () => save(data)));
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
    // 인장이 다 차면 잠깐 달아올랐다가 부서지고, 어둠이 인장에서부터 흩어지며 표지가 드러난다
    box.classList.add('full');
    setTimeout(() => {
      const r = box.querySelector('.ld-seal')!.getBoundingClientRect();
      document.body.append(box); // 표지가 root를 비워도 로딩 막은 위에 남아 흩어진다
      done();
      box.classList.add('breaking');
      dissolveLayer(box, { x: r.left + r.width / 2, y: r.top + r.height / 2 }, () => box.remove());
    }, 420);
  };
  requestAnimationFrame(tick);
}

// ── 이 도시의 이야기와 규칙 ───────────────────────────────────
/** brief: 처음 들어온 사람에게는 이야기 한 문단만. 규칙은 살면서 '처음 보는 것'으로 하나씩 알려 준다 */
export function showIntro(onClose: () => void, brief = false) {
  const overlay = el('div', 'intro-overlay');
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-label', UI.introTitle);
  const panel = el('div', brief ? 'intro-panel frame brief' : 'intro-panel frame');
  panel.append(el('p', 'intro-label', UI.introLabel), el('h2', 'intro-title', UI.introTitle));
  for (const p of brief ? UI.introStory.slice(0, 1) : UI.introStory) panel.append(el('p', 'intro-text', p));
  if (brief) {
    panel.append(el('p', 'intro-text', UI.introStory[1].split('. ').slice(-1)[0]), el('p', 'intro-more', UI.introMore));
    return finishIntro(overlay, panel, onClose);
  }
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
  finishIntro(overlay, panel, onClose);
}

function finishIntro(overlay: HTMLElement, panel: HTMLElement, onClose: () => void) {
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
  screen.append(backdrop(false, data.meta.world), tools(data));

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
    showIntro(go, true); // 처음 온 사람: 입장을 누르면 표지를 한 번 더 누를 필요 없이 바로 장부로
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
  screen.append(backdrop(true, data.meta.world), top);

  const col = el('main', 'home-col');
  // 아직 한 생도 살지 않았으면 '태어나기'만 크게: 오늘의 운명·도감·업적·운명 번호는 첫 생을 마치면 나타난다
  const fresh = !data.history.length && !data.current;
  // 첫 생을 막 마쳤다: 이번에 처음 열린 칸에 표시
  const badge = () => (data.history.length === 1 ? [el('span', 'new-badge', UI.newlyOpened)] : []);
  col.append(el('h1', 'home-title', '계약의 도시'), el('p', 'home-sub', data.history.length ? UI.homeSubN(data.history.length + 1) : UI.homeSub0));

  // 새로운 생
  const big = el('button', 'frame home-big');
  const main = el('span', 'hb-main');
  main.append(el('span', 'hb-star', '✦'), document.createTextNode(UI.start), el('span', 'hb-star', '✦'));
  big.append(el('span', 'hc-label', UI.newLife), main, el('span', 'hc-desc', fresh ? UI.registerHintFirst : UI.registerHint));
  big.onclick = actions.begin;
  col.append(big);

  // 이어하기
  const cur = data.current;
  if (cur) {
    const row = el('button', 'frame home-row');
    const txt = el('span', 'hr-text');
    txt.append(el('span', 'hc-label', UI.resumeLabel), el('span', 'hr-main', `${cur.flags.includes('name_erased') ? UI.erasedName : cur.name} · ${UI.age(cur.age)}`), el('span', 'hc-desc', rankName(cur)));
    row.append(txt, el('span', 'hr-go', '›'));
    row.onclick = actions.resume;
    col.append(row);
  }

  // 오늘의 운명
  const today = dailyDate();
  const done = data.history.find((h) => h.daily === today);
  const daily = el('button', 'frame home-row daily-row');
  const dt = el('span', 'hr-text');
  const dLabel = el('span', 'hc-label', UI.dailyStart(today));
  dLabel.append(...badge());
  const streak = dailyStreak(new Set(data.history.map((h) => h.daily).filter((d): d is string => !!d)), today);
  if (streak >= 2) dLabel.append(el('span', 'streak-badge', UI.dailyStreak(streak)));
  dt.append(dLabel, el('span', 'hr-main', UI.dailyTitle), el('span', 'hc-desc', done ? UI.dailyDone(ENDINGS[done.ending].name) : UI.dailyHint));
  daily.append(dt, el('span', 'hr-go', '›'));
  daily.onclick = () => actions.daily(today);
  if (!fresh) col.append(daily);
  if (done) {
    const share = el('button', 'btn pill daily-share', UI.copyDaily);
    share.onclick = () => void copyText(dailyShareText(done)).then((ok) => flash(share, ok ? UI.copied : UI.copyFailed, UI.copyDaily));
    col.append(share);
  }

  // 도감 / 지난 생 / 업적
  const got = data.codex.achievements;
  const unseen = got.some((id) => !(data.codex.achievementsSeen ?? []).includes(id));
  const tiles = el('div', 'home-tiles');
  const tile = (icon: string, name: string, count: string, tab: CodexTab, dot = false) => {
    const t = el('button', 'frame home-tile');
    const i = el('span', 'ht-icon');
    i.innerHTML = icon;
    t.append(i, el('span', 'ht-name', name), el('span', 'ht-count num', count), ...badge());
    if (dot) t.append(el('span', 'ht-dot'));
    t.onclick = () => actions.codex(tab);
    return t;
  };
  tiles.append(
    tile(ICON_BOOK, UI.codex, `${data.codex.endings.length} / ${Object.keys(ENDINGS).length}`, 'codex'),
    tile(ICON_CANDLE, UI.pastLives, UI.livesCount(data.history.length), 'lives'),
    tile(ICON_SEAL, UI.achievements, `${got.length} / ${ACHIEVEMENTS.length}`, 'achievements', unseen),
  );
  col.append(fresh ? el('p', 'home-first', UI.homeFirstHint) : tiles);

  // 최근 생애 (예전 표지에 있던 장부)
  if (data.history.length) {
    const recent = el('section', 'home-recent');
    recent.append(el('h2', '', UI.recentLives));
    const ol = el('ol');
    for (const r of data.history.slice(0, 4)) {
      const li = el('li');
      const b = el('button', 'hr-life');
      b.append(el('span', 'num reg', registryNo(Number(r.id))), el('span', 'nm', r.erased ? UI.erasedName : r.name), el('span', 'num', UI.age(r.deathAge)), el('span', 'end', ENDINGS[r.ending].name));
      b.onclick = () => actions.codex('lives');
      li.append(b);
      ol.append(li);
    }
    recent.append(ol);
    col.append(recent);
  }

  // 운명 번호 · 이야기와 규칙
  const pills = el('div', 'home-pills');
  const fateBtn = el('button', 'btn pill', UI.fatePill);
  fateBtn.append(...badge());
  const rules = el('button', 'btn pill', UI.introLink);
  rules.onclick = () => showIntro(() => {});
  const guide = el('button', 'btn pill', UI.guideTitle);
  guide.onclick = () => showCityGuide(data.current?.district);
  pills.append(...(fresh ? [] : [fateBtn]), guide, rules);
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
  col.append(el('p', 'home-version num', __BUILD__)); // 배포 확인용, 희미하게
  screen.append(col);
  root.append(screen);
  (cur ? (col.querySelector('.home-row') as HTMLElement) : big).focus();
}

/** 버튼 글자를 잠깐 바꿨다가 되돌린다 (복사했다 등) */
function flash(b: HTMLButtonElement, msg: string, back: string) {
  b.textContent = msg;
  setTimeout(() => (b.textContent = back), 1600);
}

// 홈 타일 아이콘 (선화)
const svgIcon = (body: string) => `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const ICON_BOOK = svgIcon('<path d="M16 8v18M16 8Q10 5 5 7v17q5-2 11 2M16 8q6-3 11-1v17q-5-2-11 2"/>');
const ICON_CANDLE = svgIcon('<path d="M12 27h8M13 27V14h6v13M16 14v-3"/><path d="M16 4q3 3 0 6q-3-3 0-6z"/>');
const ICON_SEAL = svgIcon('<circle cx="16" cy="14" r="8"/><circle cx="16" cy="14" r="5"/><path d="M11 21l-2 7 7-3 7 3-2-7"/>');
