import { BALANCE } from '../content/balance';
import type { TierChange, Tier, TraitId, Traits } from './types';

export const TRAITS: readonly TraitId[] = ['cold', 'compassion', 'ambition', 'suspicion', 'impulse', 'devotion'];

export const tierOf = (v: number): Tier => (v >= 75 ? 3 : v >= 50 ? 2 : v >= 25 ? 1 : 0);

const clamp = (v: number) => Math.max(0, Math.min(100, v));

/** traits를 직접 수정하고, 단계가 바뀐 성향 목록을 돌려준다. 상쇄는 원래 delta 기준(연쇄 없음). */
export function applyTraits(traits: Traits, delta: Partial<Traits>): TierChange[] {
  const before = { ...traits };
  for (const t of TRAITS) traits[t] = clamp(traits[t] + (delta[t] ?? 0));
  for (const [a, b, k] of BALANCE.opposites) {
    const da = delta[a] ?? 0;
    const db = delta[b] ?? 0;
    if (da > 0) traits[b] = clamp(traits[b] - da * k);
    if (db > 0) traits[a] = clamp(traits[a] - db * k);
  }
  return TRAITS.filter((t) => tierOf(before[t]) !== tierOf(traits[t])).map((t) => ({
    trait: t,
    from: tierOf(before[t]),
    to: tierOf(traits[t]),
  }));
}
