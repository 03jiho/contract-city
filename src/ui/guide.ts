// 하이델 안내: 도시의 구조(네 구역과 열네 개의 신분), 구역별 삶, 사람들이 계약체를 대하는 법.
// 홈과 출생지 화면에서 연다. here = 지금(혹은 막 태어난) 구역을 강조한다.
import { CITY_INTRO, CONTRACTOR_REGARD, DISTRICT_GUIDE, DISTRICT_ORDER, FACTIONS } from '../content/city';
import { BASIC_KINDS, CONTRACTORS, tieOf } from '../content/contractors';
import { FAMILIES } from '../content/families';
import { RANKS } from '../content/ranks';
import { DISTRICTS, UI } from '../content/strings';
import type { ContractorKind, District } from '../engine/types';
import { strataSvg } from './art';

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

export function showCityGuide(here?: District) {
  const overlay = el('div', 'intro-overlay guide-overlay');
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-label', UI.guideTitle);
  const panel = el('div', 'intro-panel frame guide-panel');
  panel.append(el('p', 'intro-label', UI.guideLabel), el('h2', 'intro-title', UI.guideTitle), el('p', 'intro-text', CITY_INTRO));

  const body = el('div', 'guide-body');
  const map = el('div', 'guide-map strata');
  map.innerHTML = strataSvg();
  const list = el('div', 'guide-list');
  for (const d of DISTRICT_ORDER) {
    const g = DISTRICT_GUIDE[d];
    const card = el('section', d === here ? 'guide-district here' : 'guide-district');
    card.dataset.d = d;
    const head = el('header', 'gd-head');
    head.append(el('span', 'gd-level num', g.level), el('h3', '', DISTRICTS[d]));
    if (d === here) head.append(el('span', 'gd-here', UI.guideHere));
    card.append(head, el('p', 'gd-tag', g.tagline), el('p', 'gd-life', g.life));
    const ranks = el('p', 'gd-ranks');
    ranks.append(el('b', '', UI.guideRanks));
    RANKS.map((r, i) => ({ r, i }))
      .filter(({ r }) => r.district === d)
      .reverse()
      .forEach(({ r, i }) => ranks.append(el('span', 'gd-rank', `${RANKS.length - i}. ${r.name}`)));
    const dl = el('dl', 'gd-facts');
    for (const [k, v] of [[UI.guideWork, g.work], [UI.guideTemper, g.temper], [UI.guideDanger, g.danger]] as const) {
      dl.append(el('dt', '', k), el('dd', '', v));
    }
    const fams = el('div', 'gd-families');
    fams.append(el('b', '', UI.guideFamilies));
    for (const f of FAMILIES[d]) {
      const p = el('p', 'gd-family');
      p.append(el('span', 'gd-fname', f.name), document.createTextNode(` ${f.role}`));
      fams.append(p);
    }
    card.append(ranks, dl, fams);
    list.append(card);
  }
  body.append(map, list);
  panel.append(body);

  // 사람들이 계약체를 대하는 법
  const regard = el('section', 'guide-regard');
  regard.append(el('h3', '', UI.guideRegard));
  const ul = el('ul');
  for (const [k, v] of Object.entries(CONTRACTOR_REGARD) as [ContractorKind, { regard: 'favored' | 'shunned' | 'mixed'; note: string }][]) {
    const li = el('li', `rg-${v.regard}`);
    const others = BASIC_KINDS.filter((o) => o !== k);
    const names = (rel: 'hostile' | 'ally') => others.filter((o) => tieOf(k, o) === rel).map((o) => CONTRACTORS[o].name).join(', ');
    const note = el('span', '', v.note);
    const ties = [names('hostile') && `${UI.guideFoe} ${names('hostile')}`, names('ally') && `${UI.guideAlly} ${names('ally')}`].filter(Boolean).join(' · ');
    if (ties) note.append(el('small', 'rg-ties', ties));
    li.append(el('b', '', CONTRACTORS[k].name), el('span', 'rg-tag', UI.regardTag[v.regard]), note);
    ul.append(li);
  }
  regard.append(ul);
  panel.append(regard);

  // 하이델의 세력: 사건에 자주 나오는 이름들
  const factions = el('section', 'guide-regard guide-factions');
  factions.append(el('h3', '', UI.guideFactions));
  const fl = el('ul');
  for (const f of FACTIONS) {
    const li = el('li');
    li.append(el('b', '', f.name), el('span', '', f.note));
    fl.append(li);
  }
  factions.append(fl);
  panel.append(factions);

  const close = el('button', 'btn primary big intro-enter', UI.guideClose);
  const done = () => {
    overlay.remove();
    document.removeEventListener('keydown', onKey, true);
  };
  close.onclick = done;
  function onKey(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      e.stopPropagation();
      done();
    }
  }
  document.addEventListener('keydown', onKey, true);
  overlay.onclick = (e) => {
    if (e.target === overlay) done();
    e.stopPropagation(); // 출생 연출 화면의 "눌러서 다음"으로 새지 않게
  };
  // 단면도의 띠를 누르면 해당 구역 카드로 스크롤
  map.querySelectorAll<SVGGElement>('.band').forEach((b) => {
    b.toggleAttribute('data-active', b.dataset.d === here);
    b.style.cursor = 'pointer';
    b.addEventListener('click', () => list.querySelector<HTMLElement>(`[data-d="${b.dataset.d}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
  });
  panel.append(close);
  overlay.append(panel);
  document.body.append(overlay);
  close.focus({ preventScroll: true }); // 닫기 버튼은 맨 아래: 포커스 때문에 끝으로 내려가 열리지 않게
}
