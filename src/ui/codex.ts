// 도감: 세 탭 — 지난 생(계보·생애 기록·기록 옮기기) / 도감(엔딩·칭호·계약체) / 업적(분류·필터·새로 얻은 업적).
// 숨은 칭호·업적은 얻기 전까지 "???".
import { ACH_CATS, ACHIEVEMENTS, type AchievementDef } from '../content/achievements';
import { CONTRACTORS } from '../content/contractors';
import { ENDINGS } from '../content/endings';
import { EVENTS } from '../content/events';
import { familyOf } from '../content/families';
import { UI } from '../content/strings';
import { TITLES } from '../content/titles';
import { endingEra, josa } from '../engine/life';
import type { ContractorKind, EndingId, Era } from '../engine/types';
import { cardPanel } from './endingCard';
import { clearSave, exportSave, importSave, save, type LifeRecord, type SaveData } from './storage';
import { backdrop, type CodexTab } from './title';

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

function section(title: string, got: number, total: number) {
  const s = el('section', 'codex-section');
  s.append(el('h2', '', `${title}  ${got} / ${total}`));
  return s;
}

function item(name: string, desc: string, unlocked: boolean) {
  const li = el('li', unlocked ? 'codex-item' : 'codex-item locked');
  li.append(el('span', 'codex-name', name), el('span', 'codex-desc', desc));
  return li;
}

/** Esc로 도감을 닫는다. 탭을 바꿀 때마다 다시 그리므로, 듣는 함수는 하나만 남긴다 */
let escKey: ((e: KeyboardEvent) => void) | null = null;
function setEscKey(fn: ((e: KeyboardEvent) => void) | null) {
  if (escKey) document.removeEventListener('keydown', escKey);
  escKey = fn;
  if (fn) document.addEventListener('keydown', fn);
}

export function showCodex(root: HTMLElement, data: SaveData, onBack: () => void, onReplay?: (seed: number, era?: Era) => void, tab: CodexTab = 'codex') {
  const { codex, history } = data;
  const leave = (then: () => void) => {
    setEscKey(null);
    then();
  };
  setEscKey((e) => {
    if (e.key === 'Escape' && !document.querySelector('.intro-overlay')) leave(onBack);
  });
  /** 지난 생 다시 읽기: 저장해 둔 본문을 장부처럼 처음부터 펼친다 */
  const reread = (r: LifeRecord, back: (() => void) | null) => {
    root.innerHTML = '';
    const view = el('div', 'codex story-read');
    view.append(el('p', 'birth-label num', UI.rereadLife), el('h1', '', `${r.erased ? UI.erasedName : r.name} · ${UI.lifespan(r.deathAge)}`));
    const body = el('div', 'sr-body');
    for (const [kind, text] of r.story ?? []) {
      if (kind === 'stage') body.append(el('h2', 'sr-stage', text));
      else for (const para of text.split('\n\n')) body.append(el('p', `sr-${kind}`, kind === 'choice' ? `▸ ${para}` : para));
    }
    const backBtn = el('button', 'btn primary', UI.back);
    backBtn.onclick = () => (back ? back() : showCodex(root, data, onBack, onReplay, 'lives'));
    view.append(body, backBtn);
    root.append(view);
    window.scrollTo(0, 0);
  };
  root.innerHTML = '';
  const page = el('div', 'codex-page');
  page.append(backdrop(true, data.meta.world));

  // 탭 막대 + 닫기
  const bar = el('nav', 'codex-bar');
  const endingIds = Object.keys(ENDINGS) as EndingId[];
  const tabs: [CodexTab, string, string][] = [
    ['lives', UI.pastLives, String(history.length)],
    ['codex', UI.codex, `${endingIds.filter((e) => codex.endings.includes(e)).length}/${endingIds.length}`],
    ['achievements', UI.achievements, `${codex.achievements.length}/${ACHIEVEMENTS.length}`],
  ];
  const tabBtns = tabs.map(([id, name, count]) => {
    const b = el('button', 'codex-tab');
    b.append(document.createTextNode(name), el('span', 'num', count));
    b.setAttribute('aria-pressed', String(id === tab));
    b.onclick = () => showCodex(root, data, onBack, onReplay, id);
    return b;
  });
  const tabRow = el('div', 'codex-tabs');
  tabRow.append(...tabBtns);
  const close = el('button', 'btn codex-close', '✕');
  close.setAttribute('aria-label', UI.back);
  close.onclick = () => leave(onBack);
  bar.append(tabRow, close);

  const body = el('div', 'codex-body');
  if (tab === 'lives') livesTab(body);
  else if (tab === 'achievements') achievementsTab(body);
  else codexTab(body);
  page.append(bar, body);
  root.append(page);
  (tabBtns[tabs.findIndex(([id]) => id === tab)] ?? close).focus();

  function head(title: string, sub?: string) {
    const h = el('header', 'codex-head');
    h.append(el('h1', '', title));
    if (sub) h.append(el('p', 'codex-head-sub', sub));
    body.append(h, el('div', 'codex-rule'));
  }

  // ── 지난 생
  function livesTab(into: HTMLElement) {
    head(UI.pastLives, UI.eventsSeen(codex.events.length, EVENTS.length));
    // 기록 옮기기: 브라우저마다 따로 저장되므로 파일로 내보내고 다른 기기에서 불러온다
    const tools = el('div', 'codex-tools');
    const exp = el('button', 'btn', UI.exportSave);
    exp.onclick = () => exportSave(data);
    const imp = el('button', 'btn', UI.importSave);
    imp.onclick = () => importSave({ confirm: UI.importConfirm, invalid: UI.importInvalid }, () => location.reload());
    const clr = el('button', 'btn btn-danger', UI.clearSave);
    clr.onclick = () => clearSave(UI.clearConfirm(history.length), () => location.reload());
    tools.append(exp, imp, clr);
    into.append(tools);
    if (history.length >= 2) into.append(lifeStats());
    into.append(lineage(history));
    const lives = section(UI.history, history.length, history.length);
    lives.querySelector('h2')!.textContent = `${UI.history}  ${history.length}`;
    if (!history.length) lives.append(el('p', 'codex-desc', UI.noHistory));
    const hList = el('ul', 'codex-list');
    for (const r of history) {
      const b = el('button', 'history-item');
      b.append(
        el('span', 'codex-name', `${r.erased ? UI.erasedName : r.name} · ${UI.lifespan(r.deathAge)}`),
        el('span', 'codex-desc', `${CONTRACTORS[r.contractor].name} · ${ENDINGS[r.ending].name}${r.titles.length ? ' · ' + r.titles.map((id) => TITLES.find((t) => t.id === id)?.name).join(', ') : ''}`),
      );
      const openLife = () => {
        setEscKey(null);
        root.innerHTML = '';
        const view = el('div', 'codex');
        const acts: [string, () => void, boolean?][] = [[UI.back, () => showCodex(root, data, onBack, onReplay, 'lives'), true]];
        if (onReplay) acts.unshift([UI.replayFate, () => leave(() => onReplay(Number(r.id), endingEra(r.ending)))]);
        if (r.story?.length) acts.unshift([UI.rereadLife, () => reread(r, openLife)]);
        view.append(cardPanel(r, acts));
        root.append(view);
      };
      b.onclick = openLife;
      const li = el('li');
      li.append(b);
      hList.append(li);
    }
    lives.append(hList);
    into.append(lives);
  }

  /** 지난 생 한눈에: 평균 수명 · 가장 긴 생 · 가장 많이 닿은 결말 · 가장 많이 만난 계약체 (남아 있는 기록 기준) */
  function lifeStats() {
    const most = <T extends string>(xs: T[]) => {
      const n = new Map<T, number>();
      for (const x of xs) n.set(x, (n.get(x) ?? 0) + 1);
      return [...n].sort((a, b) => b[1] - a[1])[0];
    };
    const avg = Math.round(history.reduce((a, r) => a + r.deathAge, 0) / history.length);
    const longest = history.reduce((a, r) => (r.deathAge > a.deathAge ? r : a));
    const [end, endN] = most(history.map((r) => r.ending));
    const [kind, kindN] = most(history.map((r) => r.contractor));
    const box = el('dl', 'life-stats');
    const rows: [string, string][] = [
      [UI.statAvg, UI.age(avg)],
      [UI.statLongest, `${longest.erased ? UI.erasedName : longest.name} · ${UI.age(longest.deathAge)}`],
      [UI.statEnding, `${ENDINGS[end].name} · ${UI.timesN(endN)}`],
      [UI.statKind, `${CONTRACTORS[kind].name} · ${UI.timesN(kindN)}`],
    ];
    for (const [k, v] of rows) box.append(el('dt', '', k), el('dd', '', v));
    return box;
  }

  // ── 도감: 엔딩 · 칭호 · 계약체
  /** 사건으로만 닿는 결말의 잠긴 힌트. 그 시대의 생을 한 번 살아 봤다면 "그 이름으로 태어나 보라" 대신 결말별 조건을 보여 준다 */
  // 같은 시대의 결말 셋은 힌트가 같다: 아직 그 시대를 안 살았으면 첫 칸에만 쓰고 나머지는 짧게
  function lockedHintOf(id: EndingId, eraHinted: Set<string>) {
    const e = ENDINGS[id];
    if (!e.lockedHint) return '';
    const era = endingEra(id);
    const played = era && codex.endings.some((x) => endingEra(x) === era);
    if (played && e.playedHint) return e.playedHint;
    if (era && !played) {
      if (eraHinted.has(era)) return UI.sameEraHint;
      eraHinted.add(era);
    }
    return e.lockedHint;
  }

  function codexTab(into: HTMLElement) {
    const eraHinted = new Set<string>(); // 탭을 그릴 때마다 처음부터
    head(UI.codex, UI.codexSub);
    const endings = section(UI.endings, endingIds.filter((e) => codex.endings.includes(e)).length, endingIds.length);
    const eList = el('ul', 'codex-list');
    for (const id of endingIds) {
      const got = codex.endings.includes(id);
      eList.append(item(got ? ENDINGS[id].name : '???', got ? (ENDINGS[id].choiceText || ENDINGS[id].epitaph).replace(/\{\w+(:[^}]*)?\}/g, '…') : lockedHintOf(id, eraHinted) || UI.locked, got)); // 사건으로만 닿는 결말 중 힌트가 있는 것(천 년 전)은 잠겨 있어도 단서를 보여 준다
    }
    endings.append(eList);

    const titles = section(UI.titles, TITLES.filter((t) => codex.titles.includes(t.id)).length, TITLES.length);
    for (const [group, label] of [['single', UI.titleSingle], ['combo', UI.titleCombo], ['triple', UI.titleTriple], ['special', UI.titleSpecial]] as const) {
      titles.append(el('h3', '', label));
      const list = el('ul', 'codex-list');
      for (const t of TITLES.filter((x) => x.group === group)) {
        const got = codex.titles.includes(t.id);
        list.append(item(got || !t.hidden ? t.name : '???', got ? t.desc : UI.locked, got));
      }
      titles.append(list);
    }

    // 종언은 만나기 전까지 존재 자체를 숨긴다
    const kinds = (Object.keys(CONTRACTORS) as ContractorKind[]).filter((k) => k !== 'calamity' || codex.contractors.includes(k));
    const contractors = section(UI.contractorsMet, kinds.filter((k) => codex.contractors.includes(k)).length, kinds.length);
    const cList = el('ul', 'codex-list');
    for (const k of kinds) {
      const got = codex.contractors.includes(k);
      const c = CONTRACTORS[k];
      cList.append(item(c.name, got ? `${c.nature}. ${josa(c.gives, '을')} 주고 ${josa(c.takes, '을')} 대가로 가져간다.${c.about ? ` ${c.about}` : ''}` : UI.locked, got));
    }
    contractors.append(cList);
    into.append(endings, titles, contractors);
  }

  // ── 업적: 새로 얻은 업적 → 분류별. 필터(전체/달성/미달성)
  function achievementsTab(into: HTMLElement) {
    const got = codex.achievements;
    const seen = codex.achievementsSeen ?? [];
    const hiddenCount = ACHIEVEMENTS.filter((a) => a.hidden).length;
    head(UI.achievements, UI.achSummary(ACHIEVEMENTS.length, got.length, hiddenCount));
    let filter: 'all' | 'got' | 'locked' = 'all';
    const filters = el('div', 'ach-filter');
    filters.setAttribute('role', 'group');
    const list = el('div', 'ach-list');
    const fBtns = (['all', 'got', 'locked'] as const).map((f) => {
      const b = el('button', 'btn', UI.achFilter[f]);
      b.onclick = () => {
        filter = f;
        draw();
      };
      filters.append(b);
      return [f, b] as const;
    });
    into.append(filters, list);

    const fresh = got.filter((id) => !seen.includes(id));
    function draw() {
      fBtns.forEach(([f, b]) => b.setAttribute('aria-pressed', String(f === filter)));
      list.innerHTML = '';
      const show = (a: AchievementDef) => (filter === 'all' ? true : filter === 'got' ? got.includes(a.id) : !got.includes(a.id));
      if (fresh.length && filter !== 'locked') {
        const sec = el('section', 'ach-section');
        sec.append(el('h2', '', UI.achFresh), el('span', 'num ach-count', String(fresh.length)));
        const grid = el('div', 'ach-grid');
        for (const id of fresh) {
          const a = ACHIEVEMENTS.find((x) => x.id === id);
          if (a) grid.append(card(a, true, true));
        }
        sec.append(grid);
        list.append(sec);
      }
      for (const [cat, label] of ACH_CATS) {
        const items = ACHIEVEMENTS.filter((a) => a.cat === cat);
        const visible = items.filter(show);
        if (!visible.length) continue;
        const sec = el('section', 'ach-section');
        sec.append(el('h2', '', label), el('span', 'num ach-count', `${items.filter((a) => got.includes(a.id)).length}/${items.length}`));
        const grid = el('div', 'ach-grid');
        for (const a of visible) grid.append(card(a, got.includes(a.id), false));
        sec.append(grid);
        list.append(sec);
      }
      if (!list.childNodes.length) list.append(el('p', 'codex-desc', UI.achNone));
    }
    function card(a: AchievementDef, has: boolean, isNew: boolean) {
      const veiled = a.hidden && !has;
      const c = el('div', has ? 'ach-card got' : 'ach-card');
      const icon = el('span', 'ach-icon');
      icon.innerHTML = has ? ICON_GOT : ICON_LOCKED;
      const b = el('div', 'ach-body');
      b.append(el('p', 'ach-name', veiled ? '???' : a.name), el('p', 'ach-desc', veiled ? UI.achHiddenDesc : a.desc));
      const at = codex.achievementsAt?.[a.id];
      if (has && at) b.append(el('p', 'ach-meta num', `${at.date.slice(0, 10)} · ${UI.nthLife(at.life)}`));
      if (!has) b.append(el('p', 'ach-hint', `${UI.hintLabel} · ${a.hint}`));
      c.append(icon, b);
      if (isNew) c.append(el('span', 'ach-new', 'NEW'));
      return c;
    }
    draw();
    // 이 탭을 본 순간부터 "새로 얻은 업적"은 본 것으로 친다 (홈 타일의 붉은 점이 사라진다)
    if (fresh.length) {
      codex.achievementsSeen = [...got];
      save(data);
    }
  }
}

const ICON_GOT =
  '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3L37 20L20 37L3 20Z" fill="#2a1210" stroke="#e0644f" stroke-width="1.5"/><path d="M20 11l2.6 6.4L29 20l-6.4 2.6L20 29l-2.6-6.4L11 20l6.4-2.6z" fill="#f0d9a8"/></svg>';
const ICON_LOCKED =
  '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3L37 20L20 37L3 20Z" fill="#141110" stroke="#3a3631" stroke-width="1.5"/><path d="M16 16l8 8M24 16l-8 8" stroke="#4a443e" stroke-width="1.5" stroke-linecap="round"/></svg>';

/** 계보: 「물려준 그림자」로 이어 태어난 생들을 한 줄기로 잇는다 (최근 기록 안에서) */
function lineage(history: LifeRecord[]): HTMLElement {
  const sec = el('section', 'codex-section');
  const byId = new Map(history.map((r) => [r.id, r]));
  const childOf = new Map<string, LifeRecord>();
  for (const r of history) if (r.parentId && byId.has(r.parentId)) childOf.set(r.parentId, r);
  // 뿌리: 자식이 있고, 부모가 기록에 없는 생
  const roots = history.filter((r) => childOf.has(r.id) && !(r.parentId && byId.has(r.parentId)));
  sec.append(el('h2', '', `${UI.lineage}  ${roots.length}`));
  if (!roots.length) {
    sec.append(el('p', 'codex-desc', UI.noLineage));
    return sec;
  }
  for (const root of roots.reverse()) {
    const chain: LifeRecord[] = [];
    for (let r: LifeRecord | undefined = root; r && chain.length < 50; r = childOf.get(r.id)) chain.push(r);
    const tree = el('div', 'lineage');
    tree.append(el('h3', 'lineage-head', `${familyOf(root.family)?.name ?? UI.someFamily} · ${UI.generations(chain.length)}`));
    const ol = el('ol', 'lineage-list');
    chain.forEach((r, i) => {
      const li = el('li');
      li.append(
        el('span', 'gen num', `${i + 1}`),
        el('span', 'codex-name', `${r.erased ? UI.erasedName : r.name} · ${UI.lifespan(r.deathAge)}`),
        el('span', 'codex-desc', `${CONTRACTORS[r.contractor].name} · ${ENDINGS[r.ending].name}`),
      );
      ol.append(li);
    });
    tree.append(ol);
    sec.append(tree);
  }
  return sec;
}
