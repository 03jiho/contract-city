import { BALANCE } from '../content/balance';
import { tieOf } from '../content/contractors';
import { bondOf } from './affinity';
import { tierOf } from './traits';
import type { Condition, LifeState, Tier, TraitId } from './types';

const entries = (o: Partial<Record<TraitId, Tier>>) => Object.entries(o) as [TraitId, Tier][];

export function matches(s: LifeState, c?: Condition): boolean {
  if (!c) return true;
  if (c.tierMin && entries(c.tierMin).some(([t, v]) => tierOf(s.traits[t]) < v)) return false;
  if (c.tierMax && entries(c.tierMax).some(([t, v]) => tierOf(s.traits[t]) > v)) return false;
  if (c.kind && !c.kind.includes(s.contractor.kind)) return false;
  if (c.district && !c.district.includes(s.district)) return false;
  if (c.family && (!s.family || !c.family.includes(s.family))) return false;
  if (c.tie) {
    const other = s.npcKinds?.[c.tie.who];
    if (!other || tieOf(s.contractor.kind, other) !== c.tie.rel) return false;
  }
  if (c.flags?.some((f) => !s.flags.includes(f))) return false;
  if (c.notFlags?.some((f) => s.flags.includes(f))) return false;
  if (c.titles && !c.titles.some((t) => s.titles.includes(t))) return false;
  if (c.notTitles?.some((t) => s.titles.includes(t))) return false;
  if (c.bond && !c.bond.includes(bondOf(s))) return false;
  if (c.rankMin != null && s.rank < c.rankMin) return false;
  if (c.rankMax != null && s.rank > c.rankMax) return false;
  if (c.gradeMin != null && s.contractor.grade < c.gradeMin) return false;
  if (c.gradeMax != null && s.contractor.grade > c.gradeMax) return false;
  if (c.treasure && (!s.treasure || !c.treasure.includes(s.treasure))) return false;
  if (c.affinityMin != null && s.affinity < c.affinityMin) return false;
  if (c.dominanceMin != null && s.dominance < c.dominanceMin) return false;
  if (c.dominanceMax != null && s.dominance > c.dominanceMax) return false;
  if (c.tollMin != null && s.toll < c.tollMin) return false;
  if (c.tollMax != null && s.toll > c.tollMax) return false;
  if (c.lastWordsMin != null && s.lastWords < c.lastWordsMin) return false;
  if (c.lastWordsUsedMin != null && BALANCE.lastWords - s.lastWords < c.lastWordsUsedMin) return false;
  if (c.ageMin != null && s.age < c.ageMin) return false;
  if (c.ageMax != null && s.age > c.ageMax) return false;
  if (c.any && !c.any.some((sub) => matches(s, sub))) return false;
  return true;
}
