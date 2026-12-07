// localStorage 저장. 키 하나에 JSON 하나.
// 저장 형식이 바뀌면 VERSION을 올리고 migrate()에 변환을 추가한다.
import { ACHIEVEMENTS } from '../content/achievements';
import { OLD_RANK_MAP } from '../content/ranks';
import { lifeSummary } from '../content/summary';
import { BASIC_KINDS } from '../content/contractors';
import { SECRET_IDS } from '../content/events/secrets';
import { THREAD_ENDINGS } from '../content/events/threads';
import { bondOf } from '../engine/affinity';
import type { BondStage, ContractorKind, EndingId, LifeState, LogKind, Traits } from '../engine/types';

const KEY = 'contract-city:v1';
const VERSION = 1;
const HISTORY_MAX = 50;
const STORY_KEEP = 10; // 본문은 생 하나에 수십 KB라, 최근 생에만 남겨 저장 공간을 아낀다
const STORY_KINDS: LogKind[] = ['stage', 'event', 'choice', 'result', 'voice', 'filler', 'ending'];

/** 끝난 생애 하나. 엔딩 카드와 생애 기록에 쓰인다. */
export interface LifeRecord {
  id: string; // 시드
  date: string; // ISO 8601
  name: string;
  erased: boolean;
  contractor: ContractorKind;
  grade: number;
  deathAge: number;
  ending: EndingId;
  traits: Traits;
  titles: string[]; // 마지막에 지닌 칭호
  bond: BondStage;
  losses: number;
  rank?: number; // 마지막 계층 (이전 기록에는 없음)
  family?: string;
  rankHistory?: [number, number][]; // 생애 그래프
  parentId?: string; // 이 생을 물려준 부모 생애의 id (계보)
  bondHistory?: [number, number, number][]; // 관계 그래프 (나이, 친밀, 주도권)
  achievements?: string[]; // 이 생에서 처음 얻은 업적
  daily?: string; // 오늘의 운명으로 산 생이면 그 날짜 (YYYY-MM-DD)
  summary?: [string, string][]; // 이 생에서 일어난 일 (content/summary.ts, 이전 기록에는 없음)
  story?: [LogKind, string][]; // 다시 읽기용 본문 (최근 STORY_KEEP개 생에만 남긴다)
  worldLeft?: string; // 이 생으로 도시에 새로 남은 것 (world_*)
  thread?: EndingId; // 이 생이 다음 생에 넘긴 실마리
}

/** 여러 생에 걸쳐 모은 것 (도감) */
export interface Codex {
  titles: string[];
  endings: string[];
  events: string[];
  contractors: string[];
  achievements: string[];
  achievementsSeen: string[]; // 업적 탭에서 이미 본 업적 (나머지는 NEW)
  achievementsAt: Record<string, { date: string; life: number; seed?: number }>; // 언제, 몇 번째 생에서 얻었나 (seed: 생 도중에 얻었으면 그 생)
}

export interface Settings {
  speed: number; // 1 | 2 | 4 | 8
  autoDecide: boolean; // 선택지에서 잠시 뒤 무작위로 고름 (마지막 한마디 제외)
  sound: boolean; // false = 음소거
  musicVolume: number; // 배경음 0~1
  sfxVolume: number; // 효과음 0~1
  fontScale: number; // 글자 크기 배율 (0.9 / 1 / 1.15 / 1.3)
  introSeen: boolean; // 이 도시의 이야기와 규칙을 한 번 보았는가
  tips?: string[]; // 이미 보여 준 '처음 보는 것' 안내
  readSpeed?: number; // 글자당 읽는 시간 배율 (0.6 / 1 / 1.5). 나이 흐름과 따로
}

export interface SaveData {
  version: number;
  settings: Settings;
  current: LifeState | null; // 진행 중인 생애 (이벤트마다 자동 저장)
  codex: Codex;
  history: LifeRecord[]; // 최근 생애가 앞
  /** 다회차: 도시에 누적된 상태(world_*), 지난 생 (fragmentsSpent는 옛 저장 호환용, 더는 쓰지 않음) */
  meta: { world: string[]; lastLife?: { name: string; contractor: ContractorKind; ending: EndingId }; fragmentsSpent: number; ranks?: number; thread?: EndingId };
}

const defaults = (): SaveData => ({
  version: VERSION,
  settings: {
    speed: 1,
    autoDecide: false,
    sound: true,
    musicVolume: 0.5,
    sfxVolume: 0.8,
    fontScale: 1,
    introSeen: false,
  },
  current: null,
  codex: { titles: [], endings: [], events: [], contractors: [], achievements: [], achievementsSeen: [], achievementsAt: {} },
  history: [],
  meta: { world: [], fragmentsSpent: 0, ranks: 14 },
});

/** 계층이 10단계였던 저장: 기록 속 계층 번호를 14단계로 옮긴다 */
function remapRanks(raw: Partial<SaveData>) {
  const m = (r: number) => OLD_RANK_MAP[r] ?? r;
  for (const h of raw.history ?? []) {
    if (h.rank != null) h.rank = m(h.rank);
    h.rankHistory = h.rankHistory?.map(([a, r]) => [a, m(r)]);
  }
  const c = raw.current;
  if (c && typeof c.rank === 'number') {
    c.rank = m(c.rank);
    if (c.birthRank != null) c.birthRank = m(c.birthRank);
    c.rankHistory = c.rankHistory?.map(([a, r]) => [a, m(r)]);
  }
}

function migrate(raw: Partial<SaveData>): SaveData {
  const base = defaults();
  if (raw.version !== VERSION) return base; // 아직 이전 버전 없음. 생기면 여기서 변환
  if (raw.meta?.ranks !== 14) remapRanks(raw);
  return {
    version: VERSION,
    settings: { ...base.settings, ...raw.settings },
    // 엔진 필드가 바뀌어 깨진 저장은 버린다 (진행 중인 한 판만 잃음)
    current: raw.current && Array.isArray(raw.current.log) && raw.current.traits && typeof raw.current.rank === 'number' ? raw.current : null,
    codex: { ...base.codex, ...raw.codex }, // M5 이전 저장에는 없음 → 빈 도감
    history: Array.isArray(raw.history) ? raw.history : [],
    meta: { ...base.meta, ...raw.meta, ranks: 14 },
  };
}

/** 끝난 생애를 도감과 기록에 남긴다. 같은 생애를 두 번 기록하지 않는다. */
export function recordLife(data: SaveData, s: LifeState): LifeRecord {
  const id = String(s.seed);
  const existing = data.history.find((h) => h.id === id);
  if (existing) return existing;
  const rec: LifeRecord = {
    id,
    date: new Date().toISOString(),
    name: s.name,
    erased: s.flags.includes('name_erased'),
    contractor: s.contractor.kind,
    grade: s.contractor.grade,
    deathAge: s.age,
    ending: s.ending!,
    traits: { ...s.traits },
    titles: [...s.titles],
    bond: bondOf(s),
    losses: s.losses.length,
    rank: s.flags.includes('era_ancient') ? undefined : s.rank, // 천 년 전에는 신분이 없다
    family: s.family,
    rankHistory: s.rankHistory ? [...s.rankHistory, [s.age, s.rank]] : undefined,
    parentId: s.parentId,
    daily: s.daily,
    summary: lifeSummary(s),
    story: s.log.filter((e) => STORY_KINDS.includes(e.kind)).map((e) => [e.kind, e.text]),
    bondHistory: s.bondHistory ? [...s.bondHistory, [s.age, Math.round(s.affinity), Math.round(s.dominance)]] : undefined,
  };
  const add = (arr: string[], items: string[]) => {
    for (const i of items) if (!arr.includes(i)) arr.push(i);
  };
  add(data.codex.titles, s.titlesEver);
  add(data.codex.endings, [rec.ending]);
  add(data.codex.events, s.seen);
  add(data.codex.contractors, [rec.contractor]);
  // 업적: 이번 생으로 처음 얻은 것만 기록에 붙인다 (엔딩 카드에 "새 업적"으로 보인다)
  let depth = 1;
  for (let p = rec.parentId; p && depth < 99; depth++) p = data.history.find((h) => h.id === p)?.parentId;
  const days = new Set([rec.daily, ...data.history.map((h) => h.daily)].filter((d): d is string => !!d));
  const ctx = { s, endingsSeen: data.codex.endings, contractorsMet: data.codex.contractors, lineageDepth: depth, eventsSeen: data.codex.events, dailyStreak: rec.daily ? dailyStreak(days, rec.daily) : 0 };
  const fresh = ACHIEVEMENTS.filter((a) => !data.codex.achievements.includes(a.id) && a.test(ctx)).map((a) => a.id);
  add(data.codex.achievements, fresh);
  for (const id of fresh) data.codex.achievementsAt[id] = { date: rec.date, life: data.history.length + 1 };
  // 엔딩 카드의 '새로 얻은 업적': 생 도중에 바로 얻은 것까지
  const midLife = Object.entries(data.codex.achievementsAt).filter(([id, at]) => at.seed === s.seed && !fresh.includes(id)).map(([id]) => id);
  if (midLife.length + fresh.length) rec.achievements = [...midLife, ...fresh];
  data.history = [rec, ...data.history].slice(0, HISTORY_MAX);
  data.history.forEach((h, i) => i >= STORY_KEEP && delete h.story);
  // 도시에 남는 것: 다음 생들의 하이델이 달라진다
  const leaves: Partial<Record<EndingId, string>> = { ruin: 'world_ruined', savior: 'world_sealed', severance: 'world_severance', throne: 'world_throne', royal_last: 'world_kingless', risette_swap: 'world_risette_swap', risette_empty: 'world_risette_empty', risette_hanged: 'world_risette_hanged', dominion: 'world_throne', rampage: 'world_ruined', calamity_seal: 'world_sealed', conquest: 'world_throne', ancient_first: 'world_first_pact', ancient_well: 'world_well_eye', ancient_ruin: 'world_kaldeon' };
  const w = leaves[rec.ending];
  if (w && !data.meta.world.includes(w)) {
    data.meta.world.push(w);
    rec.worldLeft = w;
  }
  // 실마리: 아직 닿지 못한 결말 하나를 다음 생의 꿈으로 넘긴다
  const unseen = THREAD_ENDINGS.filter((e) => !data.codex.endings.includes(e));
  data.meta.thread = rec.thread = unseen.length ? unseen[s.seed % unseen.length] : undefined;
  data.meta.lastLife = { name: rec.erased ? '이름 없는 자' : rec.name, contractor: rec.contractor, ending: rec.ending };
  return rec;
}

export function load(): SaveData {
  try {
    const text = localStorage.getItem(KEY);
    return text ? backfill(migrate(JSON.parse(text))) : defaults();
  } catch {
    return defaults(); // 손상된 JSON, 저장소 접근 불가(사생활 모드 등)
  }
}

/** 생 도중 판정: live 업적 중 조건을 채운 것을 바로 얻는다. 새로 얻은 id를 돌려준다 (저장은 부르는 쪽에서) */
export function unlockLive(data: SaveData, s: LifeState): string[] {
  const ctx = {
    s,
    endingsSeen: data.codex.endings,
    contractorsMet: [...new Set([...data.codex.contractors, s.contractor.kind])],
    lineageDepth: 1,
    eventsSeen: [...new Set([...data.codex.events, ...s.seen])],
    dailyStreak: 0,
  };
  const fresh = ACHIEVEMENTS.filter((a) => a.live && !data.codex.achievements.includes(a.id) && a.test(ctx)).map((a) => a.id);
  const date = new Date().toISOString();
  data.codex.achievements.push(...fresh);
  for (const id of fresh) data.codex.achievementsAt[id] = { date, life: data.history.length + 1, seed: s.seed };
  return fresh;
}

/** 업적이 생기기 전에 쌓인 기록으로도 얻을 수 있는 업적은 불러올 때 채워 준다 */
function backfill(data: SaveData): SaveData {
  const got = data.codex.achievements;
  const give = (id: string, ok: boolean) => ok && !got.includes(id) && got.push(id);
  give('first_ledger', data.history.length > 0);
  give('five_shadows', ['demon', 'wraith', 'spirit', 'godRemnant', 'hungry'].every((k) => data.codex.contractors.includes(k)));
  give('nine_shadows', BASIC_KINDS.every((k) => data.codex.contractors.includes(k)));
  give('collector', data.codex.endings.length >= 8);
  give('nine_secrets', SECRET_IDS.every((id) => data.codex.events.includes(id)));
  return data;
}

/** 기록 내보내기: 저장 전체를 JSON 파일로 내려받는다 (다른 기기·브라우저로 옮길 때) */
export function exportSave(data: SaveData) {
  const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `contract-city-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/**
 * 기록 불러오기: 내보낸 파일을 골라 지금 기록을 덮어쓴다.
 * 남이 보낸 파일일 수도 있으므로 크기·형식·버전을 확인하고, 덮어쓰기 전에 묻는다.
 */
/** 기록 지우기: 모든 생·도감·업적·설정을 지운다. 확인을 받은 경우에만 */
export function clearSave(confirmText: string, onDone: () => void) {
  if (!window.confirm(confirmText)) return;
  try {
    localStorage.removeItem(KEY);
  } catch {
    // 저장소 접근 불가: 지울 것도 없다
  }
  onDone();
}
export function importSave(messages: { confirm: (lives: number) => string; invalid: string }, onDone: () => void) {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'application/json,.json';
  input.onchange = async () => {
    const file = input.files?.[0];
    if (!file) return;
    try {
      if (file.size > 5_000_000) throw new Error('too large');
      const raw = JSON.parse(await file.text()) as Partial<SaveData>;
      if (!raw || typeof raw !== 'object' || raw.version !== VERSION || !Array.isArray(raw.history) || typeof raw.codex !== 'object') throw new Error('bad');
      const data = backfill(migrate(raw));
      if (!window.confirm(messages.confirm(data.history.length))) return;
      save(data);
      onDone();
    } catch {
      window.alert(messages.invalid);
    }
  };
  input.click();
}

/** 오늘의 운명: 한국 날짜 기준으로 모두에게 같은 시드 */
export function dailyDate(): string {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' }).format(new Date()); // YYYY-MM-DD
}
/** 오늘의 운명을 며칠 연속으로 살았나 (오늘 아직 안 했으면 어제까지를 센다). 날짜는 YYYY-MM-DD */
export function dailyStreak(days: Set<string>, today: string): number {
  const d = new Date(`${today}T00:00:00Z`);
  if (!days.has(today)) d.setUTCDate(d.getUTCDate() - 1);
  let n = 0;
  while (days.has(d.toISOString().slice(0, 10))) {
    n++;
    d.setUTCDate(d.getUTCDate() - 1);
  }
  return n;
}
export function dailySeed(date: string): number {
  let h = 0x811c9dc5; // FNV-1a
  for (const ch of `contract-city:${date}`) {
    h ^= ch.codePointAt(0)!;
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

export function save(data: SaveData) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // 용량 초과·접근 불가: 게임은 계속 진행, 저장만 건너뜀
  }
}
