// 콘텐츠 정적 검증: npm run check
import { STAGES } from '../src/content/balance';
import { ENDINGS, FINAL_EVENT } from '../src/content/endings';
import { GUARD_EVENTS } from '../src/content/guards';
import { EVENTS, FILLERS } from '../src/content/events';
import { ENGINE_FLAGS, PLACEHOLDERS } from '../src/engine/life';
import { VOICES } from '../src/content/voices';
import { inStage } from '../src/engine/select';
import type { Condition, Effects } from '../src/engine/types';

const errors: string[] = [];
const warns: string[] = [];

// id 중복
const ids = new Set<string>();
for (const e of EVENTS) {
  if (ids.has(e.id)) errors.push(`중복 id: ${e.id}`);
  ids.add(e.id);
}

const texts: [string, string][] = [];
const conds: [string, Condition][] = [];
const effects: Effects[] = [];

for (const e of [...EVENTS, ...GUARD_EVENTS]) {
  // {variant}는 variants 중 하나로 바뀐다: 후보마다 펼쳐서 검사 (variants 없이 {variant}만 쓰면 알 수 없는 치환으로 잡힌다)
  for (const t of e.variants ? e.variants.map((v) => e.text.replace('{variant}', v)) : [e.text]) texts.push([e.id, t]);
  if (e.when) conds.push([e.id, e.when]);
  e.weightMods?.forEach((m) => conds.push([e.id, m.when]));
  if (e.effects) effects.push(e.effects);
  if (e.next && !ids.has(e.next)) errors.push(`${e.id}: next "${e.next}" 이벤트 없음`);
  if (e.choices && e.choices.length > 9) errors.push(`${e.id}: 선택지가 9개 초과`);
  if (e.choices?.length && e.choices.every((c) => c.when)) warns.push(`${e.id}: 모든 선택지에 조건이 있음 → 선택지 0개가 되면 자동 진행됨`);
  e.choices?.forEach((c, i) => {
    const where = `${e.id}#${i + 1}`;
    texts.push([where, c.text]);
    if (c.result) texts.push([where, c.result]);
    if (c.when) conds.push([where, c.when]);
    if (c.effects) effects.push(c.effects);
    if (c.risk) { effects.push(c.risk.effects); texts.push([where, c.risk.result]); }
    if (c.next && !ids.has(c.next)) errors.push(`${where}: next "${c.next}" 이벤트 없음`);
    if (c.hint && /\d/.test(c.hint)) errors.push(`${where}: 힌트에 숫자 금지 (선택 결과는 불투명하게)`);
  });
}
texts.push([FINAL_EVENT.id, FINAL_EVENT.text]);
for (const [id, e] of Object.entries(ENDINGS)) texts.push([`ending:${id}`, e.text], [`ending:${id}`, e.choiceText]);
FILLERS.forEach((f, i) => {
  texts.push([`filler#${i}`, f.text]);
  if (f.when) conds.push([`filler#${i}`, f.when]);
});

// 치환 변수 오타
for (const [where, t] of texts) {
  for (const m of t.matchAll(/\{(\w+)(?::[^}]*)?\}/g)) {
    if (!PLACEHOLDERS.includes(m[1])) errors.push(`${where}: 알 수 없는 치환 {${m[1]}}`);
    const say = m[0].match(/^\{say:(\w+)\}$/);
    if (say && !VOICES[say[1]]) errors.push(`${where}: voices.ts에 없는 대사 {say:${say[1]}}`);
  }
}

// 조건에만 쓰이고 아무도 세우지 않는 플래그
const setFlags = new Set([...ENGINE_FLAGS, ...effects.flatMap((fx) => fx.flags ?? [])]);
for (const [where, c] of conds) {
  for (const f of [...(c.flags ?? []), ...(c.notFlags ?? [])]) {
    if (!setFlags.has(f)) warns.push(`${where}: 플래그 "${f}"를 세우는 곳이 없음`);
  }
}

// 단계별 이벤트 수 < 슬롯 수 → 고갈
for (const s of STAGES) {
  const n = EVENTS.filter((e) => inStage(e.stage, s.id)).length;
  if (n < s.slots) warns.push(`${s.name}: 이벤트 ${n}개 < 슬롯 ${s.slots}개 (고갈 발생)`);
  if (!FILLERS.some((f) => inStage(f.stage, s.id) && !f.when)) warns.push(`${s.name}: 조건 없는 filler 없음`);
}

console.log(`이벤트 ${EVENTS.length}개, filler ${FILLERS.length}개 검사`);
for (const w of warns) console.log(`⚠  ${w}`);
for (const e of errors) console.log(`✖  ${e}`);
console.log(errors.length ? `\n오류 ${errors.length}개` : '\n오류 없음');
process.exit(errors.length ? 1 : 0);
