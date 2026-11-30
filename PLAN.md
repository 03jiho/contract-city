# 계약의 도시 — 구현 계획 (MVP)

> 상태: **M1~M6 구현 완료** (2026-11-30). 실행·콘텐츠 추가·배포 방법은 README.md.
> 계획과 달라진 점: 칭호는 20개(특수 3·단일 6·조합 11), 성향 변화 배율 `traitGain`과 계약체 대사(`lines`)가 추가됨, 효과음·BGM 끄기는 음향이 들어오는 2차로 미룸.

## 0. 맥락
하이델 세계관의 다크 판타지 텍스트 생애 시뮬레이션입니다. 무작위로 태어나 자동으로 흘러가는 인생에 몇 번 개입하고, 엔딩을 기록합니다. MVP 범위는 계약체 5종, 이벤트 35~40개, 칭호 전부, 엔딩 5종, 엔딩 카드, 간단한 도감, localStorage 저장입니다. 다회차 NPC, 도시 상태 누적, 서버, 음향은 2차로 미룹니다.

---

## 1. 스택과 폴더 구조

### 추천 스택: **Vite + TypeScript + 바닐라 DOM (UI 프레임워크 없음)**
- **TypeScript**: 콘텐츠를 `.ts` 데이터 파일로 두면 오타(`"cold"` → `"clod"`, 없는 칭호 id)를 **에디터와 빌드가 바로 잡아냅니다.** 바이브코딩으로 이벤트를 대량 추가할 때 가장 큰 안전망입니다. JSON보다 낫습니다(주석, 타입 자동완성 지원).
- **바닐라 DOM**: 화면이 텍스트 로그, 막대, 버튼 몇 개뿐이라 React나 Preact는 불필요한 무게입니다. 화면별 `render()` 함수 몇 개로 충분합니다.
- **엔진은 순수 함수, DOM 접근 없음**: 같은 엔진을 브라우저와 Node 시뮬레이터가 공유합니다. 시뮬 수천 판을 돌리려면 이 분리가 필수입니다.
- **시드 RNG**(mulberry32): 같은 시드는 같은 인생을 만듭니다. 버그 재현, 시뮬, 저장/이어하기에 씁니다.
- 의존성: `vite`, `typescript`, `vitest`, `tsx`(시뮬 스크립트 실행)만 사용합니다. 런타임 의존성은 0개입니다.
- 배포: `vite build`로 나온 `dist/`를 Cloudflare Pages나 Vercel에 정적 배포합니다(설정 없이 동작).

### 폴더 구조
```
contract-city/
  index.html
  package.json            # dev / build / test / sim / check 스크립트
  src/
    main.ts               # 부팅, 화면 전환 (title → game → ending → codex)
    engine/               # ★ 순수 로직. DOM, localStorage 접근 금지
      types.ts            # 모든 스키마 타입
      rng.ts              # 시드 RNG
      traits.ts           # 성향 변화, 상쇄, 단계 판정
      titles.ts           # 칭호 판정
      affinity.ts         # 친화도와 관계 단계
      conditions.ts       # 조건 매칭 (이벤트, 선택지 공통)
      select.ts           # 이벤트 추첨
      life.ts             # 생애 진행 상태 머신: newLife / step / choose
      ending.ts           # 엔딩 판정, 관계 요약 문장
    content/              # ★ 콘텐츠. 이벤트를 추가할 때 여기만 수정
      balance.ts          # 모든 계수 (상쇄, 임계값, 슬롯 수, 뒤틀림 확률…)
      traits.ts           # 성향 이름, 단계 이름
      contractors.ts      # 계약체 5종
      titles.ts           # 칭호 전부
      endings.ts          # 엔딩 5종
      events/
        index.ts          # 각 단계 파일을 모아 export
        childhood.ts  youth.ts  young-adult.ts  midlife.ts  elder.ts
        filler.ts         # 이벤트 사이를 채우는 한 줄 분위기 문장
      names.ts            # 랜덤 이름 풀
      strings.ts          # UI 문구 (i18n 대비: 화면 문구는 모두 여기에)
    ui/
      game.ts             # 로그, 자동 진행 타이머, 선택지, 단축키
      status.ts           # 성향 막대, 칭호, 계약체 패널
      endingCard.ts       # canvas 카드, 저장/공유
      codex.ts            # 도감, 생애 기록
      settings.ts
      storage.ts          # localStorage 읽기/쓰기, 버전 마이그레이션
      style.css
  scripts/
    simulate.ts           # 수천 판 자동 플레이 리포트
    check-content.ts      # 콘텐츠 정적 검증 (id 중복, 깨진 next 참조…)
  tests/engine.test.ts
```
**이유**: 콘텐츠 작가(=당신+AI)가 만질 곳은 `content/`, 엔진은 `engine/`, 화면은 `ui/`로 나눴습니다. "이벤트 추가 = `content/events/*.ts`에 객체 하나 추가"로 끝나고, 코드는 건드리지 않습니다.

---

## 2. 데이터 스키마 (`engine/types.ts`)

```ts
type TraitId = 'cold' | 'compassion' | 'ambition' | 'suspicion' | 'impulse' | 'devotion';
type Traits = Record<TraitId, number>;            // 0~100
type Tier = 0 | 1 | 2 | 3;                         // <25 / <50 / <75 / ≥75
type Stage = 'childhood' | 'youth' | 'youngAdult' | 'midlife' | 'elder';
type ContractorKind = 'demon' | 'wraith' | 'spirit' | 'godRemnant' | 'hungry';
type District = 'gilded' | 'registry' | 'ash' | 'well';            // 금빛 회랑 / 계약소 / 재의 골목 / 빚의 우물
type Faction = 'inspectors' | 'severance' | 'predators' | 'silent'; // 감찰관 / 해약파 / 포식자 길드 / 침묵 수도회
type BondStage = 'bound' | 'companion' | 'accomplice' | 'master' | 'mastered'; // 계약체 / 동반자 / 공범 / 지배자 / 피지배자

// ── 성향 (content/traits.ts)
interface TraitDef { id: TraitId; name: string; tierNames: [string, string, string, string] }

// ── 계약체 (content/contractors.ts)
interface ContractorDef {
  kind: ContractorKind;
  name: string;                      // "악마"
  gives: string; takes: string;      // 설명 문구
  costTypes: CostType[];             // 'emotion'|'relation'|'time'|'memory'|'sense'|'will'|'random'
  prefers: Partial<Record<TraitId, number>>;   // 친화도 가중치. 예: 악마 { ambition: 1, cold: 1, compassion: -0.5 }
  twistMod: number;                  // 마지막 한마디 뒤틀림 확률 보정 (악마 -0.1: 정직, 굶주린 것 +0.3)
  lines: {                           // 계약체 대사. 상황별 여러 개, 랜덤 1개 사용
    approve: string[]; disapprove: string[];
    byTitle?: Partial<Record<TitleId, string[]>>;      // 칭호에 따른 태도 변화
    byBond?: Partial<Record<BondStage, string[]>>;
  };
}
// 탄생 시 등급 1~5를 가중 추첨. 희귀 케이스는 플래그로 처리: 'abandoned'(버려진 계약체), 'dual'(이중 계약)

// ── 조건 (이벤트, 선택지, 엔딩 공통) — 코드가 아닌 객체로 작성
interface Condition {
  tierMin?: Partial<Record<TraitId, Tier>>;  tierMax?: Partial<Record<TraitId, Tier>>;
  titles?: TitleId[];          // 하나라도 보유
  notTitles?: TitleId[];
  kind?: ContractorKind[];  district?: District[];  faction?: Faction[] | 'none';
  flags?: string[];            // 전부 보유
  notFlags?: string[];
  bond?: BondStage[];  lastWordsMin?: number;  tollMin?: number;
  ageMin?: number; ageMax?: number;
}

// ── 효과
interface Effects {
  traits?: Partial<Traits>;            // 변화량. 상쇄는 엔진이 자동 적용
  affinity?: number; dominance?: number;
  toll?: number;                       // 치른 대가 누적 (0~100)
  lose?: string;                       // 잃은 것 목록에 추가. "{treasure}"는 가장 아끼는 것으로 치환
  flags?: string[]; unflags?: string[];
  district?: District; faction?: Faction | null;
  lastWords?: number;                  // -1 = 소모
  death?: boolean;                     // 조기 사망 → 정산 엔딩으로
}

// ── 이벤트 (content/events/*.ts)
interface EventDef {
  id: string;
  stage: Stage | Stage[];
  when?: Condition;
  weight?: number;                     // 기본 10
  weightMods?: { when: Condition; x: number }[];   // 조건 충족 시 가중치 배수
  forced?: boolean;                    // 조건 충족 시 추첨 없이 반드시 발생 (예: 이름이 지워지는 이벤트)
  text: string;                        // {name} {contractor} {treasure} 치환. 문단은 \n\n
  effects?: Effects;                   // 선택지 없는 자동 이벤트의 효과
  choices?: ChoiceDef[];               // 있으면 진행이 멈춤 (개입 지점)
  next?: string;                       // 연쇄: 다음 슬롯에 강제 발생
}
interface ChoiceDef {
  text: string;
  hint?: string;                       // "이 선택은 마음에 흔적을 남긴다" 같은 모호한 힌트만 허용
  when?: Condition;                    // 숨김 조건 (칭호 전용 선택지 등)
  effects: Effects;
  result?: string;                     // 선택 후 결과 문장
  next?: string;
  lastWord?: { twisted: Effects; twistedResult: string };   // 마지막 한마디 선택지
}

// ── 칭호 (content/titles.ts)
interface TitleDef {
  id: TitleId; name: string; desc: string;
  group: 'special' | 'single' | 'combo';
  rule: { min?: Partial<Traits>; allBelow?: number; countAbove?: [number, number] };
  hidden?: boolean;                    // 도감에 "???"로 표시
}
// 예: { id:'crownless', name:'왕관 없는 군주', group:'combo', rule:{ min:{ cold:50, ambition:50 } } }
//     { id:'qqq', name:'???', group:'special', rule:{ countAbove:[75,3] }, hidden:true }

// ── 엔딩 (content/endings.ts)
interface EndingDef { id: 'settlement'|'dominion'|'fusion'|'severance'|'inheritance';
  name: string; when: Condition; choiceText: string; text: string;
  bondSummary: Partial<Record<BondStage, string>>;   // "당신과 계약체의 관계" 한 문장
}

// ── 진행 중 생애 (저장 가능한 순수 데이터)
interface LifeState {
  seed: number; rng: number;             // RNG 내부 상태 → 정확한 이어하기
  name: string; erased: boolean;         // 이름이 지워지면 UI는 "—"로 표시
  age: number; stage: Stage; slot: number;
  traits: Traits; titles: TitleId[];
  contractor: { kind: ContractorKind; grade: number; abandoned?: boolean; second?: ContractorKind };
  district: District; faction: Faction | null; treasure: string | null;
  affinity: number; dominance: number;   // 0~100 / -100~100
  lastWords: number; toll: number; losses: string[];
  flags: string[]; seen: string[]; pendingNext: string | null;
  log: LogEntry[]; ending: EndingId | null;
}

// ── 저장 데이터 (localStorage 'contract-city:v1')
interface SaveData {
  version: 1;
  settings: { speed: 1|2|4|8; showNumbers: boolean; motion: boolean; sfx: boolean; bgm: boolean };
  current: LifeState | null;             // 이벤트마다 자동 저장 → 새로고침해도 이어하기
  codex: { titles: TitleId[]; endings: EndingId[]; events: string[]; contractors: ContractorKind[] };
  history: LifeRecord[];                 // 최근 50개
}
interface LifeRecord { id: string; date: string; name: string; contractor: ContractorKind;
  deathAge: number; ending: EndingId; traits: Traits; titles: TitleId[]; summary: string }
```

---

## 3. 핵심 로직

### 3-1. 생애 진행 (`life.ts`)
- 단계별 이벤트 슬롯(`balance.slots`): 유년 3 / 소년 4 / 청년 4 / 장년 4 / 노년 3 = **18개**. 여기에 고정 이벤트 3개(탄생, 15세 계약 감정식, 정산)를 더해 한 판에 약 21개입니다.
- 이벤트 사이에 `filler.ts`의 분위기 한 줄을 1~2개 넣습니다(조건: 단계, 구역, 계약체). 쓰기 싼 콘텐츠로 체감 분량을 채웁니다.
- 나이는 단계 범위 안에서 슬롯 순서대로 증가하고 약간의 무작위를 둡니다. 노년기 마지막 슬롯이 끝나면 정산 이벤트가 나옵니다.
- 시간 계산: 이벤트 약 21개 × (읽기 20~30초 + 선택) + 한 줄 문장 → **1배속 기준 약 12~15분**. 배속 1/2/4/8은 텍스트 출력 간격만 줄입니다.
- 엔진 API: `newLife(seed)` → `step(state)`가 `{ kind:'event'|'filler'|'ending', ... }`를 돌려주고, `choose(state, idx)` → `{ state, changes }`. UI는 타이머로 `step`만 반복하고, 선택지가 있으면 멈춥니다.

### 3-2. 이벤트 선택 알고리즘 (`select.ts`)
1. `pendingNext`가 있으면 그 이벤트를 냅니다(연쇄).
2. 아직 안 본 이벤트 중 `forced`이면서 조건을 충족하는 게 있으면 첫 번째를 냅니다. 이름이 지워지는 이벤트(헌신 단계 3)는 이 방식으로 **반드시** 발생합니다.
3. 후보 = 현재 단계 ∧ 아직 안 봄 ∧ 조건 충족. 가중치 = `weight × Π(충족한 weightMods.x) × (도감에 처음 나오는 이벤트면 1.5)`. 시드 RNG로 가중 추첨합니다.
4. 후보가 비면 그 단계의 filler 이벤트로 대체합니다(**이벤트 고갈**). 시뮬이 이 비율을 집계합니다.

### 3-3. 성향 변화, 단계, 상쇄 (`traits.ts`)
```
apply(traits, delta):
  for t, d in delta:  next[t] = clamp(traits[t] + d, 0, 100)
  for (a, b, k) in balance.opposites:          // 양방향
    if delta[a] > 0: next[b] -= delta[a] * k   // 원래 delta 기준. 연쇄 상쇄 없음
    if delta[b] > 0: next[a] -= delta[b] * k
  clamp all
  tierChanges = 단계가 바뀐 성향 목록 → UI 연출
```
- 기본 계수(`balance.ts`): 냉정↔연민 0.3, 의심↔헌신 0.3, 충동↔냉정 0.2.
- 시작값: 각 성향 10~35 사이 무작위. 계약체 종류에 따라 소폭 보정합니다(악마 +야망 등).
- 선택지 UI는 delta를 절대 보여주지 않습니다. 결과 후 단계가 바뀐 성향만 연출하고, 막대는 부드럽게 움직입니다.

### 3-4. 칭호 판정 (`titles.ts`) — 매 선택 후 실행
1. 조건을 충족하는 칭호를 모두 모읍니다. 특수(무색, 모순의 아이, ???) → 단일(≥75) → 조합(둘 다 ≥50) 순으로 우선합니다.
2. 같은 그룹 안에서는 관련 성향 값의 합이 높은 순으로 정렬해 **상위 2개만** 보유합니다.
3. **이력 현상(hysteresis)**: 이미 가진 칭호는 임계값 −5 아래로 떨어져야 잃습니다. 막대가 경계에서 오락가락할 때 칭호가 깜빡이는 걸 막습니다.
4. **무색**은 청년기 진입 시점부터만 판정합니다. 초기 성향이 모두 낮아서, 처음부터 판정하면 모든 아이가 무색이 되기 때문입니다. 획득 시 `abandoned` 플래그로 "버려진 계약"이 됩니다.
5. 칭호를 새로 얻으면 도감에 기록하고 연출합니다. 칭호는 이벤트 조건(`titles`)과 계약체 대사(`lines.byTitle`)에 쓰입니다.

### 3-5. 친화도와 관계 단계 (`affinity.ts`)
- 성향이 변할 때마다: `affinity += Σ prefers[t] × delta[t] × balance.affinityK`, 효과의 `affinity`도 더합니다.
- `dominance`(누가 쥐고 있는가)는 마지막 한마디 사용, 저항/굴복 선택으로 변합니다.
- 단계: <30 계약체 → <60 동반자 → <85 공범 → ≥85이면 dominance ≥ 0일 때 **지배자**, 아니면 **피지배자**.

### 3-6. 마지막 한마디
- 3회. `lastWord`가 달린 선택지는 남은 횟수가 있을 때만 보입니다. 사용하면 뒤틀릴 확률 = `base 0.3 − affinity×0.002 + 계약체 twistMod`이고, 뒤틀리면 `twisted` 효과와 결과 문장을 적용합니다.
- 충동 단계 2 이상이면 "취중에 써버림" 이벤트가 열리고, 이 이벤트는 자동 효과 `lastWords: -1`을 가집니다.

### 3-7. 대가와 "가장 아끼는 것"
- 유년기 고정 선택 이벤트에서 `treasure`를 정합니다(가족 / 친구 / 기억 / 감각 / 자유 / 이름 중).
- 대가 이벤트는 `lose: "{treasure}"`로 가장 아끼는 것부터 걷어가고 `toll`을 올립니다. 그것이 사라진 뒤에는 계약체의 `costTypes`에서 걷어갑니다.
- `toll`은 "잃은 것" 목록과 함께 화면에 표시하고(장년기 인간성 마모), 100에 도달하면 조기 정산(사망)합니다.

### 3-8. 엔딩 판정 (`ending.ts`)
정산 이벤트에서 조건을 충족한 엔딩만 선택지로 보입니다. **정산은 항상 가능해서 데드엔드가 생기지 않습니다.**
| 엔딩 | 조건 (초안, balance로 조정) |
|---|---|
| 정산 | 항상 / 조기 사망 시 자동 |
| 지배 | 관계 = 지배자, 또는 dominance ≥ 50 ∧ 마지막 한마디 ≥ 1 (사용함) |
| 융합 | affinity ≥ 85 ∧ toll ≥ 60 (또는 피지배자) |
| 해약 | 해약파 소속 플래그 ∧ 의심 단계 ≥ 2 ∧ 마지막 한마디 ≥ 1 (사용함) |
| 계승 | `has_heir` 플래그(청년/장년 이벤트) ∧ (헌신 또는 연민 ≥ 50) |

엔딩 카드의 한 문장 = `ending.bondSummary[관계 단계]`.

### 3-9. 엔딩 카드 (`endingCard.ts`)
- canvas 1080×1350에 이름(지워졌으면 공백), 생몰 나이, 계약체, 엔딩 이름, **6각 레이더 그래프**, 칭호, 관계 한 문장, 낙관을 그립니다.
- 저장은 `canvas.toBlob` → `<a download>`. 공유는 `navigator.share({ files })`를 지원하는 기기(모바일)에서만 버튼을 보입니다. 폰트는 시스템 세리프를 써서 외부 폰트 로딩이 없습니다.

---

## 4. 마일스톤 (각 단계 끝에 직접 동작 확인 가능)

| # | 내용 | 확인 방법 |
|---|---|---|
| **M1** 뼈대 + 한 판 | Vite 프로젝트, `engine/` 전체 골격(타입, RNG, 성향, 조건, 추첨, 생애 진행), 단계당 더미 이벤트 2개, 텍스트 로그 UI, 자동 진행과 선택지 정지, `check-content` 스크립트, 엔진 테스트 | `npm run dev`로 탄생부터 정산까지 한 판 완주, `npm test` 통과 |
| **M2** 시스템 완성 | 칭호(전부), 친화도와 관계 단계, 마지막 한마디와 뒤틀림, 대가와 treasure, 엔딩 5종 판정, 상태 패널(단계 이름 + 막대, 숫자 토글, 단계 변화 연출) + **시뮬 v1** | `npm run sim -- --runs 2000` 리포트 출력, 화면에서 칭호와 단계 변화 확인 |
| **M3** 콘텐츠 | 계약체 5종 대사, 이벤트 35~40개(단계 × 성향 고르게, 기획서의 성향 예시 6개 + 이름이 지워지는 이벤트), filler 문장, 엔딩 텍스트 → 시뮬로 밸런스 조정 | 시뮬 리포트: 엔딩 5종 모두 도달, 미발생 이벤트 0, 고갈 < 5% |
| **M4** 플레이 감 | 배속 1/2/4/8, 일시정지, 단축키(1~4 선택, Space 일시정지, `+`/`-` 배속), 설정, 모바일 레이아웃, 이어하기 | 모바일 뷰포트에서 한 판, 새로고침 후 이어하기 |
| **M5** 기록 | 엔딩 카드(저장/공유), 도감(칭호, 조합, 엔딩, 숨김 "???"), 생애 기록 | 카드 PNG 저장, 도감 갱신 확인 |
| **M6** 배포 | PWA(manifest + 오프라인 캐시용 작은 service worker), Cloudflare Pages 또는 Vercel 배포 가이드 | 빌드 결과물 정적 서빙, 설치 가능 |

---

## 5. 테스트 전략

### `npm run check` — 콘텐츠 정적 검증 (빌드 전 실행)
id 중복, `next`가 가리키는 이벤트 존재 여부, 존재하지 않는 칭호나 플래그 참조(플래그는 설정하는 곳 없이 조건에만 쓰이면 경고), 선택지가 전부 조건으로 숨겨질 수 있는 이벤트, 텍스트의 치환 변수 오타를 검사합니다.

### `npm run sim -- --runs 5000 --policy random|seek:<trait>|mixed --seed 1`
엔진을 Node에서 직접 돌립니다(UI 없음, 수천 판에 몇 초). 정책:
- `random`: 무작위 선택. 일반 플레이어 분포를 근사합니다.
- `seek:<trait>`: 특정 성향을 가장 많이 올리는 선택. **모든 칭호와 엔딩에 도달 가능한지** 검증합니다.
- `mixed`: 두 성향을 함께 추구합니다. 조합 칭호 도달을 확인합니다.

리포트(콘솔 표 + `sim-report.json`):
| 항목 | 의미 | 기본 경고 기준 |
|---|---|---|
| 이벤트별 발생 횟수 | 한 번도 안 나온 이벤트 = 조건이 잘못됨 | 0회 |
| 고갈률 | 후보가 없어 filler로 대체된 슬롯 비율 | > 5% |
| 데드엔드 | 엔딩 없이 끝난 판, 최대 스텝 초과, 선택지 0개 상황 | > 0 |
| 칭호 분포 | 칭호별 획득률, 칭호 0개로 끝난 판 | 한 칭호 > 40%, 또는 도달 불가 |
| 엔딩 분포 | 엔딩별 비율 | 한 엔딩 > 60%, 또는 < 3% |
| 기타 | 평균 이벤트 수, 평균 사망 나이, 마지막 한마디 사용, 뒤틀림 비율 | — |

경고 기준을 넘으면 exit code 1을 돌려서, 나중에 CI에 붙일 수 있습니다.

### `npm test` (vitest, 파일 1개)
상쇄 계산, 단계 경계(24/25, 74/75), 칭호 우선순위와 최대 2개, 이력 현상, 같은 시드 = 같은 인생, 저장 → 불러오기 왕복.

---

## 6. 확정된 결정 (질문 답변)
- 이름: 시작 화면에 랜덤 이름을 채워두고, 직접 수정할 수 있음.
- 가장 아끼는 것: 유년기 고정 이벤트에서 1회 선택.
- 마지막 한마디: 이벤트가 제공하는 특정 선택지에서만 사용.
- 빈 조합 3쌍: 칭호 없음.

## 7. 가정 (바꾸고 싶으면 말씀해 주세요)
1. 프로젝트 폴더: `Documents/GitHub/contract-city`, git init.
2. 콘텐츠는 JSON이 아닌 **TS 데이터 파일**(타입 검사 때문).
3. 기획서에 없는 조합 칭호 3쌍(냉정+헌신, 연민+야망, 야망+의심)은 **칭호 없음**. 냉정+충동은 상쇄 관계라 원래 없음.
4. "???" 칭호의 숨겨진 엔딩은 2차. MVP에서는 도감에 "???"로 기록만 하고, 엔딩 카드에 표시합니다.
5. 이중 계약: 두 번째 계약체는 대사와 대가 종류만 섞고, 친화도는 주 계약체 기준으로 계산합니다(단순화).
6. 숫자 표시 토글은 기본 OFF, 모션은 기본 ON(`prefers-reduced-motion`이면 OFF).
7. UI 디자인: 어두운 배경, 세리프 본문, 최소 장식. 연출은 페이드와 막대 애니메이션 정도.
8. 이벤트 35~40개는 한 판에 약 18개를 쓰므로 3~4판이면 반복이 체감됩니다. M3 이후 콘텐츠 추가가 가장 큰 재미 레버입니다.
