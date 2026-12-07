// 출생 연출: 태어날 곳(단면도 룰렛 → 거리 실루엣) → 이름 짓기 → 가문 문장 → 계약체의 인 → 게임 시작.
// 클릭 / Space / Enter 로 다음 장면. "건너뛰기"는 바로 게임으로.
import { CONTRACTORS } from '../content/contractors';
import { FAMILIES, STREETS, familyOf } from '../content/families';
import { NAMES } from '../content/names';
import { RANKS } from '../content/ranks';
import { DISTRICTS, UI } from '../content/strings';
import { TIER_LABELS, TRAIT_DEFS } from '../content/traits';
import { ANCIENT_NAME, RISETTE_NAME, ROYAL_NAME, isAncient, isRisette, isRoyal, josa, newLife } from '../engine/life';
import { TRAITS, tierOf } from '../engine/traits';
import type { District, Era, LifeState, NewLifeOpts } from '../engine/types';
import { crestSvg, palmSvg, sigilSvg, skylineSvg, strataSvg, throneBand } from './art';
import { showSpectacle } from './spectacle';
import { play } from './sound';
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
  seed?: number; // 운명 번호로 태어날 때
  daily?: string; // 오늘의 운명이면 그 날짜
  era?: Era; // 비밀 이름의 생을 같은 운명으로 다시 살 때: 천 년 전은 곧장 장부가 깨지고, 왕은 곧장 왕좌로 오른다
  reveal?: boolean; // 두 번째 생: 첫 생에 숨겨 두었던 가문·혈서 장면이 처음 나온다는 한 줄을 붙인다
  first?: boolean; // 처음 사는 생: 태어난 곳 한 줄과 계약체만. 가문·출생 기록·혈서·기질은 살면서 알게 된다
  calamityMissed?: number; // 종언을 만나지 못한 채 지나간 생의 수 (새로 태어날 때만 쓴다)
}

/**
 * 새 생의 운명 번호. 종언을 오래 만나지 못했으면, 종언이 붙는 번호를 골라 줄 확률이 조금씩 오른다.
 * 번호 자체는 원래 규칙(0.4%)으로 종언이 붙는 번호라서, 같은 운명 다시 살기·운명 번호로 태어나기에서도 그대로 다시 나온다.
 */
function freshSeed(missed = 0): number {
  const roll = () => (Math.random() * 2 ** 32) >>> 0;
  const { after, step, max } = BALANCE.calamityPity;
  if (Math.random() >= Math.min(max, Math.max(0, missed - after) * step)) return roll();
  for (let i = 0; i < 20000; i++) {
    const seed = roll();
    if (newLife(seed).contractor.kind === 'calamity') return seed;
  }
  return roll();
}

export function startBirth(root: HTMLElement, onDone: (s: LifeState) => void, bo: BirthOpts = {}) {
  const seed = bo.seed ?? freshSeed(bo.calamityMissed);
  let s = newLife(seed, undefined, bo.life);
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
      sub.textContent = RANKS[s.rank].name; // 높이는 위 줄(구역의 층)이 이미 말로 알려 준다: 숫자는 뺐다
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
      record.hidden = !!bo.first;
      const guideBtn = el('button', 'link-btn place-guide', UI.guideLink);
      guideBtn.onclick = (e) => {
        e.stopPropagation();
        showCityGuide(s.district);
      };
      strata.append(guideBtn); // 단면도 바로 아래: 오른쪽 기록이 길어도 화면 밖으로 밀리지 않는다
      sky.innerHTML = skylineSvg(s.district, seed);
      busy = false;
      hint.hidden = false;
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
    // ✕: 창만 닫고 출생지 화면을 다시 보여 준다. 화면을 누르면 이름 짓기 창이 다시 뜬다
    const close = el('button', 'panel-close', '✕');
    close.type = 'button';
    close.setAttribute('aria-label', UI.guideClose);
    close.onclick = () => {
      panel.remove();
      stage.classList.remove('dimmed');
      hint.hidden = false;
      busy = false;
      step--;
    };
    panel.append(close);
    panel.append(el('p', 'panel-lead', `${DISTRICTS[s.district]}, ${address}. ${UI.childBorn}`));
    const field = el('label', 'register-field');
    field.append(el('span', '', UI.nameLabel));
    const input = el('input');
    input.maxLength = 12;
    input.autocomplete = 'off';
    input.value = s.name;
    field.append(input);
    const preview = el('p', 'name-preview', `${s.name} · ${family.name}`);
    // 이름도 계약이다: 비밀 이름의 앞 글자를 적으면 장부가 떨리고, 다 적으면 멈춘다 (오늘의 운명에서는 비밀 이름이 열리지 않으니 조용하다)
    const baseLore = UI.nameLore[bo.first ? 0 : seed % UI.nameLore.length]; // 첫 생: 해방회 같은 낯선 이름 없이 기본 귀띔만
    const lore = el('p', 'name-lore', baseLore);
    const SECRETS = [
      { name: ANCIENT_NAME, key: 'ancient', lore: UI.nameKnownAncient, cue: 'crack' },
      { name: ROYAL_NAME, key: 'royal', lore: UI.nameKnownRoyal, cue: 'glory' },
      { name: RISETTE_NAME, key: 'risette', lore: UI.nameKnownRisette, cue: 'drip' },
    ] as const;
    let lastHit: (typeof SECRETS)[number] | undefined;
    input.oninput = () => {
      const v = input.value.trim();
      preview.textContent = `${v || '…'} · ${family.name}`;
      // 비밀 이름마다 장부의 반응이 다르다: 하이델은 그을음과 금, 아델리크는 금박, 리세트는 반 박자 늦은 두 번째 글씨
      const exactHit = bo.daily ? undefined : SECRETS.find((x) => x.name === v);
      const nearHit = bo.daily || exactHit || v.length < 2 ? undefined : SECRETS.find((x) => x.name.startsWith(v));
      const hit = exactHit ?? nearHit;
      panel.classList.toggle('stir', !!nearHit);
      panel.classList.toggle('known', !!exactHit);
      if (hit) panel.dataset.secret = hit.key;
      else delete panel.dataset.secret;
      lore.textContent = exactHit ? exactHit.lore : nearHit ? UI.nameStir : baseLore;
      if (exactHit && exactHit !== lastHit) {
        play(exactHit.cue);
        if (exactHit.key === 'risette') setTimeout(() => play('drip'), 260); // 반 박자 늦게 한 번 더
      }
      lastHit = exactHit;
    };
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
    panel.append(field, preview, lore, row);
    panel.onsubmit = (e) => {
      e.preventDefault();
      const typed = input.value.trim();
      s.name = typed || s.name;
      panel.remove();
      stage.classList.remove('dimmed');
      busy = false;
      // 비밀 이름: 이 도시의 이름으로 태어나면 장부가 깨지고 천 년 전으로 떨어진다 (오늘의 운명에서는 열리지 않는다)
      if (typed === ANCIENT_NAME && !bo.daily && !isAncient(s)) {
        s = newLife(seed, ANCIENT_NAME, bo.life);
        if (bo.seed != null) s.flags.push('replayed');
        steps.splice(step, steps.length - step, shatter, ancientLineage, ancientDoom, contract, ancientOath);
      }
      // 비밀 이름: 은화에 새겨진 지금 왕의 이름으로 태어나면 룰렛이 단면도 위로 뚫고 올라가 왕좌에 닿는다
      if (typed === ROYAL_NAME && !bo.daily && !isRoyal(s)) {
        s = newLife(seed, ROYAL_NAME, bo.life);
        if (bo.seed != null) s.flags.push('replayed');
        steps.splice(step, steps.length - step, ascend, royalLineage, royalCrown, contract, oathLore);
      }
      // 비밀 이름: 해방회가 실에 묶어 전하는 이름으로 태어나면 룰렛이 우물 바닥으로 떨어지고, 장부가 백 년을 거슬러 넘어간다
      if (typed === RISETTE_NAME && !bo.daily && !isRisette(s)) {
        s = newLife(seed, RISETTE_NAME, bo.life);
        if (bo.seed != null) s.flags.push('replayed');
        steps.splice(step, steps.length - step, plunge, risetteLineage, risetteMirror, contract, oathLore);
      }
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
    if (bo.reveal) text.append(el('p', 'reveal-note', UI.revealFamily));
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
      ...(bo.first ? [] : [innate()]),
    );
    stage.append(art, text);
    if (step >= steps.length) hint.textContent = UI.birthHintLast; // 첫 생에는 이 장면이 마지막
  }

  // ── 5. 혈서의 내력
  function oathLore() {
    stage.dataset.step = 'oath';
    stage.innerHTML = '';
    const art = el('div', 'emblem palm');
    art.innerHTML = palmSvg(3);
    const text = el('div', 'emblem-text lore');
    if (bo.reveal) text.append(el('p', 'reveal-note', UI.revealOath));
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

  // ── 천 년 전: 룰렛이 다시 돌다가 화면에 금이 가고, 깨져 흩어진다 → "천 년 전 하이델"
  function shatter() {
    busy = true;
    hint.hidden = true;
    stage.dataset.step = 'place';
    // 이름을 짓고 넘어왔으면 방금 본 출생지 화면을 그대로 쓴다 (화면이 끊기지 않게). 다시 살기로 바로 왔으면 새로 그린다
    let strata = stage.querySelector<HTMLElement>('.strata');
    let label = stage.querySelector<HTMLElement>('.birth-label');
    let name = stage.querySelector<HTMLElement>('.place-name');
    if (!strata || !label || !name) {
      stage.innerHTML = '';
      delete stage.dataset.d;
      strata = el('div', 'strata');
      strata.innerHTML = strataSvg();
      const head = el('div', 'place-head');
      label = el('p', 'birth-label num', UI.birthPlace);
      name = el('h1', 'place-name');
      head.append(label, name);
      stage.append(strata, head);
    }
    // 깨진 뒤 나올 그림을 룰렛이 도는 동안 미리 받아 풀어 둔다 (깨지는 순간 디코딩으로 멈추지 않게)
    const pre = new Image();
    pre.src = matchMedia('(orientation: portrait)').matches ? '/bg-ancient-portrait.webp' : '/bg-ancient.webp';
    pre.decode?.().catch(() => {});
    if (!motion) return ancientReveal();
    stage.classList.add('unstable'); // 기록이 지워지고, 구역 그림이 바래며 깜박인다
    name.classList.remove('landed');

    const bands = strata.querySelectorAll<SVGGElement>('.band');
    // 룰렛이 다시 돈다. 느려지지 않고 점점 빨라진다: 멈출 층이 없다
    let t = 500;
    for (let k = 0; k < 22; k++) {
      const d = ORDER[k % 4];
      later(() => {
        bands.forEach((b) => b.toggleAttribute('data-active', b.dataset.d === d));
        name!.textContent = DISTRICTS[d];
      }, t);
      t += Math.max(28, 170 - k * 9);
    }
    t += 380; // 숨 멎는 정적
    // 룰렛이 멈출 자리가 없다: 이름이 바뀌고, 금이 간다
    const layer = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    layer.setAttribute('class', 'crack-layer');
    let ix = 0;
    let iy = 0;
    let W = 0;
    let H = 0;
    later(() => {
      W = wrap.clientWidth;
      H = wrap.clientHeight;
      layer.setAttribute('viewBox', `0 0 ${W} ${H}`);
      bands.forEach((b) => b.removeAttribute('data-active'));
      name!.textContent = ANCIENT_NAME;
      name!.classList.add('glitch');
      const r = name!.getBoundingClientRect();
      const w = wrap.getBoundingClientRect();
      ix = r.left - w.left + Math.min(r.width, 300) / 2;
      iy = r.top - w.top + r.height / 2;
      stage.append(layer);
      crack(layer, ix, iy, W, H, 4, 0.22);
    }, t);
    // 금은 한 번에 화면을 가르지 않는다: 칠 때마다 더 멀리 번진다
    later(() => {
      label!.textContent = UI.ancientCrack;
      crack(layer, ix, iy, W, H, 6, 0.55);
    }, t + 900);
    later(() => crack(layer, ix, iy, W, H, 9, 1.15), t + 1600);
    later(() => breakApart(ix, iy, W, H), t + 2300);
  }

  /** 충격점에서 바깥으로 뻗는 금 n줄 (가지 포함). reach: 화면 대각선 대비 뻗는 길이. 그을 때마다 화면이 흔들린다 */
  function crack(layer: SVGSVGElement, ix: number, iy: number, W: number, H: number, n: number, reach: number) {
    play('crack');
    navigator.vibrate?.(reach < 0.5 ? 40 : 70); // 모바일: 금 갈 때마다 짧게 떨린다
    wrap.classList.remove('shake');
    void wrap.offsetWidth; // 흔들림 애니메이션을 처음부터 다시
    wrap.classList.add('shake');
    const R = Math.hypot(W, H) * reach;
    const svg = 'http://www.w3.org/2000/svg';
    for (let i = 0; i < n; i++) {
      let a = Math.random() * Math.PI * 2;
      let x = ix;
      let y = iy;
      let d = `M${x.toFixed(0)} ${y.toFixed(0)}`;
      const segs = 6 + Math.floor(Math.random() * 5);
      for (let k = 0; k < segs; k++) {
        a += (Math.random() - 0.5) * 0.7;
        const len = (R / segs) * (0.5 + Math.random() * 0.8);
        x += Math.cos(a) * len;
        y += Math.sin(a) * len;
        d += ` L${x.toFixed(0)} ${y.toFixed(0)}`;
        if (Math.random() < 0.3) {
          const b = a + (Math.random() < 0.5 ? 1 : -1) * (0.5 + Math.random() * 0.6);
          const bl = len * (0.6 + Math.random());
          const branch = document.createElementNS(svg, 'path');
          branch.setAttribute('d', `M${x.toFixed(0)} ${y.toFixed(0)} L${(x + Math.cos(b) * bl).toFixed(0)} ${(y + Math.sin(b) * bl).toFixed(0)}`);
          branch.setAttribute('class', 'crack thin');
          layer.append(branch);
        }
      }
      const path = document.createElementNS(svg, 'path');
      path.setAttribute('d', d);
      path.setAttribute('class', 'crack');
      layer.append(path);
    }
  }

  /** 화면을 충격점 둘레의 조각으로 나눠(조각마다 지금 화면을 복제해 잘라 낸다) 바깥으로 날려 보낸다 */
  function breakApart(ix: number, iy: number, W: number, H: number) {
    play('shatter');
    navigator.vibrate?.([140, 60, 260]);
    const R = Math.hypot(W, H) * 1.2;
    const shards = el('div', 'shards');
    // 조각마다 화면 전체를 복제하므로 무거운 것(입자·스카이라인·패널)은 한 번 걷어 낸 사본을 쓴다. 조각 수도 14개 안팎으로
    const snap = stage.cloneNode(true) as HTMLElement;
    // 금 층(전체 화면 SVG)까지 조각마다 다시 그리면 깨지는 순간 프레임이 끊긴다: 조각에는 넣지 않는다 (금을 따라 갈라지는 모양으로 충분)
    snap.querySelectorAll('.pa-fx, .skyline, .place-guide, .birth-panel, .place-record, .crack-layer').forEach((n) => n.remove());
    const angles: number[] = [];
    for (let a = 0; a < Math.PI * 2 - 0.5; a += 0.75 + Math.random() * 0.4) angles.push(a);
    const pt = (a: number, rr: number) => `${(ix + Math.cos(a) * rr).toFixed(0)}px ${(iy + Math.sin(a) * rr).toFixed(0)}px`;
    angles.forEach((a0, i) => {
      const a1 = i === angles.length - 1 ? angles[0] + Math.PI * 2 : angles[i + 1];
      const mid = 90 + Math.random() * 200;
      for (const [r0, r1] of [[0, mid], [mid, R]]) {
        const piece = el('div', 'shard');
        piece.style.clipPath = r0
          ? `polygon(${pt(a0, r0)}, ${pt(a0, r1)}, ${pt(a1, r1)}, ${pt(a1, r0)})`
          : `polygon(${ix.toFixed(0)}px ${iy.toFixed(0)}px, ${pt(a0, r1)}, ${pt(a1, r1)})`;
        piece.append(snap.cloneNode(true));
        const am = (a0 + a1) / 2;
        const fly = (r0 ? 260 : 120) + Math.random() * 260;
        piece.style.setProperty('--tx', `${(Math.cos(am) * fly).toFixed(0)}px`);
        piece.style.setProperty('--ty', `${(Math.sin(am) * fly + 420 + Math.random() * 400).toFixed(0)}px`);
        piece.style.setProperty('--rot', `${((Math.random() - 0.5) * 70).toFixed(0)}deg`);
        piece.style.animationDelay = `${((r0 ? 60 : 0) + Math.random() * 140).toFixed(0)}ms`;
        shards.append(piece);
      }
    });
    const flash = el('div', 'shatter-flash');
    wrap.classList.remove('shake');
    ancientReveal();
    wrap.append(shards, flash);
    later(() => {
      shards.remove();
      flash.remove();
    }, 2400);
  }

  function ancientReveal() {
    stage.dataset.step = 'place';
    stage.innerHTML = '';
    stage.classList.remove('unstable');
    stage.dataset.d = 'ancient';
    const art = el('div', 'place-art');
    art.append(el('div', 'pa-img'), el('div', 'pa-fx'), el('div', 'pa-fx far'));
    const head = el('div', 'place-head ancient-head');
    const record = el('dl', 'place-record');
    for (const [k, v] of [
      [UI.recAddress, UI.ancientAddress],
      [UI.recDate, UI.ancientDate],
    ] as const) record.append(el('dt', '', k), el('dd', '', v));
    head.append(
      el('p', 'birth-label num', UI.ancientLabel),
      el('h1', 'place-name landed ancient-title', UI.ancientPlace),
      el('p', 'place-sub', `${UI.ancientCity} · ${UI.ancientSub}`),
      el('p', 'place-desc', UI.ancientDesc),
      record,
    );
    stage.append(art, head);
    later(() => {
      busy = false;
      hint.hidden = false;
    }, motion ? 1800 : 0);
  }

  function ancientLineage() {
    stage.dataset.step = 'family';
    stage.innerHTML = '';
    hint.hidden = false;
    const art = el('div', 'emblem crest');
    art.innerHTML = crestSvg('candle');
    const text = el('div', 'emblem-text');
    text.append(
      el('p', 'birth-label num', `${UI.family} · ${UI.ancientRank}`),
      el('h1', '', UI.ancientLineage),
      el('p', 'emblem-name', s.name),
      el('p', 'emblem-desc', UI.ancientLineageDesc),
    );
    stage.append(art, text);
  }

  function ancientDoom() {
    busy = true;
    showSpectacle(
      { art: 'calamity', tone: 'doom', label: UI.ancientDoomLabel, title: CONTRACTORS.calamity.name, sub: UI.ancientDoomLine, badge: UI.calamityBadge },
      () => {
        busy = false;
        next();
      },
    );
  }

  function ancientOath() {
    stage.dataset.step = 'oath';
    stage.innerHTML = '';
    const art = el('div', 'emblem palm');
    art.innerHTML = palmSvg(3);
    const text = el('div', 'emblem-text lore');
    text.append(el('p', 'birth-label num', UI.lastWordFull), el('h1', '', UI.oathLoreTitle));
    UI.ancientOathLore.forEach((para, i) => text.append(el('p', i === 1 ? 'emblem-lead quote' : 'emblem-desc', para)));
    stage.append(art, text);
    hint.textContent = UI.birthHintLast;
  }

  let royalArt: HTMLImageElement | null = null;
  // ── 왕: 룰렛이 위로만 치솟다 단면도 꼭대기를 뚫고, 그려지지 않던 열다섯 번째 층 「왕좌」가 나타난다. 종이 울리고 금이 쏟아진다
  function ascend() {
    busy = true;
    hint.hidden = true;
    stage.dataset.step = 'place';
    let strata = stage.querySelector<HTMLElement>('.strata');
    let label = stage.querySelector<HTMLElement>('.birth-label');
    let name = stage.querySelector<HTMLElement>('.place-name');
    let level = stage.querySelector<HTMLElement>('.place-level');
    if (!strata || !label || !name || !level) {
      stage.innerHTML = '';
      delete stage.dataset.d;
      strata = el('div', 'strata');
      strata.innerHTML = strataSvg();
      const head = el('div', 'place-head');
      label = el('p', 'birth-label num', UI.birthPlace);
      level = el('p', 'place-level num');
      name = el('h1', 'place-name');
      head.append(label, level, name);
      stage.append(strata, head);
    }
    const pre = new Image();
    pre.src = matchMedia('(orientation: portrait)').matches ? '/bg-royal-portrait.webp' : '/bg-royal.webp';
    pre.decode?.().catch(() => {});
    royalArt = pre; // 풀어 둔 그림이 버려지지 않게 붙잡아 둔다 (드러나는 순간 다시 디코딩하며 멈추지 않게)
    if (!motion) return royalReveal();
    stage.classList.add('unstable', 'rising'); // 기록이 지워진다 (금빛으로)
    name.classList.remove('landed');
    const bands = strata.querySelectorAll<SVGGElement>('.band');
    const UP: District[] = ['well', 'ash', 'registry', 'gilded'];
    // 룰렛이 아래에서 위로만 훑는다. 바퀴마다 빨라진다: 맨 위에서 멈추지 않는다
    let t = 400;
    for (let k = 0; k < 16; k++) {
      const d = UP[k % 4];
      later(() => {
        bands.forEach((b) => b.toggleAttribute('data-active', b.dataset.d === d));
        name!.textContent = DISTRICTS[d];
      }, t);
      t += Math.max(55, 230 - k * 13);
    }
    // 금빛 회랑에서 멈추는 듯하다가, 한 칸 더 위로
    later(() => {
      bands.forEach((b) => b.removeAttribute('data-active'));
      // 단면도 자체가 위로 넓어지며 첨탑 위에 왕좌가 그려진다 (높이는 그대로: 아래층들이 작아지며 밀려난다)
      const map = strata!.querySelector('svg')!;
      map.style.height = `${map.getBoundingClientRect().height}px`;
      map.setAttribute('viewBox', '0 -172 470 744');
      map.insertAdjacentHTML('beforeend', throneBand(UI.royalFloor, UI.royalFloorLevel.split(' · ').pop()!));
      strata!.classList.add('crowned');
      stage.classList.add('crowned');
      label!.textContent = UI.royalAscend;
      level!.textContent = UI.royalFloorLevel;
      name!.textContent = UI.royalFloor;
      name!.classList.add('landed', 'gilt');
      play('bells');
      navigator.vibrate?.([60, 120, 60, 120, 160]);
      const rain = el('div', 'gold-rain');
      for (let i = 0; i < 36; i++) {
        const g = el('i');
        g.style.cssText = `left:${(Math.random() * 100).toFixed(1)}%;animation-delay:${(Math.random() * 1.6).toFixed(2)}s;animation-duration:${(1.8 + Math.random() * 1.6).toFixed(2)}s;--sx:${(Math.random() * 60 - 30).toFixed(0)}px`;
        rain.append(g);
      }
      wrap.append(rain);
      later(() => rain.remove(), 5200);
    }, t + 260);
    // 승천: 왕좌에서 금빛 기둥이 치솟고, 화면이 아래로 빨려 내려가며(카메라가 위로 날아오른다) 금빛 섬광 속에 왕관이 내려앉는다
    const c = t + 260;
    later(() => {
      const throne = stage.querySelector<SVGElement>('.strata .throne .crown');
      const beam = el('div', 'gold-beam');
      if (throne) {
        const r = throne.getBoundingClientRect();
        const w = wrap.getBoundingClientRect();
        beam.style.left = `${r.left - w.left + r.width / 2}px`;
      }
      wrap.append(beam);
      play('glory');
      navigator.vibrate?.(80);
    }, c + 1300);
    later(() => stage.classList.add('lift'), c + 1900);
    // 금빛 기둥이 옆으로 번져 화면 전체가 빛에 잠기고, 그 빛 속에서 궁전이 내려온다 (왕관·이름은 다음 장 「왕가의 방계」가 보여 준다)
    later(() => {
      const veil = el('div', 'ascend-veil');
      const beam = wrap.querySelector<HTMLElement>('.gold-beam');
      if (beam) veil.style.setProperty('--bx', beam.style.left || '50%');
      wrap.append(veil);
      later(() => beam?.remove(), 700);
    }, c + 2500);
    later(() => {
      royalReveal(true);
      const veil = wrap.querySelector('.ascend-veil');
      veil?.classList.add('out');
      window.setTimeout(() => veil?.remove(), 1800); // later()는 다음 장면에서 지워지므로 직접 건다
    }, c + 3500);
  }

  function royalReveal(descend = false) {
    stage.dataset.step = 'place';
    stage.innerHTML = '';
    stage.classList.remove('unstable', 'rising', 'lift', 'crowned');
    stage.classList.toggle('from-above', descend);
    if (royalArt) stage.dataset.art = royalArt.complete ? 'ready' : 'loading';
    stage.dataset.d = 'royal';
    const art = el('div', 'place-art');
    art.append(el('div', 'pa-img'), el('div', 'pa-fx'), el('div', 'pa-fx far'));
    const head = el('div', 'place-head royal-head');
    const record = el('dl', 'place-record');
    for (const [k, v] of [
      [UI.recAddress, UI.royalAddress],
      [UI.recDate, UI.royalDate],
    ] as const) record.append(el('dt', '', k), el('dd', '', v));
    head.append(
      el('p', 'birth-label num', UI.royalFloorLevel),
      el('h1', 'place-name landed royal-title', UI.royalFloor),
      el('p', 'place-sub', `${UI.royalPlace} · ${UI.royalSub}`),
      el('p', 'place-desc', UI.royalDesc),
      record,
    );
    stage.append(art, head);
    later(() => {
      busy = false;
      hint.hidden = false;
    }, motion ? 1800 : 0);
  }

  function royalLineage() {
    stage.dataset.step = 'family';
    stage.innerHTML = '';
    hint.hidden = false;
    const art = el('div', 'emblem crest royal-crest');
    art.innerHTML = crestSvg('crown');
    const text = el('div', 'emblem-text');
    text.append(
      el('p', 'birth-label num', `${UI.family} · ${UI.royalPrince}`),
      el('h1', '', UI.royalLineage),
      el('p', 'emblem-name', s.name),
      el('p', 'emblem-desc', UI.royalLineageDesc),
      el('p', 'emblem-role', `${UI.familyRole} · ${UI.royalLineageRole}`),
    );
    stage.append(art, text);
  }

  function royalCrown() {
    busy = true;
    showSpectacle({ art: 'coronation', tone: 'glory', label: UI.royalCrownLabel, title: UI.royalCrownTitle, sub: UI.royalCrownLine }, () => {
      busy = false;
      next();
    });
  }

  // ── 리세트: 룰렛이 아래로만 떨어져 우물 바닥에 닿고, 하이델력이 백 년을 거꾸로 돈다. 화면이 우물 속으로 가라앉았다가, 백 년 전의 우물이 떠오른다
  function plunge() {
    busy = true;
    hint.hidden = true;
    stage.dataset.step = 'place';
    let strata = stage.querySelector<HTMLElement>('.strata');
    let label = stage.querySelector<HTMLElement>('.birth-label');
    let name = stage.querySelector<HTMLElement>('.place-name');
    let level = stage.querySelector<HTMLElement>('.place-level');
    if (!strata || !label || !name || !level) {
      stage.innerHTML = '';
      delete stage.dataset.d;
      strata = el('div', 'strata');
      strata.innerHTML = strataSvg();
      const head = el('div', 'place-head');
      label = el('p', 'birth-label num', UI.birthPlace);
      level = el('p', 'place-level num');
      name = el('h1', 'place-name');
      head.append(label, level, name);
      stage.append(strata, head);
    }
    new Image().src = matchMedia('(orientation: portrait)').matches ? '/bg-risette-portrait.webp' : '/bg-risette.webp';
    if (!motion) return risetteReveal();
    stage.classList.add('unstable', 'plunging');
    name.classList.remove('landed');
    const bands = strata.querySelectorAll<SVGGElement>('.band');
    // 위에서 아래로만 훑는다. 바퀴마다 빨라진다
    let t = 300;
    for (let k = 0; k < 12; k++) {
      const d = ORDER[k % 4];
      later(() => {
        bands.forEach((b) => b.toggleAttribute('data-active', b.dataset.d === d));
        name!.textContent = DISTRICTS[d];
      }, t);
      t += Math.max(60, 220 - k * 16);
    }
    // 우물에 닿는다. 물방울 하나
    later(() => {
      bands.forEach((b) => b.toggleAttribute('data-active', b.dataset.d === 'well'));
      name!.textContent = UI.risetteFloor;
      name!.classList.add('landed', 'silver');
      play('drip');
    }, t);
    // 장부가 백 년을 거슬러 넘어간다: 하이델력 1200 → 1100
    const r = t + 600;
    later(() => {
      stage.classList.add('rewind');
      label!.textContent = UI.risetteSink;
      play('mystery');
      navigator.vibrate?.([30, 60, 30, 60, 30]);
    }, r);
    const N = 24;
    for (let k = 0; k <= N; k++) later(() => (level!.textContent = `${UI.risetteYear} ${1200 - Math.round((100 * k) / N)}`), r + 200 + k * 55);
    later(() => (level!.textContent = UI.risetteDate), r + 200 + N * 55 + 350);
    // 화면이 우물 속으로 가라앉고, 어둠이 우물 자리에서 번져 화면을 덮는다
    const c = r + 2100;
    later(() => {
      const well = strata!.querySelector<SVGGElement>('.band[data-d="well"]');
      const veil = el('div', 'well-veil');
      if (well) {
        const b = well.getBoundingClientRect();
        const w = wrap.getBoundingClientRect();
        veil.style.setProperty('--wx', `${b.left - w.left + b.width / 2}px`);
        veil.style.setProperty('--wy', `${b.top - w.top + b.height / 2}px`);
      }
      stage.classList.add('sink');
      wrap.append(veil);
    }, c);
    later(() => {
      risetteReveal(true);
      const veil = wrap.querySelector('.well-veil');
      veil?.classList.add('out');
      window.setTimeout(() => veil?.remove(), 1600); // later()는 다음 장면에서 지워지므로 직접 건다
    }, c + 1100);
  }

  function risetteReveal(rise = false) {
    stage.dataset.step = 'place';
    stage.innerHTML = '';
    stage.classList.remove('unstable', 'plunging', 'rewind', 'sink');
    stage.classList.toggle('from-below', rise);
    stage.dataset.d = 'well';
    stage.dataset.era = 'risette';
    const art = el('div', 'place-art');
    art.append(el('div', 'pa-img'), el('div', 'pa-fx'), el('div', 'pa-fx far'));
    const head = el('div', 'place-head risette-head');
    const record = el('dl', 'place-record');
    for (const [k, v] of [
      [UI.recAddress, UI.risetteAddress],
      [UI.recDate, UI.risetteDate],
    ] as const) record.append(el('dt', '', k), el('dd', '', v));
    head.append(
      el('p', 'birth-label num', UI.risetteLevel),
      el('h1', 'place-name landed risette-title', UI.risetteFloor),
      el('p', 'place-sub', `${UI.risettePlace} · ${UI.risetteSub}`),
      el('p', 'place-desc', UI.risetteDesc),
      record,
    );
    stage.append(art, head);
    later(() => {
      busy = false;
      hint.hidden = false;
    }, motion ? 1600 : 0);
  }

  function risetteLineage() {
    stage.dataset.step = 'family';
    delete stage.dataset.era;
    stage.innerHTML = '';
    hint.hidden = false;
    const art = el('div', 'emblem crest risette-crest');
    art.innerHTML = crestSvg('rope');
    const text = el('div', 'emblem-text');
    text.append(
      el('p', 'birth-label num', `${UI.family} · ${RANKS[s.rank].name}`),
      el('h1', '', UI.risetteLineage),
      el('p', 'emblem-name', s.name),
      el('p', 'emblem-desc', UI.risetteLineageDesc),
      el('p', 'emblem-role', `${UI.familyRole} · ${UI.risetteLineageRole}`),
    );
    stage.append(art, text);
  }

  function risetteMirror() {
    busy = true;
    showSpectacle({ art: 'risette_mirror', tone: 'mystery', label: UI.risetteMirrorLabel, title: UI.risetteMirrorTitle, sub: UI.risetteMirrorLine }, () => {
      busy = false;
      next();
    });
  }

  const isDoom = s.contractor.kind === 'calamity';
  const steps = bo.first
    ? [place, ...(s.rank >= BALANCE.crownRank ? [royal] : []), naming, ...(isDoom ? [doom] : []), contract]
    : [place, ...(s.rank >= BALANCE.crownRank ? [royal] : []), naming, lineage, ...(isDoom ? [doom] : []), contract, oathLore];
  if (bo.era === 'ancient') {
    s = newLife(seed, ANCIENT_NAME, bo.life);
    s.flags.push('replayed');
    steps.splice(0, steps.length, shatter, ancientLineage, ancientDoom, contract, ancientOath);
  } else if (bo.era === 'royal') {
    s = newLife(seed, ROYAL_NAME, bo.life);
    s.flags.push('replayed');
    steps.splice(0, steps.length, ascend, royalLineage, royalCrown, contract, oathLore);
  } else if (bo.era === 'risette') {
    s = newLife(seed, RISETTE_NAME, bo.life);
    s.flags.push('replayed');
    steps.splice(0, steps.length, plunge, risetteLineage, risetteMirror, contract, oathLore);
  }

  function next() {
    if (busy) return;
    timers.splice(0).forEach(clearTimeout);
    if (step >= steps.length) return finish();
    steps[step++]();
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
