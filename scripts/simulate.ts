// 수천 판 자동 플레이: npm run sim -- --runs 2000 --policy all --seed 1
//   --policy random | first | seek:cold | seek:cold+ambition | all (random + 성향/조합 추구 정책 전부)
// 오류(데드엔드, 도달 불가 엔딩/칭호, 한 번도 안 나온 이벤트)가 있으면 exit 1.
import { writeFileSync } from 'node:fs';
import { STAGES } from '../src/content/balance';
import { ENDINGS, FINAL_EVENT } from '../src/content/endings';
import { EVENTS } from '../src/content/events';
import { TITLES } from '../src/content/titles';
import { bondOf } from '../src/engine/affinity';
import { eventById, newLife, runToEnd } from '../src/engine/life';
import { rand } from '../src/engine/rng';
import { TRAITS } from '../src/engine/traits';
import type { EndingId, LifeState, TraitId, VisibleChoice } from '../src/engine/types';

const arg = (k: string, d: string) => {
  const i = process.argv.indexOf(`--${k}`);
  return i > 0 ? process.argv[i + 1] : d;
};
const RUNS = Number(arg('runs', '2000'));
const SEED = Number(arg('seed', '1'));
const POLICY = arg('policy', 'all');

type Policy = (choices: VisibleChoice[], s: LifeState) => number;

function makePolicy(spec: string, r: { rng: number }): Policy {
  const randomPick: Policy = (c) => c[Math.floor(rand(r) * c.length)].index;
  if (spec === 'random') return randomPick;
  if (spec === 'first') return (c) => c[0].index;
  // 고삐: 혈서를 아끼고 주도권이 가장 오르는 선택 (첫 계약자를 노리는 플레이)
  if (spec === 'reins') return (c) => {
    const pool = c.filter((x) => !x.lastWord);
    return (pool.length ? pool : c).reduce((a, b) => ((b.dominance ?? 0) > (a.dominance ?? 0) ? b : a)).index;
  };
  if (spec.startsWith('seek:')) {
    const targets = spec.slice(5).split('+') as TraitId[];
    return (choices, s) => {
      const ev = eventById(s.awaiting!)!;
      let best = -Infinity;
      let picks: number[] = [];
      for (const c of choices) {
        const tr = ev.choices![c.index].effects?.traits ?? {};
        const score = targets.reduce((a, t) => a + (tr[t] ?? 0), 0);
        if (score > best) [best, picks] = [score, [c.index]];
        else if (score === best) picks.push(c.index);
      }
      return picks[Math.floor(rand(r) * picks.length)];
    };
  }
  throw new Error(`unknown policy ${spec}`);
}

interface Stats {
  policy: string;
  runs: number;
  deadEnds: string[];
  endings: Record<string, number>;
  available: Record<string, number>;
  settlementOnly: number;
  bonds: Record<string, number>;
  titlesEver: Record<string, number>;
  events: Record<string, number>;
  exhausted: number;
  earlyDeaths: number;
  ageSum: number;
  tollSum: number;
  lastWordsUsed: number;
  twists: number;
  noTitleLives: number;
}

const inc = (o: Record<string, number>, k: string) => (o[k] = (o[k] ?? 0) + 1);

function run(policy: string, runs: number): Stats {
  const st: Stats = {
    policy, runs, deadEnds: [], endings: {}, available: {}, settlementOnly: 0, bonds: {}, titlesEver: {}, events: {},
    exhausted: 0, earlyDeaths: 0, ageSum: 0, tollSum: 0, lastWordsUsed: 0, twists: 0, noTitleLives: 0,
  };
  const r = { rng: SEED * 7919 + policy.length };
  const inner = makePolicy(policy, r);
  // 정산의 날에 어떤 엔딩이 "고를 수 있었는지"를 기록 (선택 결과와 별개)
  const pol: Policy = (choices, s) => {
    if (s.awaiting === FINAL_EVENT.id) {
      reachedFinal = true;
      const avail = choices.map((c) => FINAL_EVENT.choices![c.index].effects!.ending!);
      for (const e of avail) inc(st.available, e);
      if (avail.length === 1) st.settlementOnly++;
    }
    return inner(choices, s);
  };
  let reachedFinal = false;
  for (let i = 0; i < runs; i++) {
    const seed = SEED * 1_000_003 + i;
    reachedFinal = false;
    let s: LifeState;
    try {
      // 다회차 상황도 섞어 본다: 지난 생 / 물려받은 그림자 / 누적된 도시 상태
      const worlds = ['world_ruined', 'world_sealed', 'world_severance', 'world_throne', 'world_first_pact', 'world_well_eye', 'world_kaldeon', 'world_kingless', 'world_risette_swap', 'world_risette_empty', 'world_risette_hanged'];
      const opts = {
        past: i % 4 === 1 ? { name: '지난 생', contractor: 'demon' as const, ending: 'settlement' as const } : undefined,
        inherit: i % 10 === 3 ? { kind: 'wraith' as const, rank: i % 10, pastName: '부모' } : undefined,
        world: worlds.filter((_, k) => (i >> k) % 5 === 0),
      };
      s = runToEnd(newLife(seed, undefined, opts), pol);
    } catch (e) {
      st.deadEnds.push(`${seed}: ${(e as Error).message}`);
      continue;
    }
    inc(st.endings, s.ending!);
    inc(st.bonds, bondOf(s));
    for (const t of s.titlesEver) inc(st.titlesEver, t);
    if (!s.titlesEver.length) st.noTitleLives++;
    for (const id of s.seen) inc(st.events, id);
    st.exhausted += s.exhausted;
    if (!reachedFinal) st.earlyDeaths++;
    st.ageSum += s.age;
    st.tollSum += s.toll;
    st.lastWordsUsed += 3 - s.lastWords;
    st.twists += s.twists;
  }
  return st;
}

const pct = (n: number, d: number) => `${((100 * n) / Math.max(1, d)).toFixed(1)}%`;

// ── 실행
const policies =
  POLICY === 'all'
    ? [
        'random',
        ...TRAITS.map((t) => `seek:${t}`),
        ...TITLES.filter((t) => Object.keys(t.rule.min ?? {}).length >= 2).map((t) => `seek:${Object.keys(t.rule.min!).join('+')}`),
        'seek:ambition+impulse+cold', 'seek:devotion+compassion+suspicion',
        'reins',
      ]
    : [POLICY];

const t0 = Date.now();
const all = policies.map((p) => run(p, p === 'random' || POLICY !== 'all' ? RUNS : Math.ceil(RUNS / 4)));
const base = all[0];
const slotsPerLife = STAGES.reduce((a, s) => a + s.slots, 0);

console.log(`\n== ${base.policy} 정책 ${base.runs}판 (seed ${SEED}) ==`);
console.log(`평균 사망 나이 ${(base.ageSum / base.runs).toFixed(1)} · 평균 대가 ${(base.tollSum / base.runs).toFixed(1)} · 조기 정산 ${pct(base.earlyDeaths, base.runs)}`);
console.log(`마지막 한마디 평균 ${(base.lastWordsUsed / base.runs).toFixed(2)}회 사용 · 뒤틀림 ${pct(base.twists, base.lastWordsUsed)} · 고갈 ${pct(base.exhausted, base.runs * slotsPerLife)} · 칭호 0개로 끝남 ${pct(base.noTitleLives, base.runs)}`);
console.log('\n엔딩');
console.table(Object.fromEntries(Object.keys(ENDINGS).map((e) => [ENDINGS[e as EndingId].name, { 선택됨: pct(base.endings[e] ?? 0, base.runs), 선택가능: pct(base.available[e] ?? 0, base.runs) }])));
console.log(`정산밖에 고를 수 없었던 판: ${pct(base.settlementOnly, base.runs)}`);
console.log('관계 단계');
console.table(Object.fromEntries(Object.entries(base.bonds).map(([k, v]) => [k, pct(v, base.runs)])));
console.log('칭호 (한 번이라도 얻은 비율)');
console.table(Object.fromEntries(TITLES.map((t) => [t.name, pct(base.titlesEver[t.id] ?? 0, base.runs)])));

const errors: string[] = [];
const warns: string[] = [];
for (const s of all) for (const d of s.deadEnds.slice(0, 3)) errors.push(`[${s.policy}] 데드엔드 ${d}`);

const reached = (pick: (s: Stats) => Record<string, number>, id: string) => all.some((s) => (pick(s)[id] ?? 0) > 0);
// 종언(0.4%) 전용 결말은 표본이 너무 적어 여기서 보지 않는다. tests/engine.test.ts가 종언을 강제로 붙여 검증한다.
// 천 년 전(비밀 이름 '하이델')·왕(비밀 이름 '아델리크')의 결말·사건도 무작위 출생에는 나오지 않는다. tests/engine.test.ts가 따로 검증한다.
const CALAMITY_ONLY = ['devoured', 'rampage', 'calamity_seal', 'calamity_end', 'conquest', 'ancient_first', 'ancient_well', 'ancient_ruin', 'royal_seal', 'royal_last', 'royal_tower', 'risette_swap', 'risette_empty', 'risette_hanged'];
for (const e of Object.keys(ENDINGS)) {
  if (!CALAMITY_ONLY.includes(e) && !reached((s) => s.endings, e)) errors.push(`도달 불가 엔딩: ${ENDINGS[e as EndingId].name}`);
}
for (const t of TITLES) {
  if (reached((s) => s.titlesEver, t.id)) continue;
  (t.hidden ? warns : errors).push(`도달 불가 칭호: ${t.name}${t.hidden ? ' (숨김)' : ''}`);
}
// 종언 전용 사건(kind: calamity)도 표본이 적어 여기서 보지 않는다 (tests/engine.test.ts가 종언을 강제로 붙여 검증)
const calamityOnly = (e: (typeof EVENTS)[number]) => e.when?.kind?.length === 1 && e.when.kind[0] === 'calamity' || e.id === 'x_dominion' || !!e.era;
for (const e of EVENTS) if (!calamityOnly(e) && !reached((s) => s.events, e.id)) errors.push(`한 번도 안 나온 이벤트: ${e.id}`);

if (base.exhausted / (base.runs * slotsPerLife) > 0.05) warns.push(`고갈률 ${pct(base.exhausted, base.runs * slotsPerLife)} > 5%`);
if (base.settlementOnly / base.runs > 0.6) warns.push(`엔딩 편중: 정산밖에 고를 수 없는 판 ${pct(base.settlementOnly, base.runs)} > 60%`);
for (const e of Object.keys(ENDINGS)) {
  const def = ENDINGS[e as EndingId];
  if (def.rarity === 'rare' || def.rarity === 'legendary' || def.final === false) continue; // 드문 게 정상
  const n = base.available[e] ?? 0;
  if (n / base.runs < 0.05) warns.push(`희귀 엔딩: ${ENDINGS[e as EndingId].name} 선택 가능 ${pct(n, base.runs)} < 5% (무작위 정책)`);
}
for (const t of TITLES) {
  const n = base.titlesEver[t.id] ?? 0;
  if (n / base.runs > 0.4) warns.push(`칭호 편중: ${t.name} ${pct(n, base.runs)} > 40%`);
}

console.log(`\n정책 ${all.length}개, 총 ${all.reduce((a, s) => a + s.runs, 0)}판, ${((Date.now() - t0) / 1000).toFixed(1)}초`);
for (const w of warns) console.log(`⚠  ${w}`);
for (const e of errors) console.log(`✖  ${e}`);
console.log(errors.length ? `\n오류 ${errors.length}개` : '\n오류 없음');

writeFileSync('sim-report.json', JSON.stringify({ seed: SEED, runs: RUNS, errors, warns, policies: all }, null, 2));
process.exit(errors.length ? 1 : 0);
