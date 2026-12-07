// 생애 진행 상태 머신. DOM 없음 → 브라우저와 Node(테스트·시뮬)가 공유한다.
// 상태는 제자리에서 수정한다(mutate). UI는 매 step 뒤 state.log의 새 항목만 그리면 된다.
import { BALANCE, STAGES } from '../content/balance';
import { BASIC_KINDS, CONTRACTORS, GRADE_NAMES } from '../content/contractors';
import { bondLine, ENDINGS, FINAL_EVENT, LEGACY_LINES, SETTLEMENT_LINES } from '../content/endings';
import { EVENTS, FILLERS } from '../content/events';
import { DISTRICT_TEMPERAMENT, FAMILIES, familyOf } from '../content/families';
import { GUARD_EVENTS } from '../content/guards';
import { THREAD_ENDINGS } from '../content/events/threads';
import { NAMES } from '../content/names';
import { MAX_RANK, RANKS } from '../content/ranks';
import { voiceOf } from '../content/voices';
import { BOND_NAMES, DISTRICTS, TREASURES, UI } from '../content/strings';
import { TIER_LABELS, TRAIT_DEFS } from '../content/traits';
import { affinityFromTraits, bondOf } from './affinity';
import { matches } from './conditions';
import { pick, rand, randInt, weightedPick } from './rng';
import { absentOk, eraOk, inStage, selectEvent } from './select';
import { evaluateTitles } from './titles';
import { applyTraits, TRAITS } from './traits';
import type {
  ContractorKind, Effects, EndingId, Era, EventDef, LifeState, LogKind, NewLifeOpts, StepResult, Traits, VisibleChoice,
} from './types';

const byId = new Map([...EVENTS, ...GUARD_EVENTS, FINAL_EVENT].map((e) => [e.id, e]));
export const eventById = (id: string) => byId.get(id);

// ── 텍스트 치환 ───────────────────────────────────────────────
export const PLACEHOLDERS = ['name', 'contractor', 'district', 'grade', 'treasure', 'family', 'rank', 'friend', 'rival', 'love', 'friendKind', 'rivalKind', 'loveKind', 'bloodGreet', 'bloodBow', 'bloodWhy', 'say', 'pastName', 'pastContractor'];
/** 콘텐츠가 아니라 엔진이 세우는 플래그 (check-content가 참고) */
export const ENGINE_FLAGS = [
  'abandoned', 'treasure_lost', 'omen_seal', 'omen_redmoon', 'omen_void', 'omen_eye',
  'inherited', 'has_past', 'world_ruined', 'world_sealed', 'world_severance', 'world_throne',
  'met_friend', 'met_rival', 'met_love', 'color_returned', 'replayed', 'daily', 'bloodline', 'crowned', 'era_ancient',
  'world_first_pact', 'world_well_eye', 'world_kaldeon', 'era_royal', 'world_kingless',
  'era_risette', 'world_risette_swap', 'world_risette_empty', 'world_risette_hanged',
  ...THREAD_ENDINGS.map((e) => `thread_${e}`),
];

/** 비밀 이름: 이 이름으로 태어나면 천 년 전, 아직 하이델이라 불리지 않던 도시에서 첫 계약자의 생을 산다 */
export const ANCIENT_NAME = '하이델';
export const isAncient = (s: { flags: string[] }) => s.flags.includes('era_ancient');
/** 상단·이어하기에 보이는 신분. 천 년 전에는 신분 대신 그 아이를 부르는 말 */
/** 비밀 이름: 이 이름으로 태어나면 지금의 왕좌, 국왕의 셋째로 태어난다. 왕관은 고삐다 */
export const ROYAL_NAME = '아델리크';
export const isRoyal = (s: { flags: string[] }) => s.flags.includes('era_royal');
/** 비밀 이름: 이 이름으로 태어나면 백 년 전 이름 없는 우물, 해방회를 세운 여자의 생을 산다. 그림자는 도플갱어다 */
export const RISETTE_NAME = '리세트';
export const isRisette = (s: { flags: string[] }) => s.flags.includes('era_risette');
/** 이 결말이 비밀 이름의 생에서 나왔으면 그 시대 (같은 운명 다시 살기는 그 시대로 바로 간다) */
export const endingEra = (id: string): Era | undefined => (id.startsWith('ancient_') ? 'ancient' : id.startsWith('royal_') ? 'royal' : id.startsWith('risette_') ? 'risette' : undefined);
/** 상단·이어하기에 보이는 신분. 천 년 전에는 신분 대신 그 아이를 부르는 말, 왕의 생에서는 왕좌의 자리 */
export const rankName = (s: LifeState) =>
  isAncient(s) ? UI.ancientRank : isRoyal(s) ? (s.flags.includes('ry_crowned') ? UI.royalKing : UI.royalPrince) : isRisette(s) && s.flags.includes('rs_founded') ? UI.risetteLeader : RANKS[s.rank]?.name ?? '';

const JOSA: Record<string, [string, string]> = {
  이: ['이', '가'], 가: ['이', '가'], 은: ['은', '는'], 는: ['은', '는'],
  을: ['을', '를'], 를: ['을', '를'], 과: ['과', '와'], 와: ['과', '와'],
  으로: ['으로', '로'], 로: ['으로', '로'],
  이라는: ['이라는', '라는'], 이라: ['이라', '라'], 이었: ['이었', '였'],
};

/** 이름이 지워진 생: "{name}의 이름"이 문맥에 맞게. 부르거나 아는 문장이면 그 사람 자체를, 아니면(장부·명단·간판) "지워진 이름"을 */
const CALLS = /부르|불렀|불렸|불러|연호|외쳤|알았|알아|기억/;
const erasedNameText = (text: string) =>
  text
    .split(/(?<=[.!?…]["」』]?)(?=\s)/)
    .map((sent) => sent.replace(/\{name\}의 이름(을|를|이|가|은|는|도|만)?/g, (_m, j?: string) => (j && CALLS.test(sent) ? `{name:${j}}` : `지워진 이름${j ?? ''}`)))
    .join('');

/** 받침에 맞춰 조사를 붙인다. josa('엘린','이') → '엘린이' */
export function josa(word: string, j: string): string {
  const pair = JOSA[j];
  if (!pair) return word + j;
  const code = word.charCodeAt(word.length - 1) - 0xac00;
  const batchim = code >= 0 && code <= 11171 ? code % 28 : 0;
  const useFirst = pair[0] === '으로' ? batchim !== 0 && batchim !== 8 : batchim !== 0; // ㄹ받침 + 로
  return word + (useFirst ? pair[0] : pair[1]);
}

export function fill(s: LifeState, text: string): string {
  const values: Record<string, string> = {
    name: s.flags.includes('name_erased') ? UI.erasedName : s.name,
    contractor: CONTRACTORS[s.contractor.kind].name,
    district: DISTRICTS[s.district],
    grade: GRADE_NAMES[s.contractor.grade - 1],
    treasure: s.treasure ? TREASURES[s.treasure] : UI.nothing,
    family: familyOf(s.family)?.name ?? UI.someFamily,
    rank: RANKS[s.rank]?.name ?? '',
    friend: s.npcs?.friend ?? '친구',
    rival: s.npcs?.rival ?? '그 아이',
    love: s.npcs?.love ?? '그 사람',
    bloodGreet: CONTRACTORS[s.contractor.kind].lines.blood?.[0] ?? '"또 너희 집안이군. 얼굴이 닮았어."',
    bloodBow: CONTRACTORS[s.contractor.kind].lines.blood?.[1] ?? '"너희 집안은 예의를 안다."',
    bloodWhy: familyOf(s.family)?.bloodWhy ?? '',
    friendKind: s.npcKinds ? CONTRACTORS[s.npcKinds.friend].name : '그것',
    rivalKind: s.npcKinds ? CONTRACTORS[s.npcKinds.rival].name : '그것',
    loveKind: s.npcKinds ? CONTRACTORS[s.npcKinds.love].name : '그것',
    pastName: s.past?.name ?? '누군가',
    pastContractor: s.past ? CONTRACTORS[s.past.contractor].name : '그것',
  };
  if (s.flags.includes('name_erased')) text = erasedNameText(text);
  return text.replace(/\{(\w+)(?::([^}]+))?\}/g, (m, key: string, j?: string) => {
    if (key === 'say') return (j && voiceOf(j, s.contractor.kind)) || m; // {say:키} = 계약체마다 다른 대사 (content/voices.ts)
    const v = values[key];
    if (v === undefined) return m;
    return j ? josa(v, j) : v;
  });
}

// ── 생애 ─────────────────────────────────────────────────────
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

function log(s: LifeState, kind: LogKind, text: string) {
  s.log.push({ age: s.age, kind, text });
  // 이름 있는 인물은 사건 본문에 처음 나온 뒤부터 분위기 문장에도 나온다 (met_friend 등)
  if ((kind === 'event' || kind === 'result') && s.npcs) {
    for (const [who, n] of Object.entries(s.npcs)) if (text.includes(n) && !s.flags.includes(`met_${who}`)) s.flags.push(`met_${who}`);
  }
}

export function newLife(seed: number, name?: string, opts: NewLifeOpts = {}): LifeState {
  const r = { rng: seed | 0 };
  const traits = Object.fromEntries(TRAITS.map((t) => [t, randInt(r, ...BALANCE.startTrait)])) as Traits;
  // 종언(calamity)은 추첨 대상이 아니다. 아주 드물게 따로 붙는다.
  const rolledKind: ContractorKind = pick(r, BASIC_KINDS);
  // 재능(등급)과 계층은 따로 정해진다. 재능은 소년기 감정식에서야 드러난다.
  const rolledGrade = 1 + (weightedPick(r, BALANCE.gradeWeights.map((_, i) => i), (i) => BALANCE.gradeWeights[i]) ?? 0);
  const calamity = rand(r) < BALANCE.calamityChance;
  const rolledRank = weightedPick(r, RANKS.map((_, i) => i), (i) => RANKS[i].weight) ?? 2;
  // 물려받은 그림자: 부모의 계약체와 계층, 가문을 그대로 잇는다
  const inh = opts.inherit;
  const rank = inh?.rank ?? rolledRank;
  const district = RANKS[rank].district;
  // 같은 계층의 가문, 없으면 같은 구역에서 계층이 가장 가까운 가문
  const near = Math.min(...FAMILIES[district].map((f) => Math.abs(f.rank - rank)));
  const rolledFamily = pick(r, FAMILIES[district].filter((f) => Math.abs(f.rank - rank) === near));
  const family = familyOf(inh?.family) ?? rolledFamily;
  // 핏줄의 계약체: 가문마다 대대로 붙는 그림자가 있다
  const bloodRoll = rand(r);
  const bloodKind = family.bloodline ? pick(r, family.bloodline) : undefined;
  const byBlood = !inh && !calamity && !!bloodKind && bloodRoll < BALANCE.bloodlineChance;
  const kind: ContractorKind = inh?.kind ?? (calamity ? 'calamity' : byBlood ? bloodKind! : rolledKind);
  const grade = kind === 'calamity' ? 6 : rolledGrade;
  // 타고난 기질: 무작위 바탕 + 구역 + 가문 + 계약체 (상쇄 없이 그대로 더한다)
  for (const bias of [DISTRICT_TEMPERAMENT[district], family.traits, CONTRACTORS[kind].innate]) {
    for (const [t, v] of Object.entries(bias)) traits[t as keyof Traits] = clamp(traits[t as keyof Traits] + v!, 0, 100);
  }
  // 히든 이벤트의 징조 (대부분의 생에는 아무것도 없다)
  const omens = Object.entries(BALANCE.omens).filter(([, p]) => rand(r) < p).map(([f]) => f);
  const myName = name?.trim() || pick(r, NAMES);
  // 생애 내내 다시 등장할 세 사람: 소꿉친구, 맞수, 마음이 가는 사람
  // 지난 생의 이름은 피한다 (전생의 이름이 소꿉친구로 나오면 헷갈린다)
  const taken = [myName, opts.past?.name, inh?.pastName];
  const others = NAMES.filter((n) => !taken.includes(n));
  const npcNames: string[] = [];
  while (npcNames.length < 3) {
    const n = pick(r, others);
    if (!npcNames.includes(n)) npcNames.push(n);
  }
  const npcKinds = { friend: pick(r, BASIC_KINDS), rival: pick(r, BASIC_KINDS), love: pick(r, BASIC_KINDS) };
  const flags = [...omens, ...(opts.world ?? [])];
  if (byBlood) flags.push('bloodline');
  if (inh) flags.push('inherited');
  if (opts.past) flags.push('has_past');
  // 천 년 전의 생: 그림자는 처음부터 종언이고, 구역도 가문도 없던 시절이다
  if (myName === ANCIENT_NAME) return ancientLife(seed, r.rng, traits, npcNames);
  // 왕의 생: 열네 계층 맨 위, 국왕의 셋째. 핏줄의 그림자는 신의 잔재다
  if (myName === ROYAL_NAME) return royalLife(seed, r.rng, traits, npcNames, opts.world ?? []);
  // 리세트의 생: 백 년 전 이름 없는 우물. 그림자는 언젠가 자리를 빼앗는다는 도플갱어다
  if (myName === RISETTE_NAME) return risetteLife(seed, r.rng, traits, npcNames, opts.world ?? []);
  const s: LifeState = {
    seed, rng: r.rng,
    name: myName,
    age: 0, stageIndex: 0, slot: 0, fillerDue: 0,
    traits,
    contractor: { kind, grade },
    district,
    rank,
    birthRank: rank,
    rankHistory: [[0, rank]],
    bondHistory: [[0, BALANCE.startAffinity + (inh ? 15 : 0), 0]],
    npcs: { friend: npcNames[0], rival: npcNames[1], love: npcNames[2] },
    npcKinds,
    past: inh ? { name: inh.pastName, contractor: kind, ending: 'inheritance' } : opts.past,
    parentId: inh?.parentId,
    family: family.id,
    treasure: null,
    titles: [], titlesEver: [],
    affinity: BALANCE.startAffinity + (inh ? 15 : 0), dominance: 0,
    lastWords: BALANCE.lastWords, twists: 0,
    toll: 0, losses: [],
    flags, seen: [], pendingNext: null, awaiting: null, exhausted: 0,
    log: [], ending: null,
  };
  log(s, 'stage', STAGES[0].name);
  return s;
}

function ancientLife(seed: number, rng: number, base: Traits, npcNames: string[]): LifeState {
  const traits = { ...base };
  for (const [t, v] of Object.entries(CONTRACTORS.calamity.innate)) traits[t as keyof Traits] = clamp(traits[t as keyof Traits] + v!, 0, 100);
  const s: LifeState = {
    seed, rng,
    name: ANCIENT_NAME,
    age: 0, stageIndex: 0, slot: 0, fillerDue: 0,
    traits,
    contractor: { kind: 'calamity', grade: 6 },
    district: 'well', // 쓰지 않는다 (그 시절엔 구역이 없었다). UI는 era_ancient를 보고 따로 그린다
    rank: 3,
    birthRank: 3,
    bondHistory: [[0, BALANCE.startAffinity, 0]],
    npcs: { friend: npcNames[0], rival: npcNames[1], love: npcNames[2] },
    treasure: null,
    titles: [], titlesEver: [],
    affinity: BALANCE.startAffinity, dominance: 0,
    lastWords: BALANCE.lastWords, twists: 0,
    toll: 0, losses: [],
    flags: ['era_ancient'], seen: [], pendingNext: null, awaiting: null, exhausted: 0,
    log: [], ending: null,
  };
  log(s, 'stage', STAGES[0].name);
  return s;
}

function royalLife(seed: number, rng: number, base: Traits, npcNames: string[], world: string[]): LifeState {
  const traits = { ...base };
  for (const [t, v] of Object.entries({ ...CONTRACTORS.godRemnant.innate, ambition: 8, suspicion: 6 })) traits[t as keyof Traits] = clamp(traits[t as keyof Traits] + v!, 0, 100);
  const s: LifeState = {
    seed, rng,
    name: ROYAL_NAME,
    age: 0, stageIndex: 0, slot: 0, fillerDue: 0,
    traits,
    contractor: { kind: 'godRemnant', grade: 5 },
    district: 'gilded',
    rank: MAX_RANK,
    birthRank: MAX_RANK,
    rankHistory: [[0, MAX_RANK]],
    bondHistory: [[0, BALANCE.startAffinity, 0]],
    npcs: { friend: npcNames[0], rival: npcNames[1], love: npcNames[2] },
    treasure: null,
    titles: [], titlesEver: [],
    affinity: BALANCE.startAffinity, dominance: 0,
    lastWords: BALANCE.lastWords, twists: 0,
    toll: 0, losses: [],
    // 지난 생이 남긴 것(천 년 전의 결말 포함)은 그대로 이어진다: 우물 바닥의 눈이 그것을 기억한다
    flags: ['era_royal', ...world], seen: [], pendingNext: null, awaiting: null, exhausted: 0,
    log: [], ending: null,
  };
  log(s, 'stage', STAGES[0].name);
  return s;
}

function risetteLife(seed: number, rng: number, base: Traits, npcNames: string[], world: string[]): LifeState {
  const traits = { ...base };
  for (const [t, v] of Object.entries({ ...CONTRACTORS.mirror.innate, compassion: 6, impulse: 4 })) traits[t as keyof Traits] = clamp(traits[t as keyof Traits] + v!, 0, 100);
  const s: LifeState = {
    seed, rng,
    name: RISETTE_NAME,
    age: 0, stageIndex: 0, slot: 0, fillerDue: 0,
    traits,
    contractor: { kind: 'mirror', grade: 3 },
    district: 'well',
    rank: 0,
    birthRank: 0,
    rankHistory: [[0, 0]],
    bondHistory: [[0, BALANCE.startAffinity, 0]],
    npcs: { friend: npcNames[0], rival: npcNames[1], love: npcNames[2] },
    treasure: null,
    titles: [], titlesEver: [],
    affinity: BALANCE.startAffinity, dominance: 0,
    lastWords: BALANCE.lastWords, twists: 0,
    toll: 0, losses: [],
    flags: ['era_risette', ...world], seen: [], pendingNext: null, awaiting: null, exhausted: 0,
    log: [], ending: null,
  };
  log(s, 'stage', STAGES[0].name);
  return s;
}

/** 단계 안에서 slot번째 사건이 일어날 대략의 나이 */
const plannedAge = (stage: (typeof STAGES)[number], slot: number) =>
  slot >= stage.slots ? stage.ageMax + 1 : stage.ageMin + Math.floor(((stage.ageMax - stage.ageMin) * slot) / stage.slots);

/** 분위기 한 줄. 한 생에서 같은 문장은 두 번 쓰지 않는다 (다 쓰면 그냥 건너뛴다). */
function pickFiller(s: LifeState) {
  const stage = STAGES[s.stageIndex].id;
  const used = (s.usedFillers ??= []);
  const pool = FILLERS.map((f, i) => ({ f, i })).filter(({ f, i }) => !used.includes(i) && inStage(f.stage, stage) && eraOk(s, f) && matches(s, f.when) && absentOk(s, f));
  if (!pool.length) return null;
  const { f, i } = pick(s, pool);
  used.push(i);
  return f;
}

/** 엔딩 회고: 계층의 여정, 혈서, 가장 아끼던 것, 남긴 흔적 */
export function epilogue(s: LifeState): string[] {
  const out: string[] = [];
  const bornRank = s.birthRank ?? s.rank;
  const born = RANKS[bornRank].name;
  const now = RANKS[s.rank].name;
  if (isAncient(s)) out.push(UI.ancientEpilogue);
  else if (isRoyal(s)) out.push(s.flags.includes('ry_crowned') ? UI.royalEpilogue : UI.royalEpilogueUncrowned);
  else if (isRisette(s)) out.push(s.flags.includes('rs_founded') ? UI.risetteEpilogue : UI.risetteEpilogueUnfounded);
  else if (bornRank === s.rank) {
    out.push(s.rank <= 3 ? `${josa(born, '로')} 태어나, 끝내 그 계단을 벗어나지 못했다.` : `${josa(born, '로')} 태어나, 그 자리를 끝까지 지켰다.`);
  } else out.push(`${josa(born, '로')} 태어나, ${josa(now, '로')} 눈을 감았다.`);
  const used = BALANCE.lastWords - s.lastWords;
  out.push(
    used === 0
      ? '세 줄의 혈서는 한 줄도 쓰이지 않은 채 함께 묻혔다.'
      : `혈서 ${used}줄을 피로 썼다.` + (s.twists ? ` 그중 ${s.twists}번은 계약체의 방식으로 이루어졌다.` : ''),
  );
  if (s.treasure) {
    const t = TREASURES[s.treasure];
    if (s.flags.includes('treasure_guarded')) out.push(`가장 아끼던 ${t}만은 끝까지 지켰다.`);
    else if (s.flags.includes('treasure_lost')) { if (s.treasure !== 'name') out.push(`가장 아끼던 ${josa(t, '은')} 끝내 계약체에게 내주었다.`); }
    else out.push(`가장 아끼던 ${josa(t, '은')} 끝내 빼앗기지 않았다.`);
  }
  for (const [, line] of LEGACY_LINES.filter(([f]) => s.flags.includes(f)).slice(0, 2)) out.push(line);
  return out;
}

/** 정산 결말이면 첫 문단 뒤에 그 생에 맞는 한 줄을 끼운다 (content/endings.ts SETTLEMENT_LINES) */
function withSettlementLine(s: LifeState, id: EndingId, text: string) {
  if (id !== 'settlement') return text;
  const fits = SETTLEMENT_LINES.filter(([when]) => when(s)).map(([, line]) => line);
  if (!fits.length) return text;
  const [first, ...rest] = text.split('\n\n');
  return [first, fits[s.seed % fits.length], ...rest].join('\n\n');
}

function finish(s: LifeState, id: EndingId, early = false): StepResult {
  s.ending = id;
  s.awaiting = null;
  s.guard = null;
  const e = ENDINGS[id];
  const abandoned = s.flags.includes('abandoned'); // 떠난 계약체는 작별 인사를 하러 오지 않는다
  const text = [early ? UI.earlyDeath : '', (abandoned && e.abandonedText) || withSettlementLine(s, id, e.text), epilogue(s).join(' '), id === 'throne' && s.flags.includes('name_erased') ? UI.namelessThrone : e.aftermath, abandoned ? UI.noFarewell : bondLine(s.contractor.kind, bondOf(s))]
    .filter(Boolean)
    .join('\n\n');
  log(s, 'ending', fill(s, text));
  if (!abandoned) log(s, 'voice', fill(s, CONTRACTORS[s.contractor.kind].lines.farewell));
  return 'ending';
}

/** 조기 사망. 종언의 그릇은 죽지 않는다: 비워진 자리에 그것이 들어앉는다 */
const die = (s: LifeState) =>
  isAncient(s) ? finish(s, 'ancient_ruin', true) : isRoyal(s) ? finish(s, 'royal_seal', true) : isRisette(s) ? finish(s, 'risette_hanged', true) : s.contractor.kind === 'calamity' ? finish(s, 'devoured') : finish(s, 'settlement', true);

function lose(s: LifeState, what: string) {
  const text = fill(s, what);
  s.losses.push(text);
  log(s, 'change', `${UI.lost} · ${text}`);
}

/**
 * 대가를 치른다(음수면 덜어낸다).
 * 가장 아끼는 것이 걷힐 때, 대가가 100에 닿을 때: 마지막 한마디가 남아 있으면
 * "지키기" 장면(s.guard)을 끼워 넣고, 없으면 그대로 걷힌다 / 조기 정산.
 */
function payToll(s: LifeState, amount: number): StepResult | null {
  let a = amount;
  if (a > 0 && s.flags.includes('abandoned')) a *= BALANCE.abandonedTollMult;
  if (a > 0 && s.flags.includes('double_burden')) a *= 2;
  s.toll = clamp(s.toll + a, 0, 100);
  const canGuard = s.lastWords > 0 && !s.flags.includes('abandoned'); // 떠난 계약체에게는 "가져가지 마라"고 명령할 수도 없다
  if (s.toll >= 100) {
    if (canGuard) {
      s.guard = 'g_death';
      return null;
    }
    return die(s);
  }
  if (s.toll >= BALANCE.treasureTakenAt && s.treasure && !s.flags.includes('treasure_lost') && !s.flags.includes('treasure_guarded')) {
    if (canGuard) s.guard ??= 'g_treasure';
    else {
      s.flags.push('treasure_lost');
      markNameLoss(s);
      log(s, 'event', fill(s, s.flags.includes('abandoned') ? UI.treasureTakenAlone : UI.treasureTaken));
      lose(s, TREASURES[s.treasure]);
    }
  }
  return null;
}

/** 계약체의 한마디. 이번 생에 이미 한 말은 되풀이하지 않는다. 남은 말이 없으면 침묵. */
function speak(s: LifeState, lines?: string[]) {
  if (s.flags.includes('abandoned')) return; // 떠난 계약체는 말이 없다
  const said = new Set(s.log.filter((l) => l.kind === 'voice').map((l) => l.text));
  const fresh = (lines ?? []).filter((l) => !said.has(fill(s, l)));
  if (fresh.length) log(s, 'voice', fill(s, pick(s, fresh)));
}

/**
 * 관계 단계·칭호 변화를 판정하고 로그에 남긴다.
 * 계약체의 반응 대사 후보를 돌려준다 (칭호 > 관계). 대사는 한 번에 하나만 하게 호출 쪽에서 고른다.
 */
function refresh(s: LifeState, bondBefore = bondOf(s)): string[] | undefined {
  const voice = CONTRACTORS[s.contractor.kind].lines;
  const bond = bondOf(s);
  let bondLines: string[] | undefined;
  let titleLines: string[] | undefined;
  if (bond !== bondBefore) {
    log(s, 'change', `${UI.bond} · ${BOND_NAMES[bondBefore]} → ${BOND_NAMES[bond]}`);
    bondLines = voice.byBond[bond];
  }
  const { gained, lost } = evaluateTitles(s);
  for (const t of lost) {
    log(s, 'title', `${UI.titleLost} · ${t.name}`);
    // 무색에서 벗어나면 떠났던 계약체가 돌아올 기회가 생긴다 (events/talks.ts x_shadow_returns)
    if (t.id === 'colorless' && s.flags.includes('abandoned') && !s.flags.includes('color_returned')) s.flags.push('color_returned');
  }
  for (const t of gained) {
    log(s, 'title', `${UI.titleGained} · ${t.name}`);
    titleLines ??= voice.byTitle[t.id];
    if (t.id === 'colorless' && !s.flags.includes('abandoned') && s.contractor.kind !== 'calamity') { // 종언은 떠나지 않는다: 제 재앙으로 끝날 때까지 묶여 있다
      // 전면 연출 + 바뀐 점 한 줄: 떠난 줄 모르고 지나치지 않게
      log(s, 'omen', ['void', fill(s, UI.abandonedTitle), UI.abandonedSub, 'mystery'].join('|'));
      log(s, 'event', fill(s, UI.abandoned));
      const bye = voice.byTitle.colorless; // 떠나기 전 마지막 한마디. 이후로는 speak()가 침묵한다
      if (bye?.length) log(s, 'voice', fill(s, pick(s, bye)));
      log(s, 'change', UI.abandonedChange);
      s.flags.push('abandoned');
      titleLines = undefined;
    }
  }
  return titleLines ?? bondLines;
}

/** 관계 그래프용: 친밀·주도권이 바뀌었으면 (나이, 친밀, 주도권)을 남긴다. 같은 나이면 덮어쓴다. */
function trackBond(s: LifeState) {
  const h = (s.bondHistory ??= []);
  const last = h[h.length - 1];
  const a = Math.round(s.affinity);
  const d = Math.round(s.dominance);
  if (last && last[1] === a && last[2] === d) return;
  if (last && last[0] === s.age) h[h.length - 1] = [s.age, a, d];
  else h.push([s.age, a, d]);
}

/** 가장 아끼는 것이 '이름'이었고 빼앗겼다면, 이후 서술은 이름이 지워진 생으로 바뀐다. */
const markNameLoss = (s: LifeState) => {
  if (s.treasure === 'name' && s.flags.includes('treasure_lost') && !s.flags.includes('name_erased')) s.flags.push('name_erased');
};

function applyEffects(s: LifeState, fx?: Effects): StepResult {
  if (!fx) return 'continue';
  const bondBefore = bondOf(s);
  const affinityBefore = s.affinity;
  const frozen = s.flags.includes('abandoned'); // 버려진 계약: 친화도가 더는 움직이지 않는다
  if (fx.traits) {
    const delta = Object.fromEntries(
      Object.entries(fx.traits).map(([t, v]) => [t, v! * (v! > 0 ? BALANCE.traitGain : BALANCE.traitLossGain)]),
    ) as Partial<Traits>;
    for (const c of applyTraits(s.traits, delta)) {
      const d = TRAIT_DEFS[c.trait];
      log(s, 'change', `${d.name} · ${TIER_LABELS[c.from]} → ${TIER_LABELS[c.to]}`);
    }
    if (!frozen) s.affinity += affinityFromTraits(s.contractor.kind, delta);
  }
  if (fx.affinity && !frozen) s.affinity += fx.affinity;
  s.affinity = clamp(s.affinity, 0, 100);
  if (fx.dominance) s.dominance = clamp(s.dominance + fx.dominance, -100, 100);
  // 선택이 직접 관계를 움직였으면 기록에 남긴다 (작은 변화는 생략)
  if (fx.affinity && !frozen && Math.abs(fx.affinity) >= 5) log(s, 'change', fx.affinity > 0 ? UI.relCloser : UI.relFarther);
  if (fx.dominance && Math.abs(fx.dominance) >= 5) log(s, 'change', fx.dominance > 0 ? UI.domYou : UI.domIt);
  trackBond(s);
  if (fx.lastWords) s.lastWords = clamp(s.lastWords + fx.lastWords, 0, BALANCE.lastWords);
  if (fx.treasure) s.treasure = fx.treasure;
  for (const f of fx.flags ?? []) if (!s.flags.includes(f)) s.flags.push(f);
  markNameLoss(s);
  if (fx.unflags) s.flags = s.flags.filter((f) => !fx.unflags!.includes(f));
  if (fx.district) s.district = fx.district;
  if (fx.rank || fx.rankAtLeast != null) {
    let next = s.rank + (fx.rank ?? 0);
    if (fx.rankAtLeast != null) next = Math.max(next, fx.rankAtLeast);
    next = clamp(next, 0, MAX_RANK);
    if (next !== s.rank) {
      // 꼭대기 연출은 한 생에 한 번 (내려갔다 다시 올라와도 반복하지 않는다)
      if (next >= BALANCE.crownRank && s.rank < BALANCE.crownRank && !s.flags.includes('crowned')) {
        s.flags.push('crowned');
        log(s, 'omen', `crown|${UI.crownRise}|${RANKS[next].name}|glory`);
      }
      log(s, 'change', `${UI.rank} · ${RANKS[s.rank].name} → ${RANKS[next].name}`);
      (s.rankHistory ??= []).push([s.age, next]);
      s.rank = next;
      if (!fx.district) s.district = RANKS[next].district;
    }
  }
  if (fx.grade && s.contractor.grade < 6) {
    const next = clamp(s.contractor.grade + fx.grade, 1, 5);
    if (next !== s.contractor.grade) {
      log(s, 'change', `${UI.grade} · ${GRADE_NAMES[s.contractor.grade - 1]} → ${GRADE_NAMES[next - 1]}`);
      s.contractor.grade = next;
    }
  }
  if (fx.lose) lose(s, fx.lose);
  if (fx.regain) {
    const i = s.losses.indexOf(fx.regain);
    if (i >= 0) {
      s.losses.splice(i, 1);
      log(s, 'change', `${UI.regained} · ${fx.regain}`);
    }
  }
  // 친화도가 크게 움직이면 계약체가 반응한다
  const moved = s.affinity - affinityBefore;
  const voice = CONTRACTORS[s.contractor.kind].lines;
  const affinityLines =
    Math.abs(moved) >= BALANCE.voiceThreshold && rand(s) < BALANCE.voiceChance ? (moved > 0 ? voice.approve : voice.disapprove) : undefined;
  speak(s, refresh(s, bondBefore) ?? affinityLines); // 한 선택에 계약체의 말은 한 줄만
  if (fx.toll) {
    const r = payToll(s, fx.toll > 0 ? fx.toll * BALANCE.eventTollGain : fx.toll);
    if (r) return r;
  }
  if (fx.ending) return finish(s, fx.ending);
  if (fx.death) return die(s);
  return 'continue';
}

export function visibleChoices(s: LifeState, ev?: EventDef): VisibleChoice[] {
  const e = ev ?? (s.awaiting ? byId.get(s.awaiting) : undefined);
  if (!e?.choices) return [];
  // 떠난 생: 떠난 계약체에게 무언가를 시키는 선택지는 감춘다 (떠난 생을 위한 사건은 제외)
  const gone = s.flags.includes('abandoned') && !e.when?.flags?.includes('abandoned');
  return e.choices
    .map((c, index) => ({ c, index }))
    .filter(({ c }) => matches(s, c.when) && (!c.lastWord || s.lastWords > 0) && (!gone || !mentionsContractor(s, c.text)))
    .map(({ c, index }) => ({
      index,
      text: fill(s, c.text),
      hint: c.hint,
      lastWord: !!c.lastWord,
      risky: !!c.risk,
      traits: c.effects?.traits,
      affinity: c.effects?.affinity,
      dominance: c.effects?.dominance,
      // 결말로 바로 가거나 되돌릴 수 없는 선택: 자동 결정이 고르지 않는다
      final: e.id === FINAL_EVENT.id || !!c.effects?.ending || !!c.effects?.death || /돌아올 수 없|돌이킬 수 없/.test(c.hint ?? ''),
    }));
}

function present(s: LifeState, ev: EventDef): StepResult {
  // 전면 연출 표식: UI가 'omen' 항목을 보면 연출을 띄운다 (그림|제목|부제|분위기)
  if (ev.spectacle) log(s, 'omen', [ev.spectacle.art, fill(s, ev.spectacle.title), fill(s, ev.spectacle.sub ?? ''), ev.spectacle.tone].join('|'));
  if (ev.id === 'y_appraisal') log(s, 'omen', ['appraisal', s.contractor.grade, s.contractor.kind, 'glory'].join('|')); // ui/appraisal.ts
  const body = (s.flags.includes('abandoned') && ev.abandonedText) || ev.text;
  log(s, 'event', fill(s, ev.variants ? body.replace('{variant}', ev.variants[Math.abs(s.seed) % ev.variants.length]) : body));
  const vc = visibleChoices(s, ev);
  if (vc.length) {
    s.awaiting = ev.id;
    // 혈서 선택지가 처음 눈앞에 나왔다(그때 '처음 보는 것' 안내도 뜬다): 이제부터 혈서를 아는 것으로 친다
    if (vc.some((c) => c.lastWord) && !s.flags.includes('oath_known')) s.flags.push('oath_known');
    // 고를 것이 하나뿐이면 멈추지 않고 그대로 간다 (정산·혈서·어긋날 수 있는 선택·돌이킬 수 없는 선택은 멈춘다)
    const only = vc.length === 1 ? vc[0] : null;
    if (only && !ev.hold && ev.id !== FINAL_EVENT.id &&!only.lastWord && !only.final && !only.risky) return choose(s, only.index);
    return 'choice';
  }
  s.pendingNext = ev.next ?? null;
  return applyEffects(s, ev.effects);
}

/** 정산의 날이 오는 나이: 사는 구역 + 가문 - 쓴 혈서마다 oathCut년 */
export function lifespanOf(s: LifeState): number {
  const L = BALANCE.lifespan;
  const used = BALANCE.lastWords - s.lastWords;
  const v = L.base + (L.district[s.district] ?? 0) + (familyOf(s.family)?.lifespanMod ?? 0) - used * L.oathCut;
  return Math.max(clamp(v, L.floor, L.base), s.reprieve ?? 0);
}

/** 떠난 생: 결과 문장 중 떠난 계약체가 나오는 문장만 덜어 낸다 (본문은 select.ts의 absentOk가 거른다) */
const mentionsContractor = (s: LifeState, t: string) =>
  t.includes('{contractor') || t.includes('{say:') || t.includes(CONTRACTORS[s.contractor.kind].name);
function withoutContractor(s: LifeState, text: string): string {
  const gone = (t: string) => mentionsContractor(s, t);
  return text
    .split('\n\n')
    .map((p) => p.split(/(?<=[.!?…]["」』]?)\s+/).filter((t) => !gone(t)).join(' '))
    .filter(Boolean)
    .join('\n\n');
}

/** 세월이 흐를 때 정산 예정 나이를 넘겨 건너뛰지 않게 한다 (종언의 생은 제외) */
function capAge(s: LifeState, before: number) {
  if (s.contractor.kind === 'calamity') return;
  s.age = Math.min(s.age, Math.max(lifespanOf(s), before));
}

/** 한 걸음 진행: filler 한 줄, 단계 전환, 이벤트 하나, 또는 엔딩. */
/** 노년기 문턱의 귀띔: 정산의 날까지 남은 해 동안 무엇을 노릴지 알 수 있게 한다 (무작위 없이 시드로 고른다) */
function elderWhisper(s: LifeState) {
  const choices = (FINAL_EVENT.choices ?? []).filter((c) => c.effects?.ending && c.effects.ending !== 'settlement');
  const open = choices.filter((c) => matches(s, c.when));
  if (open.length) return log(s, 'filler', UI.elderPaths(open.length));
  const hints = choices.map((c) => ENDINGS[c.effects!.ending!].lockedHint).filter((h): h is string => !!h);
  if (hints.length) log(s, 'filler', UI.elderOnly(hints[s.seed % hints.length]));
}

/** 장년기 문턱: 아직 닫힌 결말 하나의 길을 미리 비춘다 (남은 스무 해 동안 걸어 볼 수 있게). 실마리가 있는 생은 꿈이 대신한다 */
function midWhisper(s: LifeState) {
  if (s.flags.some((f) => f.startsWith('thread_'))) return;
  const closed = (FINAL_EVENT.choices ?? []).filter((c) => c.effects?.ending && c.effects.ending !== 'settlement' && !matches(s, c.when));
  const hints = closed.map((c) => ENDINGS[c.effects!.ending!].lockedHint).filter((h): h is string => !!h);
  if (hints.length) log(s, 'filler', UI.midOnly(hints[(s.seed >>> 4) % hints.length]));
}

export function step(s: LifeState): StepResult {
  if (s.ending) return 'ending';
  if (s.awaiting) return 'choice';
  if (s.guard) {
    // 큰 대가가 걷히려는 순간: 마지막 한마디로 지킬지 묻는다
    const g = byId.get(s.guard)!;
    s.guard = null;
    return present(s, g);
  }

  // 수명이 다하면 노년기를 기다리지 않고 정산의 날이 온다
  if (s.contractor.kind !== 'calamity' && s.age >= lifespanOf(s) && s.age < STAGES[STAGES.length - 1].ageMax) { // 종언의 생은 제 재앙으로 끝난다
    if (isRoyal(s) || isRisette(s)) return die(s); // 왕의 생은 왕좌에서, 리세트의 생은 세 줄의 밤 아니면 교수대에서 끝난다
    log(s, 'stage', UI.finalStage);
    log(s, 'event', fill(s, UI.reckoningEarly));
    return present(s, FINAL_EVENT);
  }

  const stage = STAGES[s.stageIndex];
  if (s.fillerDue > 0) {
    s.fillerDue--;
    const f = pickFiller(s);
    if (f) {
      // 사건 사이의 시간을 한 줄들에 고르게 나눈다. 다음 사건의 예정 나이는 넘지 않는다.
      const gap = Math.min(stage.ageMax, plannedAge(stage, s.slot) - 1) - s.age;
      const before = s.age;
      if (gap > 0) s.age += Math.max(1, Math.round(gap / (s.fillerDue + 1)));
      capAge(s, before);
      log(s, 'filler', fill(s, f.text));
      return 'continue';
    }
  }

  if (s.slot >= stage.slots) {
    if (s.stageIndex === STAGES.length - 1) {
      // 노년기 끝: 정산의 날. 조건을 만족한 엔딩만 선택지로 보인다.
      log(s, 'stage', UI.finalStage);
      return present(s, FINAL_EVENT);
    }
    s.stageIndex++;
    s.slot = 0;
    s.age = STAGES[s.stageIndex].ageMin;
    log(s, 'stage', STAGES[s.stageIndex].name);
    speak(s, refresh(s));
    const now = !isAncient(s) && !isRoyal(s) && !isRisette(s);
    if (s.stageIndex === STAGES.length - 1 && now) elderWhisper(s);
    if (STAGES[s.stageIndex].id === 'midlife' && now) midWhisper(s);
    const toll = BALANCE.stageToll[s.stageIndex] * (BALANCE.gradeTollBase + BALANCE.gradeTollStep * s.contractor.grade);
    return payToll(s, toll) ?? 'continue';
  }

  // 슬롯 순서대로 나이가 흐른다. 첫 슬롯은 단계 시작 나이.
  const before = s.age;
  s.age = Math.min(stage.ageMax, Math.max(s.age, plannedAge(stage, s.slot) + (s.slot ? randInt(s, 0, 1) : 0)));
  capAge(s, before);
  s.slot++;

  const ev = selectEvent(s, EVENTS, byId);
  if (!ev) {
    s.exhausted++;
    log(s, 'filler', fill(s, pickFiller(s)?.text ?? UI.timePasses));
    return 'continue';
  }
  s.seen.push(ev.id);
  // 다음 사건까지 세월이 길면 한 줄을 더 넣어, 한 번에 3년 넘게 건너뛰지 않게 한다
  const yearsToNext = Math.min(stage.ageMax, plannedAge(stage, s.slot)) - s.age;
  s.fillerDue = Math.max(randInt(s, ...BALANCE.fillersBetween), Math.ceil(yearsToNext / 3) - 1);
  if (s.age < BALANCE.choiceAgeMin) s.fillerDue = Math.min(s.fillerDue, 1); // 첫 선택(4세) 전 아기 시절은 짧게: 시작이 늘어지지 않게
  return present(s, ev);
}

export function choose(s: LifeState, index: number): StepResult {
  const ev = s.awaiting ? byId.get(s.awaiting) : undefined;
  const c = ev?.choices?.[index];
  if (!ev || !c || !matches(s, c.when) || (c.lastWord && s.lastWords <= 0)) {
    throw new Error(`invalid choice ${index} for ${s.awaiting}`);
  }
  s.awaiting = null;
  // 지키기 장면이 연쇄 사이에 끼어들었으면, 끊기지 않게 원래 이어질 사건을 남겨 둔다
  s.pendingNext = c.next ?? ev.next ?? s.pendingNext ?? null;

  let effects = c.effects;
  let result = c.result;
  let oath: { twisted: boolean; cost: number } | null = null;
  if (c.lastWord) {
    // 혈서: 거역 불가한 명령. 피로 쓰므로 쓸 때마다 대가가 커지고, 해석은 계약체의 몫이다.
    const kind = s.contractor.kind;
    const byKind = c.lastWord.byKind?.[kind];
    log(s, 'choice', `「${UI.lastWord}」 ${fill(s, c.text)}`);
    const nth = BALANCE.lastWords - s.lastWords; // 0, 1, 2번째
    s.lastWords--;
    // "아직은 아니다": 혈서가 수명을 깎아도 물린 죽음이 곧장 돌아오지 않게, 몇 해는 확실히 빌린다
    if (ev.id === 'g_death') s.reprieve = s.age + BALANCE.deathReprieve;
    s.dominance = clamp(s.dominance + BALANCE.lastWordDominance, -100, 100);
    if (!s.flags.includes('abandoned')) s.affinity = clamp(s.affinity + CONTRACTORS[kind].oath.affinity, 0, 100);
    // 종언은 친해지는 상대가 아니다: 명령이 먹히는지는 고삐(주도권)가 정한다
    const lean = kind === 'calamity' ? 50 + s.dominance / 2 : s.affinity;
    const p = BALANCE.twistBase - lean * BALANCE.twistPerAffinity + CONTRACTORS[kind].twistMod;
    const twisted = rand(s) < p;
    if (twisted) {
      s.twists++;
      effects = byKind?.twisted ?? c.lastWord.twisted;
      result = byKind?.twistedResult ?? c.lastWord.twistedResult;
    } else if (byKind?.result) result = byKind.result;
    oath = { twisted, cost: ev.id === 'g_death' ? 0 : (BALANCE.oathToll[nth] ?? 0) }; // 죽음을 물린 혈서의 값은 깎인 수명으로 치른다
  } else {
    log(s, 'choice', fill(s, c.text));
    if (c.risk) {
      const lean = c.risk.by === 'dominance' ? s.dominance / 2 : s.affinity - 50; // 둘 다 -50 ~ 50
      const p = clamp(c.risk.chance - lean * BALANCE.riskPerAffinity, BALANCE.riskMin, BALANCE.riskMax);
      if (rand(s) < p) {
        effects = c.risk.effects;
        result = c.risk.result;
      }
    }
  }
  if (result && s.flags.includes('abandoned')) result = withoutContractor(s, result);
  if (result) log(s, 'result', fill(s, result));
  if (oath) {
    speak(s, oath.twisted ? CONTRACTORS[s.contractor.kind].oath.twist : CONTRACTORS[s.contractor.kind].oath.obey);
    if (!isAncient(s)) log(s, 'change', `${UI.lastWord} · ${UI.bloodPaid(BALANCE.lifespan.oathCut, lifespanOf(s), s.age)}`); // 천 년 전의 끝은 멸망의 날로 정해져 있다
  }
  const r = applyEffects(s, effects);
  if (r !== 'continue' || !oath) return r;
  return payToll(s, oath.cost) ?? 'continue'; // 피의 대가 (죽음에 이르면 남은 혈서로 지킬 수 있다)
}

/** 테스트·시뮬용: 정책 함수로 선택하며 끝까지 진행. maxSteps 초과 = 데드엔드. */
export function runToEnd(
  s: LifeState,
  policy: (choices: VisibleChoice[], s: LifeState) => number,
  maxSteps = 2000,
): LifeState {
  for (let i = 0; i < maxSteps; i++) {
    const r = step(s);
    if (r === 'ending') return s;
    if (r === 'choice') {
      const choices = visibleChoices(s);
      if (choose(s, policy(choices, s)) === 'ending') return s;
    }
  }
  throw new Error(`dead end: seed ${s.seed} exceeded ${maxSteps} steps`);
}
