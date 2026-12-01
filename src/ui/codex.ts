// 도감: 칭호·엔딩·계약체 수집 + 생애 기록. 숨은 칭호는 얻기 전까지 "???".
import { ACHIEVEMENTS } from '../content/achievements';
import { CONTRACTORS } from '../content/contractors';
import { ENDINGS } from '../content/endings';
import { EVENTS } from '../content/events';
import { UI } from '../content/strings';
import { TITLES } from '../content/titles';
import { josa } from '../engine/life';
import type { ContractorKind, EndingId } from '../engine/types';
import { familyOf } from '../content/families';
import { cardPanel } from './endingCard';
import { exportSave, importSave, type LifeRecord, type SaveData } from './storage';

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

export function showCodex(root: HTMLElement, data: SaveData, onBack: () => void, onReplay?: (seed: number) => void) {
  const { codex, history } = data;
  root.innerHTML = '';
  const page = el('div', 'codex');
  const header = el('header', 'codex-header');
  const back = el('button', 'btn', UI.back);
  back.onclick = onBack;
  // 기록 옮기기: 브라우저마다 따로 저장되므로 파일로 내보내고 다른 기기에서 불러온다
  const exp = el('button', 'btn', UI.exportSave);
  exp.onclick = () => exportSave(data);
  const imp = el('button', 'btn', UI.importSave);
  imp.onclick = () => importSave({ confirm: UI.importConfirm, invalid: UI.importInvalid }, () => location.reload());
  const tools = el('div', 'codex-tools');
  tools.append(exp, imp, back);
  header.append(el('h1', '', UI.codex), tools);
  page.append(header);

  // 엔딩
  const endingIds = Object.keys(ENDINGS) as EndingId[];
  const endings = section(UI.endings, endingIds.filter((e) => codex.endings.includes(e)).length, endingIds.length);
  const eList = el('ul', 'codex-list');
  for (const id of endingIds) {
    const got = codex.endings.includes(id);
    eList.append(item(got ? ENDINGS[id].name : '???', got ? (ENDINGS[id].choiceText || ENDINGS[id].epitaph).replace(/\{\w+(:[^}]*)?\}/g, '…') : UI.locked, got));
  }
  endings.append(eList);

  // 칭호 (그룹별)
  const titles = section(UI.titles, TITLES.filter((t) => codex.titles.includes(t.id)).length, TITLES.length);
  for (const [group, label] of [['single', UI.titleSingle], ['combo', UI.titleCombo], ['special', UI.titleSpecial]] as const) {
    titles.append(el('h3', '', label));
    const list = el('ul', 'codex-list');
    for (const t of TITLES.filter((x) => x.group === group)) {
      const got = codex.titles.includes(t.id);
      const name = got || !t.hidden ? t.name : '???';
      list.append(item(name, got ? t.desc : UI.locked, got));
    }
    titles.append(list);
  }

  // 계약체
  // 종언은 만나기 전까지 존재 자체를 숨긴다
  const kinds = (Object.keys(CONTRACTORS) as ContractorKind[]).filter((k) => k !== 'calamity' || codex.contractors.includes(k));
  const contractors = section(UI.contractorsMet, kinds.filter((k) => codex.contractors.includes(k)).length, kinds.length);
  const cList = el('ul', 'codex-list');
  for (const k of kinds) {
    const got = codex.contractors.includes(k);
    const c = CONTRACTORS[k];
    cList.append(item(c.name, got ? `${c.nature}. ${josa(c.gives, '을')} 주고 ${josa(c.takes, '을')} 걷는다.` : UI.locked, got));
  }
  contractors.append(cList);

  // 생애 기록
  const lives = section(UI.history, history.length, history.length);
  lives.querySelector('h2')!.textContent = `${UI.history}  ${history.length}`;
  lives.append(el('p', 'codex-desc', UI.eventsSeen(codex.events.length, EVENTS.length)));
  if (!history.length) lives.append(el('p', 'codex-desc', UI.noHistory));
  const hList = el('ul', 'codex-list');
  for (const r of history) {
    const b = el('button', 'history-item');
    b.append(
      el('span', 'codex-name', `${r.erased ? UI.erasedName : r.name} · ${UI.lifespan(r.deathAge)}`),
      el('span', 'codex-desc', `${CONTRACTORS[r.contractor].name} · ${ENDINGS[r.ending].name}${r.titles.length ? ' · ' + r.titles.map((id) => TITLES.find((t) => t.id === id)?.name).join(', ') : ''}`),
    );
    b.onclick = () => {
      root.innerHTML = '';
      const view = el('div', 'codex');
      const acts: [string, () => void, boolean?][] = [[UI.back, () => showCodex(root, data, onBack, onReplay), true]];
      if (onReplay) acts.unshift([UI.replayFate, () => onReplay(Number(r.id))]);
      view.append(cardPanel(r, acts));
      root.append(view);
    };
    const li = el('li');
    li.append(b);
    hList.append(li);
  }
  lives.append(hList);

  // 업적 (숨은 업적은 얻기 전까지 ???)
  const got = codex.achievements ?? [];
  const ach = section(UI.achievements, ACHIEVEMENTS.filter((a) => got.includes(a.id)).length, ACHIEVEMENTS.length);
  const aList = el('ul', 'codex-list');
  for (const a of ACHIEVEMENTS) {
    const has = got.includes(a.id);
    const li = item(has || !a.hidden ? a.name : '???', has || !a.hidden ? a.desc : UI.locked, has);
    if (!has) li.append(el('span', 'codex-hint', `${UI.hintLabel} · ${a.hint}`));
    aList.append(li);
  }
  ach.append(aList);

  page.append(endings, titles, contractors, ach, lineage(history), lives);
  root.append(page);
  back.focus();
}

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
