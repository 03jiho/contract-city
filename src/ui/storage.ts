// localStorage 저장. 키 하나에 JSON 하나.
// 저장 형식이 바뀌면 VERSION을 올리고 migrate()에 변환을 추가한다.
import { ACHIEVEMENTS } from '../content/achievements';
import { bondOf } from '../engine/affinity';
import type { BondStage, ContractorKind, EndingId, LifeState, Traits } from '../engine/types';

const KEY = 'contract-city:v1';
const VERSION = 1;
const HISTORY_MAX = 50;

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
}

/** 여러 생에 걸쳐 모은 것 (도감) */
export interface Codex {
  titles: string[];
  endings: string[];
  events: string[];
  contractors: string[];
  achievements: string[];
}

export interface Settings {
  speed: number; // 1 | 2 | 4 | 8
  showNumbers: boolean;
  motion: boolean;
  autoDecide: boolean; // 선택지에서 잠시 뒤 무작위로 고름 (마지막 한마디 제외)
  sound: boolean; // false = 음소거
  musicVolume: number; // 배경음 0~1
  sfxVolume: number; // 효과음 0~1
}

export interface SaveData {
  version: number;
  settings: Settings;
  current: LifeState | null; // 진행 중인 생애 (이벤트마다 자동 저장)
  codex: Codex;
  history: LifeRecord[]; // 최근 생애가 앞
  /** 다회차: 도시에 누적된 상태(world_*), 지난 생, 쓴 윤회의 조각 수 */
  meta: { world: string[]; lastLife?: { name: string; contractor: ContractorKind; ending: EndingId }; fragmentsSpent: number };
}

const defaults = (): SaveData => ({
  version: VERSION,
  settings: {
    speed: 1,
    showNumbers: false,
    motion: !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
    autoDecide: false,
    sound: true,
    musicVolume: 0.5,
    sfxVolume: 0.8,
  },
  current: null,
  codex: { titles: [], endings: [], events: [], contractors: [], achievements: [] },
  history: [],
  meta: { world: [], fragmentsSpent: 0 },
});

function migrate(raw: Partial<SaveData>): SaveData {
  const base = defaults();
  if (raw.version !== VERSION) return base; // 아직 이전 버전 없음. 생기면 여기서 변환
  return {
    version: VERSION,
    settings: { ...base.settings, ...raw.settings },
    // 엔진 필드가 바뀌어 깨진 저장은 버린다 (진행 중인 한 판만 잃음)
    current: raw.current && Array.isArray(raw.current.log) && raw.current.traits && typeof raw.current.rank === 'number' ? raw.current : null,
    codex: { ...base.codex, ...raw.codex }, // M5 이전 저장에는 없음 → 빈 도감
    history: Array.isArray(raw.history) ? raw.history : [],
    meta: { ...base.meta, ...raw.meta },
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
    rank: s.rank,
    family: s.family,
    rankHistory: s.rankHistory ? [...s.rankHistory, [s.age, s.rank]] : undefined,
    parentId: s.parentId,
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
  const ctx = { s, endingsSeen: data.codex.endings, contractorsMet: data.codex.contractors, lineageDepth: depth };
  const fresh = ACHIEVEMENTS.filter((a) => !data.codex.achievements.includes(a.id) && a.test(ctx)).map((a) => a.id);
  if (fresh.length) {
    rec.achievements = fresh;
    add(data.codex.achievements, fresh);
  }
  data.history = [rec, ...data.history].slice(0, HISTORY_MAX);
  // 도시에 남는 것: 다음 생들의 하이델이 달라진다
  const leaves: Partial<Record<EndingId, string>> = { ruin: 'world_ruined', savior: 'world_sealed', severance: 'world_severance', throne: 'world_throne', dominion: 'world_throne', rampage: 'world_ruined', calamity_seal: 'world_sealed', conquest: 'world_throne' };
  const w = leaves[rec.ending];
  if (w && !data.meta.world.includes(w)) data.meta.world.push(w);
  data.meta.lastLife = { name: rec.erased ? '이름 없는 자' : rec.name, contractor: rec.contractor, ending: rec.ending };
  return rec;
}

export function load(): SaveData {
  try {
    const text = localStorage.getItem(KEY);
    return text ? migrate(JSON.parse(text)) : defaults();
  } catch {
    return defaults(); // 손상된 JSON, 저장소 접근 불가(사생활 모드 등)
  }
}

export function save(data: SaveData) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // 용량 초과·접근 불가: 게임은 계속 진행, 저장만 건너뜀
  }
}
