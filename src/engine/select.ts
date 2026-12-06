import { BALANCE, STAGES } from '../content/balance';
import { CONTRACTORS } from '../content/contractors';
import { matches } from './conditions';
import { weightedPick } from './rng';
import type { EventDef, LifeState, Stage } from './types';

export const inStage = (s: Stage | Stage[] | undefined, stage: Stage) =>
  s === undefined || (Array.isArray(s) ? s.includes(stage) : s === stage);

const NAMES = Object.values(CONTRACTORS).map((c) => c.name);
/** 계약체가 직접 나서는 사건: 특정 계약체 전용이거나, 본문에 계약체가 나온다 */
const featuresContractor = (e: Pick<EventDef, 'when' | 'text'>) =>
  !!e.when?.kind || e.text.includes('{contractor') || e.text.includes('{say:') || NAMES.some((n) => e.text.includes(n));
/** 아기는 고르지 않는다: 선택지가 있는 보통 사건은 이 나이부터 (강제 사건·최소 나이를 직접 적은 사건은 제외. 상한만 적은 사건은 제외하지 않는다) */
const oldEnough = (s: LifeState, e: EventDef) =>
  s.age >= BALANCE.choiceAgeMin || !e.choices || !!e.forced || e.when?.ageMin !== undefined;

/** 버려진 계약(계약체가 떠남)이면 계약체가 나서는 사건은 건너뛴다. 떠난 생을 위한 사건(flags: abandoned)·떠난 생의 본문(abandonedText)이 있는 사건은 예외 */
/** 시대가 맞는가: 천 년 전·왕의 생에는 그 시대 사건만, 지금의 생에는 지금 사건만 */
const eraOf = (s: LifeState) => (s.flags.includes('era_ancient') ? 'ancient' : s.flags.includes('era_royal') ? 'royal' : s.flags.includes('era_risette') ? 'risette' : '');
export const eraOk = (s: LifeState, e: { era?: string }) => (e.era ?? '') === eraOf(s);

export const absentOk = (s: LifeState, e: Pick<EventDef, 'when' | 'text' | 'abandonedText'>) =>
  !s.flags.includes('abandoned') || !!e.when?.flags?.includes('abandoned') || !!e.abandonedText || !featuresContractor(e);

/**
 * 1) 연쇄(pendingNext)  2) 조건을 만족한 forced 이벤트  3) 가중 추첨.
 * 후보가 없으면 null → 호출 쪽에서 filler로 대체(고갈).
 */
export function selectEvent(s: LifeState, events: readonly EventDef[], byId: Map<string, EventDef>): EventDef | null {
  if (s.pendingNext) {
    const chained = byId.get(s.pendingNext);
    s.pendingNext = null;
    if (chained && !s.seen.includes(chained.id) && absentOk(s, chained)) return chained;
  }
  const stage = STAGES[s.stageIndex].id;
  const pool = events.filter((e) => inStage(e.stage, stage) && !s.seen.includes(e.id) && eraOk(s, e) && matches(s, e.when) && absentOk(s, e) && oldEnough(s, e));
  const forced = pool.find((e) => e.forced);
  if (forced) return forced;
  return (
    weightedPick(s, pool, (e) =>
      (e.weightMods ?? []).reduce((w, m) => (matches(s, m.when) ? w * m.x : w), e.weight ?? 10),
    ) ?? null
  );
}
