// 밸런스 계수. 숫자 조정은 여기서만. 바꾼 뒤에는 npm run sim 으로 분포를 확인할 것.
import type { Stage, TraitId } from '../engine/types';

export const BALANCE = {
  /** [a, b, k]: a가 오르면 b가 (상승량 × k)만큼, b가 오르면 a가 깎인다.
   *  선택지가 직접 깎는 성향(트레이드오프)이 생겨서 예전(0.3)의 절반으로 줄였다 */
  opposites: [
    ['cold', 'compassion', 0.15],
    ['suspicion', 'devotion', 0.15],
    ['impulse', 'cold', 0.1],
  ] as [TraitId, TraitId, number][],
  startTrait: [4, 20] as [number, number], // 무작위 바탕. 여기에 구역·가문·계약체 기질이 더해진다
  /** 모든 성향 변화량에 곱하는 배율. 이벤트 수가 늘면 낮출 것 */
  traitGain: 1.4, // 생애 선택지가 두 배(약 37개)로 늘어 2.4에서 낮췄다
  /** 선택지가 직접 깎는 성향의 배율. 오르는 쪽보다 약하게 (마음은 쉽게 식지 않는다) */
  traitLossGain: 1.2,
  /** 재능(계약 등급) 1~6 출현 가중치. 6 = 규격 외(이레귤러). 계층과 무관하게 정해진다 */
  gradeWeights: [28, 28, 22, 13, 7, 2],
  /** 이벤트 뒤에 붙는 분위기 한 줄 개수 [최소, 최대] */
  fillersBetween: [0, 2] as [number, number], // 한 줄마다 한 해씩 흐른다

  // 칭호
  maxTitles: 2,
  titleSlack: 5, // 가진 칭호는 기준 -5 아래로 떨어져야 잃는다
  titleHeldBonus: 10, // 정렬 시 이미 가진 칭호 우대 (같은 그룹 내 깜빡임 방지)

  // 친화도·관계
  startAffinity: 15,
  affinityK: 0.6, // 성향 변화량 × 선호 가중치 × K
  bondThresholds: [30, 60, 85] as [number, number, number], // 동반자 / 공범 / 지배·피지배
  voiceThreshold: 4, // 한 번에 친화도가 이만큼 움직이면 계약체가 한마디 할 수 있다
  voiceChance: 0.6,

  // 혈서 (코드 이름 lastWord)
  lastWords: 3,
  /** 혈서는 피로 쓴다: n번째로 쓸 때 치르는 대가 */
  oathToll: [6, 10, 16],
  lastWordDominance: 15, // 쓸 때마다 주도권 +
  /** 수명: 이 나이가 되면 정산의 날이 온다. 사는 구역 + 가문 - 쓴 혈서 × oathCut (floor ~ base) */
  lifespan: { base: 80, district: { gilded: 0, registry: -2, ash: -6, well: -14 } as Record<string, number>, oathCut: 8, floor: 28 },
  twistBase: 0.35, // 뒤틀릴 확률 = base - 친화도 × perAffinity + 계약체 보정
  twistPerAffinity: 0.003,
  riskPerAffinity: 0.004, // 어긋날 확률 = chance - (친화도 - 50) × 이 값. 믿는 계약체일수록 덜 실패한다
  riskMin: 0.05,
  riskMax: 0.9,

  // 대가
  /** 단계에 들어설 때 치르는 대가 (index = 단계). 등급이 높을수록 많이 걷힌다 */
  stageToll: [0, 6, 10, 14, 8],
  /** 사건·선택지가 치르는 대가의 배율 (덜어 주는 쪽은 그대로). 생애 사건 수가 늘면 낮출 것 */
  eventTollGain: 0.55,
  /** 죽음을 혈서로 물렸을 때 확실히 더 사는 햇수 */
  deathReprieve: 6,
  /** 선택지가 있는 보통 사건이 나오기 시작하는 나이 (유년기 칸이 늘어 아기 때 고르는 일이 없도록) */
  choiceAgeMin: 4,
  gradeTollBase: 0.6,
  gradeTollStep: 0.2, // 배율 = base + step × 등급 (3등급 = 1.2배)
  treasureTakenAt: 50, // 대가가 이만큼 쌓이면 가장 아끼는 것이 걷힌다
  abandonedTollMult: 0.5,

  /** 히든 이벤트의 징조: 태어날 때 이 확률로 정해지고, 해당 생에서만 그 사건이 일어난다 */
  omens: {
    omen_seal: 0.03, // 첫 계약의 봉인이 갈라진다 (도시 멸망 위기)
    omen_redmoon: 0.05, // 붉은 달의 밤
    omen_void: 0.04, // 그림자가 하나뿐인 밤
    omen_eye: 0.02, // 첫 계약자와 눈이 마주친다
  } as Record<string, number>,
  /** 규격 외 계약체 '종언'이 붙을 확률 (물려받은 생 제외). 붙으면 재능도 규격 외 */
  calamityChance: 0.004,
  /** 종언을 오래 못 만나면: after번째 생을 넘긴 뒤부터 생마다 step씩, 최대 max까지 종언이 붙는 운명을 골라 준다 (ui/birth.ts) */
  calamityPity: { after: 9, step: 0.006, max: 0.15 },
  /** 이 계층 이상으로 오르면 왕관 연출 */
  crownRank: 12,
  /** 가문의 핏줄을 따라 그 가문의 계약체가 붙을 확률 */
  bloodlineChance: 0.45,
};

export const STAGES: { id: Stage; name: string; ageMin: number; ageMax: number; slots: number }[] = [
  { id: 'childhood', name: '유년기', ageMin: 0, ageMax: 12, slots: 7 },
  { id: 'youth', name: '소년기', ageMin: 13, ageMax: 19, slots: 8 },
  { id: 'youngAdult', name: '청년기', ageMin: 20, ageMax: 34, slots: 11 },
  { id: 'midlife', name: '장년기', ageMin: 35, ageMax: 54, slots: 11 },
  { id: 'elder', name: '노년기', ageMin: 55, ageMax: 80, slots: 8 },
];
