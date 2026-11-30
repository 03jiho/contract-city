// 도감: 칭호·엔딩·계약체 수집 + 생애 기록. 숨은 칭호는 얻기 전까지 "???".
import { CONTRACTORS } from '../content/contractors';
import { ENDINGS } from '../content/endings';
import { EVENTS } from '../content/events';
import { UI } from '../content/strings';
import { TITLES } from '../content/titles';
import { josa } from '../engine/life';
import type { ContractorKind, EndingId } from '../engine/types';
import { cardPanel } from './endingCard';
import type { SaveData } from './storage';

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

export function showCodex(root: HTMLElement, data: SaveData, onBack: () => void) {
  const { codex, history } = data;
  root.innerHTML = '';
  const page = el('div', 'codex');
  const header = el('header', 'codex-header');
  const back = el('button', 'btn', UI.back);
  back.onclick = onBack;
  header.append(el('h1', '', UI.codex), back);
  page.append(header);

  // 엔딩
  const endingIds = Object.keys(ENDINGS) as EndingId[];
  const endings = section(UI.endings, endingIds.filter((e) => codex.endings.includes(e)).length, endingIds.length);
  const eList = el('ul', 'codex-list');
  for (const id of endingIds) {
    const got = codex.endings.includes(id);
    eList.append(item(got ? ENDINGS[id].name : '???', got ? ENDINGS[id].choiceText.replace(/\{\w+(:[^}]*)?\}/g, '…') : UI.locked, got));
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
  const kinds = Object.keys(CONTRACTORS) as ContractorKind[];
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
      view.append(cardPanel(r, [[UI.back, () => showCodex(root, data, onBack), true]]));
      root.append(view);
    };
    const li = el('li');
    li.append(b);
    hList.append(li);
  }
  lives.append(hList);

  page.append(endings, titles, contractors, lives);
  root.append(page);
  back.focus();
}
