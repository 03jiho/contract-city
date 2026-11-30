import { BALANCE } from '../content/balance';
import { CONTRACTORS } from '../content/contractors';
import type { BondStage, ContractorKind, LifeState, TraitId, Traits } from './types';

export function bondOf(s: Pick<LifeState, 'affinity' | 'dominance'>): BondStage {
  const [companion, accomplice, top] = BALANCE.bondThresholds;
  if (s.affinity < companion) return 'bound';
  if (s.affinity < accomplice) return 'companion';
  if (s.affinity < top) return 'accomplice';
  return s.dominance >= 0 ? 'master' : 'mastered';
}

/** 계약체가 좋아하는 성향이 오르면 친화도가 오르고, 싫어하는 성향이 오르면 내려간다. */
export function affinityFromTraits(kind: ContractorKind, delta: Partial<Traits>): number {
  const prefers = CONTRACTORS[kind].prefers;
  let sum = 0;
  for (const [t, w] of Object.entries(prefers) as [TraitId, number][]) sum += w * (delta[t] ?? 0);
  return sum * BALANCE.affinityK;
}
