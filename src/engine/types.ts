// 모든 스키마 타입. 콘텐츠 파일(src/content)은 이 타입을 따른다.

export type TraitId = 'cold' | 'compassion' | 'ambition' | 'suspicion' | 'impulse' | 'devotion';
export type Traits = Record<TraitId, number>; // 0~100
export type Tier = 0 | 1 | 2 | 3; // <25 / <50 / <75 / ≥75
export type Stage = 'childhood' | 'youth' | 'youngAdult' | 'midlife' | 'elder';
export type ContractorKind = 'demon' | 'wraith' | 'spirit' | 'godRemnant' | 'hungry' | 'mirror' | 'ledger' | 'beast' | 'singer' | 'calamity';
/** 생애에 다시 나오는 세 사람 */
export type NpcRole = 'friend' | 'rival' | 'love';
export type District = 'gilded' | 'registry' | 'ash' | 'well';
/** 낯선 사이 → 동행 → 한몸 → 군림(내가 쥠) / 굴종(그것이 쥠) */
export type BondStage = 'bound' | 'companion' | 'accomplice' | 'master' | 'mastered';
export type EndingId =
  | 'settlement' | 'inheritance' | 'fusion' | 'severance' | 'dominion'
  | 'throne' | 'exile' | 'wellking' | 'savior' | 'ruin' | 'quiet'
  | 'devoured' | 'rampage' | 'calamity_seal' | 'calamity_end' | 'conquest'
  | 'ancient_first' | 'ancient_well' | 'ancient_ruin'
  | 'royal_seal' | 'royal_last' | 'royal_tower'
  | 'risette_swap' | 'risette_empty' | 'risette_hanged';
/** 비밀 이름으로만 열리는 생의 시대 (생략 = 지금의 하이델) */
export type Era = 'ancient' | 'royal' | 'risette';
export type Rarity = 'common' | 'uncommon' | 'rare' | 'legendary';
/** 전면 연출 (ui/spectacle.ts): art = ui/art.ts의 그림 이름 */
export interface Spectacle { art: string; tone: 'glory' | 'dread' | 'mystery' | 'doom'; title: string; sub?: string }
export type TreasureId = 'family' | 'friend' | 'memory' | 'senses' | 'freedom' | 'name';

/** 등장 조건. 적힌 항목을 모두 만족해야 한다. any는 그중 하나만 만족하면 된다. */
export interface Condition {
  tierMin?: Partial<Record<TraitId, Tier>>;
  tierMax?: Partial<Record<TraitId, Tier>>;
  kind?: ContractorKind[];
  /** 이 가문 출신일 때만 (content/families.ts의 id) */
  family?: string[];
  /** 세 사람 중 한 명의 계약체가 내 계약체와 원수(hostile)인가, 한편(ally: 같은 종류 포함)인가 */
  tie?: { who: NpcRole; rel: 'hostile' | 'ally' };
  district?: District[];
  flags?: string[]; // 전부 보유
  notFlags?: string[]; // 하나도 없음
  titles?: string[]; // 하나라도 보유
  notTitles?: string[];
  bond?: BondStage[];
  rankMin?: number; // 계층 (content/ranks.ts)
  rankMax?: number;
  gradeMin?: number; // 재능(계약 등급) 1~6
  gradeMax?: number;
  treasure?: TreasureId[];
  affinityMin?: number;
  dominanceMin?: number;
  dominanceMax?: number;
  tollMin?: number;
  tollMax?: number;
  lastWordsMin?: number; // 남은 횟수
  lastWordsUsedMin?: number; // 쓴 횟수
  ageMin?: number;
  ageMax?: number;
  any?: Condition[];
}

export interface Effects {
  traits?: Partial<Traits>; // 변화량. 반대 성향 상쇄·친화도 변화는 엔진이 자동 적용
  affinity?: number;
  dominance?: number;
  toll?: number; // 치른 대가. 100이면 조기 정산
  lose?: string; // 잃은 것 목록에 추가
  regain?: string; // 잃은 것 목록에서 되찾는다 (있을 때만)
  treasure?: TreasureId; // 가장 아끼는 것 지정
  lastWords?: number; // -1 = 마지막 한마디 소모 (취중 등)
  grade?: number; // 재능 등급 오르내림 (1~5. 규격 외는 바뀌지 않는다)
  flags?: string[];
  unflags?: string[];
  district?: District;
  rank?: number; // 계층 오르내림 (구역도 따라 바뀐다)
  rankAtLeast?: number; // 이 계층 아래라면 끌어올린다
  ending?: EndingId;
  death?: boolean; // 조기 사망 → 정산
}

export interface ChoiceDef {
  text: string;
  hint?: string; // 모호한 힌트만. 수치 금지
  when?: Condition;
  effects?: Effects;
  result?: string;
  next?: string;
  /** 어긋날 수 있는 선택. chance 확률로 effects/result 대신 이쪽이 적용된다.
   *  친화도가 높을수록(by: 'dominance'면 주도권이 높을수록) 덜 어긋난다 */
  risk?: { chance: number; effects: Effects; result: string; by?: 'dominance' };
  /** 마지막 한마디 선택지. 남은 횟수가 있을 때만 보이고, 일정 확률로 twisted가 대신 적용된다 */
  lastWord?: {
    twisted: Effects;
    twistedResult: string;
    /** 계약체마다 다른 이행/뒤틀림 */
    byKind?: Partial<Record<ContractorKind, { result?: string; twisted?: Effects; twistedResult?: string }>>;
  };
}

export interface EventDef {
  id: string;
  stage: Stage | Stage[];
  when?: Condition;
  weight?: number; // 기본 10
  weightMods?: { when: Condition; x: number }[];
  forced?: boolean; // 조건 충족 시 추첨 없이 먼저 발생
  hold?: boolean; // 선택지가 하나만 보여도 저절로 넘기지 않는다 (누르는 순간이 곧 연출인 장면)
  /** 이 시대의 생에서만 나온다 (생략 = 지금의 하이델). ancient = 천 년 전, 비밀 이름 '하이델'의 생. royal = 비밀 이름 '아델리크', 지금의 왕. risette = 비밀 이름 '리세트', 백 년 전 해방회를 세운 우물의 여자 */
  era?: Era;
  spectacle?: Spectacle; // 이 이벤트가 나올 때 전면 연출을 띄운다 (히든 이벤트 등)
  /** {name} {contractor} {district} {grade} {treasure}. 조사: {name:이} → "엘린이"/"테오가" */
  text: string;
  /** 계약이 버려진 생(계약체가 떠남)에서 text 대신 쓴다 */
  abandonedText?: string;
  /** 본문의 {variant} 자리에 생마다 하나를 골라 넣는다 (seed로 고르므로 같은 생에서는 늘 같다) */
  variants?: string[];
  effects?: Effects; // 선택지가 없을 때 적용
  choices?: ChoiceDef[];
  next?: string; // 연쇄
}

export interface FillerDef {
  stage?: Stage | Stage[];
  era?: Era;
  when?: Condition;
  text: string;
}

export interface TitleRule {
  min?: Partial<Traits>; // 모두 이상
  allBelow?: number; // 모든 성향이 미만
  countAbove?: [threshold: number, count: number]; // threshold 이상인 성향이 count개 이상
  between?: [lo: number, hi: number]; // 모든 성향이 lo 이상 hi 이하 (고른 마음)
  fromStage?: number; // 이 단계(index)부터 판정
}
export interface TitleDef {
  id: string;
  name: string;
  desc: string;
  group: 'special' | 'triple' | 'single' | 'combo';
  rule: TitleRule;
  hidden?: boolean; // 도감에서 "???"
}

export interface EndingDef {
  name: string;
  epitaph: string; // 엔딩 연출의 한 줄
  rarity: Rarity;
  art: string; // ui/art.ts 그림 이름
  final?: boolean; // false면 정산의 날 선택지에 나오지 않는다 (사건으로만 도달)
  aftermath: string; // 이후 도시에 남은 것
  choiceText: string;
  hint?: string;
  when?: Condition;
  text: string;
  /** 계약이 버려진 생(계약체가 떠남)에서 text 대신 쓴다 */
  abandonedText?: string;
  /** 정산의 날에 조건을 못 채웠을 때 흐리게 보이는 힌트 */
  lockedHint?: string;
  /** 비밀 이름의 생을 한 번 산 뒤에 보이는 힌트 (lockedHint는 '그 이름으로 태어나 보라'라서) */
  playedHint?: string;
}

export interface TierChange {
  trait: TraitId;
  from: Tier;
  to: Tier;
}

export type LogKind = 'stage' | 'event' | 'choice' | 'result' | 'voice' | 'change' | 'title' | 'filler' | 'ending' | 'omen';
export interface LogEntry {
  age: number;
  kind: LogKind;
  text: string;
}

export interface LifeState {
  seed: number;
  rng: number;
  name: string;
  age: number;
  stageIndex: number;
  slot: number;
  fillerDue: number;
  traits: Traits;
  contractor: { kind: ContractorKind; grade: number };
  district: District;
  rank: number; // 계층 0~9
  birthRank?: number; // 태어난 계층 (엔딩 회고용)
  rankHistory?: [age: number, rank: number][]; // 생애 그래프용
  bondHistory?: [age: number, affinity: number, dominance: number][]; // 관계 그래프용
  npcs?: { friend: string; rival: string; love: string }; // 생애 내내 다시 등장하는 사람들
  npcKinds?: Record<NpcRole, ContractorKind>; // 그 사람들의 계약체
  past?: { name: string; contractor: ContractorKind; ending: EndingId }; // 지난 생 (다회차)
  usedFillers?: number[]; // 이번 생에 이미 쓴 분위기 문장
  parentId?: string; // 물려받은 생이면 부모 생애의 기록 id (계보용)
  daily?: string; // 오늘의 운명으로 태어난 생이면 그 날짜
  family?: string; // content/families.ts id (이전 저장에는 없음)
  treasure: TreasureId | null;
  titles: string[];
  titlesEver: string[];
  affinity: number; // 0~100
  dominance: number; // -100~100
  lastWords: number; // 남은 횟수
  twists: number; // 뒤틀린 횟수
  toll: number; // 0~100
  reprieve?: number; // 죽음을 혈서로 물린 생: 이 나이까지는 정산이 오지 않는다
  losses: string[];
  flags: string[];
  seen: string[];
  pendingNext: string | null;
  guard?: string | null; // 끼어들 마지막 한마디 장면 (content/guards.ts)
  awaiting: string | null; // 선택을 기다리는 이벤트 id
  exhausted: number; // 후보가 없어 filler로 때운 슬롯 수
  log: LogEntry[];
  ending: EndingId | null;
}

export type StepResult = 'continue' | 'choice' | 'ending';
export interface VisibleChoice {
  index: number; // 원래 choices 배열의 인덱스
  text: string;
  hint?: string;
  lastWord?: boolean;
  risky?: boolean; // 어긋날 수 있는 선택 (선택지 아래 표시)
  traits?: Partial<Traits>; // 선택지 아래 "냉정↑" 표시용 (마지막 한마디는 뒤틀리지 않았을 때의 효과)
  affinity?: number; // 친밀도 변화 (선택지 아래 표시용)
  dominance?: number; // 주도권 변화
  final?: boolean; // 결말·되돌릴 수 없는 선택 → 자동 결정이 고르지 않는다
}

/** 새 생애를 만들 때 넘기는 다회차 정보 */
export interface NewLifeOpts {
  /** 물려준 그림자 엔딩 뒤 아이로 이어 태어날 때 */
  inherit?: { kind: ContractorKind; family?: string; rank: number; pastName: string; parentId?: string };
  /** 지난 생 */
  past?: { name: string; contractor: ContractorKind; ending: EndingId };
  /** 누적된 도시 상태 플래그 (world_*) */
  world?: string[];
}
