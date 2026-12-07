import { BALANCE } from '../content/balance';
import { TITLES } from '../content/titles';
import { TRAITS } from './traits';
import type { LifeState, TitleDef, TitleRule, Traits } from './types';

const GROUP_ORDER = { special: 0, triple: 1, single: 2, combo: 3 };
export const TITLE_BY_ID = new Map(TITLES.map((t) => [t.id, t]));

/** slack: 이미 가진 칭호는 기준보다 slack만큼 낮아져야 잃는다(깜빡임 방지). */
export function ruleHolds(rule: TitleRule, traits: Traits, stageIndex: number, slack = 0): boolean {
  if ((rule.fromStage ?? 0) > stageIndex) return false;
  if (rule.min && Object.entries(rule.min).some(([t, v]) => traits[t as keyof Traits] < v! - slack)) return false;
  if (rule.allBelow != null && TRAITS.some((t) => traits[t] >= rule.allBelow! + slack)) return false;
  if (rule.between && TRAITS.some((t) => traits[t] < rule.between![0] - slack || traits[t] > rule.between![1] + slack)) return false;
  if (rule.countAbove) {
    const [th, n] = rule.countAbove;
    if (TRAITS.filter((t) => traits[t] >= th - slack).length < n) return false; // 화면의 '깊음'(75 이상)과 같은 기준
  }
  return true;
}

function score(d: TitleDef, s: LifeState): number {
  const sum = Object.keys(d.rule.min ?? {}).reduce((a, t) => a + s.traits[t as keyof Traits], 0);
  return sum + (s.titles.includes(d.id) ? BALANCE.titleHeldBonus : 0);
}

/** 칭호를 다시 판정해 s.titles를 갱신하고, 얻은/잃은 칭호를 돌려준다. */
export function evaluateTitles(s: LifeState): { gained: TitleDef[]; lost: TitleDef[] } {
  const next = TITLES.filter((d) =>
    ruleHolds(d.rule, s.traits, s.stageIndex, s.titles.includes(d.id) ? BALANCE.titleSlack : 0),
  )
    .sort((a, b) => GROUP_ORDER[a.group] - GROUP_ORDER[b.group] || score(b, s) - score(a, s))
    .slice(0, BALANCE.maxTitles)
    .map((d) => d.id);
  const gained = next.filter((id) => !s.titles.includes(id)).map((id) => TITLE_BY_ID.get(id)!);
  const lost = s.titles.filter((id) => !next.includes(id)).map((id) => TITLE_BY_ID.get(id)!);
  s.titles = next;
  for (const id of next) if (!s.titlesEver.includes(id)) s.titlesEver.push(id);
  return { gained, lost };
}
