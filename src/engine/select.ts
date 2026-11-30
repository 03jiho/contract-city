import { STAGES } from '../content/balance';
import { matches } from './conditions';
import { weightedPick } from './rng';
import type { EventDef, LifeState, Stage } from './types';

export const inStage = (s: Stage | Stage[] | undefined, stage: Stage) =>
  s === undefined || (Array.isArray(s) ? s.includes(stage) : s === stage);

/**
 * 1) 연쇄(pendingNext)  2) 조건을 만족한 forced 이벤트  3) 가중 추첨.
 * 후보가 없으면 null → 호출 쪽에서 filler로 대체(고갈).
 */
export function selectEvent(s: LifeState, events: readonly EventDef[], byId: Map<string, EventDef>): EventDef | null {
  if (s.pendingNext) {
    const chained = byId.get(s.pendingNext);
    s.pendingNext = null;
    if (chained && !s.seen.includes(chained.id)) return chained;
  }
  const stage = STAGES[s.stageIndex].id;
  const pool = events.filter((e) => inStage(e.stage, stage) && !s.seen.includes(e.id) && matches(s, e.when));
  const forced = pool.find((e) => e.forced);
  if (forced) return forced;
  return (
    weightedPick(s, pool, (e) =>
      (e.weightMods ?? []).reduce((w, m) => (matches(s, m.when) ? w * m.x : w), e.weight ?? 10),
    ) ?? null
  );
}
