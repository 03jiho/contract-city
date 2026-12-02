// 출생 연출: 태어날 곳(단면도 룰렛 → 거리 실루엣) → 이름 짓기 → 가문 문장 → 계약체의 인 → 게임 시작.
// 클릭 / Space / Enter 로 다음 장면. "건너뛰기"는 바로 게임으로.
import { CONTRACTORS } from '../content/contractors';
import { FAMILIES, STREETS, familyOf } from '../content/families';
import { NAMES } from '../content/names';
import { RANKS } from '../content/ranks';
import { DISTRICTS, UI } from '../content/strings';
import { TIER_LABELS, TRAIT_DEFS } from '../content/traits';
import { josa, newLife } from '../engine/life';
import { TRAITS, tierOf } from '../engine/traits';
import type { District, LifeState, NewLifeOpts } from '../engine/types';
import { crestSvg, palmSvg, sigilSvg, skylineSvg, strataSvg } from './art';
import { showSpectacle } from './spectacle';
import { showCityGuide } from './guide';
import { DISTRICT_GUIDE } from '../content/city';
import { DISTRICT_TEMPERAMENT } from '../content/families';
import { BALANCE } from '../content/balance';

const ORDER: District[] = ['gilded', 'registry', 'ash', 'well'];
const SEASONS = ['봄', '여름', '가을', '겨울'];

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

export interface BirthOpts {
  life?: NewLifeOpts;
  seed?: number; // 운명 번호로 태어날 때 (윤회의 조각은 쓸 수 없다)
  daily?: string; // 오늘의 운명이면 그 날짜
  rerolls?: number; // 남은 윤회의 조각
  onReroll?: () => void; // 조각을 쓰고 다시 태어나기
}

export function startBirth(root: HTMLElement, onDone: (s: LifeState) => void, bo: BirthOpts = {}) {
  const seed = bo.seed ?? (Math.random() * 2 ** 32) >>> 0;
  const s = newLife(seed, undefined, bo.life);
  if (bo.daily) {
    s.flags.push('daily'); // 오늘의 운명 (업적 '오늘의 운명')
    s.daily = bo.daily;
  } else if (bo.seed != null) s.flags.push('replayed'); // 운명 번호로 다시 태어난 생 (업적 '같은 운명')
  const family = familyOf(s.family) ?? FAMILIES[s.district][0];
  const address = `${STREETS[s.district][seed % 3]} ${(seed % 47) + 3}번지`;
  const dateLine = `하이델력 ${1000 + (seed % 300)}년 · ${SEASONS[(seed >>> 3) % 4]}`;
  const motion = !document.documentElement.classList.contains('no-motion');

  root.innerHTML = '';
  const wrap = el('div', 'birth');
  const stage = el('div', 'birth-stage');
  const skip = el('button', 'btn ghost birth-skip', UI.skip);
  const hint = el('p', 'birth-hint', UI.birthHint);
  wrap.append(stage, skip, hint);
  root.append(wrap);

  let step = 0;
  let busy = false; // 룰렛 중이거나 이름 입력 중이면 클릭으로 넘기지 않는다
  const timers: number[] = [];
  const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));

  // ── 1. 태어날 곳
  function place() {
    stage.dataset.step = 'place';
    stage.innerHTML = '';
    new Image().src = `/bg-${s.district}.webp`; // 룰렛이 도는 동안 미리 받아 둔다 (style.css의 구역 배경)
    const strata = el('div', 'strata');
    strata.innerHTML = strataSvg();
    const head = el('div', 'place-head');
    const label = el('p', 'birth-label num', UI.birthPlace);
    const name = el('h1', 'place-name');
    const level = el('p', 'place-level num');
    const sub = el('p', 'place-sub');
    const desc = el('p', 'place-desc');
    const record = el('dl', 'place-record');
    record.hidden = true;
    head.append(label, level, name, sub, desc, record);
    const sky = el('div', 'skyline');
    // 구역 그림 (착지하면 data-d로 나타난다) + 날씨 입자 + 마우스를 따라 살짝 움직이는 시차
    const art = el('div', 'place-art');
    art.append(el('div', 'pa-img'), el('div', 'pa-fx'), el('div', 'pa-fx far'));
    stage.append(art, strata, head, sky);
    stage.onpointermove = (e) => {
      const r = stage.getBoundingClientRect();
      art.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      art.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    };

    const bands = strata.querySelectorAll<SVGGElement>('.band');
    const highlight = (d: District) => {
      bands.forEach((b) => b.toggleAttribute('data-active', b.dataset.d === d));
      name.textContent = DISTRICTS[d];
    };
    const land = () => {
      highlight(s.district);
      name.classList.add('landed');
      stage.dataset.d = s.district; // 구역마다 다른 빛깔
      const g = DISTRICT_GUIDE[s.district];
      level.textContent = `${g.level} · ${g.tagline}`;
      sub.textContent = `${RANKS[s.rank].name} · ${UI.rankOf(RANKS.length - s.rank, RANKS.length)}`;
      desc.textContent = RANKS[s.rank].desc;
      // 출생 기록: 주소·날짜·이곳의 삶·사람들의 기질
      record.innerHTML = '';
      const temper = Object.entries(DISTRICT_TEMPERAMENT[s.district])
        .map(([t, v]) => `${TRAIT_DEFS[t as keyof typeof TRAIT_DEFS].name}${v! > 0 ? '↑' : '↓'}`)
        .join(' ');
      for (const [k, v] of [
        [UI.recAddress, `${DISTRICTS[s.district]}, ${address}`],
        [UI.recDate, dateLine],
        [UI.recLife, g.life],
        [UI.recWork, g.work],
        [UI.recTemper, `${g.temper} (${temper})`],
      ] as const) record.append(el('dt', '', k), el('dd', '', v));
      record.hidden = false;
      const guideBtn = el('button', 'link-btn place-guide', UI.guideLink);
      guideBtn.onclick = (e) => {
        e.stopPropagation();
        showCityGuide(s.district);
      };
      head.append(guideBtn);
      sky.innerHTML = skylineSvg(s.district, seed);
      busy = false;
      hint.hidden = false;
      // 윤회의 조각: 엔딩을 처음 볼 때마다 하나씩 생긴다. 쓰면 다시 태어난다 (물려받은 생에서는 불가)
      if ((bo.rerolls ?? 0) > 0 && bo.onReroll && !bo.life?.inherit && bo.seed == null) {
        const btn = el('button', 'btn reroll-birth', UI.rerollBirth(bo.rerolls!));
        btn.onclick = (e) => {
          e.stopPropagation();
          finishSilently();
          bo.onReroll!();
        };
        head.append(btn);
      }
    };

    if (!motion) return land();
    // 룰렛: 단면도를 위아래로 훑다가 점점 느려지며 태어날 층에 멈춘다
    busy = true;
    hint.hidden = true;
    const target = ORDER.indexOf(s.district);
    const total = 9 + target; // 두 바퀴 돌고, 마지막 칸(8 + target)이 target 층이 되도록
    let t = 0;
    let delay = 120;
    for (let k = 0; k < total; k++) {
      const d = ORDER[k % 4];
      later(() => highlight(d), t);
      t += delay;
      delay *= 1.14;
    }
    later(land, t);
  }

  // ── 2. 이름
  function naming() {
    busy = true;
    hint.hidden = true;
    stage.classList.add('dimmed');
    const panel = el('form', 'birth-panel name-panel');
    panel.append(el('p', 'panel-lead', `${DISTRICTS[s.district]}, ${address}. ${UI.childBorn}`));
    const field = el('label', 'register-field');
    field.append(el('span', '', UI.nameLabel));
    const input = el('input');
    input.maxLength = 12;
    input.autocomplete = 'off';
    input.value = s.name;
    field.append(input);
    const preview = el('p', 'name-preview', `${s.name} · ${family.name}`);
    input.oninput = () => (preview.textContent = `${input.value.trim() || '…'} · ${family.name}`);
    const row = el('div', 'panel-row');
    const reroll = el('button', 'btn', UI.reroll);
    reroll.type = 'button';
    reroll.onclick = () => {
      input.value = NAMES[Math.floor(Math.random() * NAMES.length)];
      input.dispatchEvent(new Event('input'));
    };
    const ok = el('button', 'btn primary', UI.thisName);
    ok.type = 'submit';
    row.append(reroll, ok);
    panel.append(field, preview, row);
    panel.onsubmit = (e) => {
      e.preventDefault();
      s.name = input.value.trim() || s.name;
      panel.remove();
      stage.classList.remove('dimmed');
      busy = false;
      next();
    };
    stage.append(panel);
    input.focus();
    input.select();
  }

  // ── 3. 가문
  function lineage() {
    stage.dataset.step = 'family';
    stage.innerHTML = '';
    hint.hidden = false;
    const art = el('div', 'emblem crest');
    art.innerHTML = crestSvg(family.crest);
    const text = el('div', 'emblem-text');
    text.append(
      el('p', 'birth-label num', `${UI.family} · ${RANKS[s.rank].name}`),
      el('h1', '', family.name),
      el('p', 'emblem-name', s.name),
      el('p', 'emblem-desc', family.desc),
      el('p', 'emblem-role', `${UI.familyRole} · ${family.role}`),
      ...(family.bloodline ? [el('p', 'emblem-blood', `${UI.familyBlood(family.bloodline.map((k) => CONTRACTORS[k].name).join('·'))}. ${family.bloodWhy}`)] : []),
    );
    stage.append(art, text);
  }

  // ── 4. 계약체
  function contract() {
    stage.dataset.step = 'contract';
    stage.innerHTML = '';
    stage.classList.toggle('doom', s.contractor.kind === 'calamity');
    const c = CONTRACTORS[s.contractor.kind];
    const art = el('div', 'emblem sigil');
    art.innerHTML = sigilSvg(s.contractor.kind);
    const text = el('div', 'emblem-text');
    text.append(
      el('p', 'birth-label num', UI.contractor),
      el('p', 'emblem-lead', UI.twoShadows),
      el('h1', '', c.name),
      el('p', 'emblem-desc', `${c.nature}. ${josa(c.gives, '을')} 주고, ${josa(c.takes, '을')} 대가로 가져간다.`),
      ...(c.about ? [el('p', 'emblem-about', c.about)] : []),
      innate(),
    );
    stage.append(art, text);
  }

  // ── 5. 혈서의 내력
  function oathLore() {
    stage.dataset.step = 'oath';
    stage.innerHTML = '';
    const art = el('div', 'emblem palm');
    art.innerHTML = palmSvg(3);
    const text = el('div', 'emblem-text lore');
    text.append(el('p', 'birth-label num', UI.lastWordFull), el('h1', '', UI.oathLoreTitle));
    UI.oathLore.forEach((para, i) => text.append(el('p', i === 1 ? 'emblem-lead quote' : 'emblem-desc', para)));
    stage.append(art, text);
    hint.textContent = UI.birthHintLast;
  }

  /** 타고난 기질: 구역·가문·계약체가 기울인 시작 성향 */
  function innate() {
    const box = el('div', 'innate');
    box.append(el('p', 'birth-label num', UI.innate));
    const grid = el('ul', 'innate-grid');
    for (const t of TRAITS) {
      const tier = tierOf(s.traits[t]);
      const li = el('li', `t${tier}`);
      const head = el('span', 'mh');
      head.append(el('span', 'k', TRAIT_DEFS[t].name), el('span', 'lv', TIER_LABELS[tier]));
      const bar = el('span', 'bar');
      const fill = el('span', 'fill');
      fill.style.width = `${s.traits[t]}%`;
      bar.append(fill);
      li.append(head, bar);
      grid.append(li);
    }
    box.append(grid);
    return box;
  }

  // ── 왕가·대가문 탄생: 드물게, 금빛으로
  function royal() {
    busy = true;
    showSpectacle(
      { art: 'crown', tone: 'glory', label: UI.royalLabel, title: RANKS[s.rank].name, sub: UI.royalLine },
      () => {
        busy = false;
        next();
      },
    );
  }

  // ── 규격 외 계약체 '종언': 계약체 장면 직전에 하늘이 갈라진다
  function doom() {
    busy = true;
    showSpectacle(
      { art: 'calamity', tone: 'doom', label: UI.calamityLabel, title: CONTRACTORS.calamity.name, sub: UI.calamityLine, badge: UI.calamityBadge },
      () => {
        busy = false;
        next();
      },
    );
  }

  const isDoom = s.contractor.kind === 'calamity';
  const steps = [place, ...(s.rank >= BALANCE.crownRank ? [royal] : []), naming, lineage, ...(isDoom ? [doom] : []), contract, oathLore];

  function next() {
    if (busy) return;
    timers.splice(0).forEach(clearTimeout);
    if (step >= steps.length) return finish();
    steps[step++]();
  }

  function finishSilently() {
    timers.splice(0).forEach(clearTimeout);
    document.removeEventListener('keydown', onKey);
  }

  function finish() {
    timers.splice(0).forEach(clearTimeout);
    document.removeEventListener('keydown', onKey);
    onDone(s);
  }

  function onKey(e: KeyboardEvent) {
    if (e.target instanceof HTMLInputElement) return;
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      next();
    } else if (e.key === 'Escape') finish();
  }

  wrap.onclick = (e) => {
    if ((e.target as HTMLElement).closest('button, input, form')) return;
    next();
  };
  skip.onclick = () => {
    busy = false;
    finish();
  };
  document.addEventListener('keydown', onKey);
  next();
}
