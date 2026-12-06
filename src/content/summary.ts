// 엔딩 카드의 "이 생에서 일어난 일": 끝난 생의 플래그·사건·인물에서 몇 줄로 추려 낸다.
// 기록(LifeRecord)에 글로 저장되므로, 나중에 콘텐츠가 바뀌어도 그 생의 요약은 그대로 남는다.
import { BALANCE } from './balance';
import { CONTRACTORS } from './contractors';
import { familyOf } from './families';
import { RANKS } from './ranks';
import { josa } from '../engine/life';
import type { LifeState } from '../engine/types';

export type SummaryRow = [label: string, text: string];

const has = (s: LifeState, f: string) => s.flags.includes(f);

/** 세력 이야기: 어디까지 갔고 어떻게 끝냈나 */
function factionLine(s: LifeState): string | null {
  const lines: string[] = [];
  // 해방회
  if (has(s, 'lib_end')) lines.push(has(s, 'lib_truth') ? '해방회에서 리세트의 진실을 세상에 알렸다' : '해방회에서 리세트의 진실을 보았다');
  else if (has(s, 'lib_2')) lines.push('해방회와 함께 계약소 보관소를 털었다');
  else if (has(s, 'lib_1')) lines.push(has(s, 'faction_severance') ? '해방회의 실을 손목에 감았다' : '해방회에 들었다가 떠났다');
  else if (has(s, 'faction_severance')) lines.push('해방회의 집회에 나갔다');
  // 포식자 길드
  if (has(s, 'gorrin_reclaimed')) lines.push('길드의 시장에서 할아버지의 계약체를 되찾았다');
  if (has(s, 'guild_master')) lines.push('포식자 길드의 길드장이 되었다');
  else if (has(s, 'guild_exposed')) lines.push('포식자 길드의 진실을 세상에 폭로했다');
  else if (has(s, 'sealed_by_self')) lines.push('봉인 앞에 제 그림자를 내밀었다');
  else if (has(s, 'market_burned')) lines.push('길드의 시장에서 병을 모두 깨뜨렸다');
  else if (has(s, 'pred_1') && !has(s, 'gorrin_reclaimed')) lines.push('포식자 길드의 사냥에 나섰다');
  // 신전파
  if (has(s, 'temple_reform')) lines.push('신전을 갈라 우물가에 새 신전을 세웠다');
  else if (has(s, 'high_priest')) lines.push('신전의 대신관이 되었다');
  else if (has(s, 'relic_spoke')) lines.push('신의 손가락뼈와 이야기를 나눴다');
  else if (has(s, 'relic_sold')) lines.push('신의 성유물을 팔았다');
  else if (has(s, 'temple_1')) lines.push('신전파에 서약했다');
  // 감찰관
  if (has(s, 'ledger_extended')) lines.push('원장에 새 장을 덧붙여 도시의 끝을 미뤘다');
  else if (has(s, 'contract_torn') && has(s, 'insp_end')) lines.push('계약소의 원장을 불태웠다');
  else if (has(s, 'insp_end')) lines.push('원장의 비밀을 홀로 지켰다');
  else if (has(s, 'insp_traitor')) lines.push('감찰관이면서 소탕 명단을 흘렸다');
  else if (has(s, 'faction_inspectors')) lines.push('감찰관의 휘장을 달았다');
  if (has(s, 'informer')) lines.push('밀고로 계단을 올랐다');
  return lines.length ? lines.slice(0, 3).join(' · ') : null;
}

/** 계약체의 비밀 (secrets.ts) */
const SECRETS: Record<string, string> = {
  sp_demon_deal: '최초의 거래', sp_spirit_wind: '바람의 끝', sp_god_altar: '부활의 제단', sp_beast_awaken: '완전한 각성', sp_singer_song: '마지막 노래',
  sp_hungry_full: '배부른 밤', sp_wraith_name: '망령의 이름', sp_mirror_true: '진짜는 누구인가', sp_ledger_misprint: '장부의 오기',
};
const OMENS: Record<string, string> = { demon_omen: 'sp_demon_deal', spirit_omen: 'sp_spirit_wind', god_omen: 'sp_god_altar', beast_omen: 'sp_beast_awaken', singer_omen: 'sp_singer_song' };

/** 세 사람: 만난 사람만, 그 사람의 계약체와 끝내 어떤 사이였는지 */
function peopleLine(s: LifeState): string | null {
  if (!s.npcs) return null;
  const kind = (who: 'friend' | 'rival' | 'love') => (s.npcKinds ? `(${CONTRACTORS[s.npcKinds[who]].name}의 계약자)` : '');
  const out: string[] = [];
  if (has(s, 'met_friend')) {
    const how = has(s, 'shadow_siblings') ? '그림자를 나눈 벗' : has(s, 'lost_friend') ? '멀어진 벗' : has(s, 'kept_friend') ? '끝까지 지킨 벗' : '벗';
    out.push(`${how} ${s.npcs.friend}${kind('friend')}`);
  }
  if (has(s, 'met_rival')) out.push(`${has(s, 'rival_ally') ? '손잡은 맞수' : '맞수'} ${s.npcs.rival}${kind('rival')}`);
  if (has(s, 'met_love')) {
    const how = has(s, 'partner') ? '함께 산 사람' : has(s, 'lover') ? '연인' : '마음이 가던 사람';
    out.push(`${how} ${s.npcs.love}${kind('love')}`);
  }
  return out.length ? out.join(' · ') : null;
}

export function lifeSummary(s: LifeState): SummaryRow[] {
  const rows: SummaryRow[] = [];
  const fam = familyOf(s.family);
  if (fam) rows.push(['가문', `${fam.name}${has(s, 'bloodline') ? ` · 핏줄의 그림자 ${josa(CONTRACTORS[s.contractor.kind].name, '을')} 이었다` : ''}`]);
  const born = RANKS[s.birthRank ?? s.rank]?.name;
  const now = RANKS[s.rank]?.name;
  const ancient = has(s, 'era_ancient'); // 천 년 전: 신분도 수명도 없던 시절
  if (ancient) rows.push(['시대', '천 년 전, 칼데온 · 그림자가 둘인 첫 아이']);
  else if (has(s, 'era_risette')) rows.push(['신분', has(s, 'rs_founded') ? '백 년 전 우물의 사다리꾼 딸로 태어나 해방회를 세웠다' : '백 년 전 우물의 사다리꾼 딸로 태어났다']);
  else if (has(s, 'era_royal')) rows.push(['신분', has(s, 'ry_crowned') ? '국왕의 셋째로 태어나 하이델의 왕관을 썼다' : '국왕의 셋째로 태어났다']);
  else if (born && now) rows.push(['신분', born === now ? `${born}에서 나서 끝까지 그 계단에 있었다` : `${born} → ${now}`]);
  const f = factionLine(s);
  if (f) rows.push(['세력', f]);
  const seenSecrets = Object.keys(SECRETS).filter((id) => s.seen.includes(id)).map((id) => SECRETS[id]);
  const omensOnly = Object.entries(OMENS).filter(([flag, id]) => has(s, flag) && !s.seen.includes(id)).map(([, id]) => SECRETS[id]);
  if (seenSecrets.length) rows.push(['비밀', `${CONTRACTORS[s.contractor.kind].name}의 비밀 「${seenSecrets.join('」「')}」`]);
  else if (omensOnly.length) rows.push(['비밀', `「${omensOnly[0]}」의 조짐까지 보았다`]);
  const p = peopleLine(s);
  if (p) rows.push(['사람들', p]);
  const used = BALANCE.lastWords - s.lastWords;
  rows.push(['혈서', used ? `${used}줄을 피로 썼다${s.twists ? ` (뒤틀린 것 ${s.twists})` : ''}${ancient ? '' : ` · 정산의 날이 ${used * BALANCE.lifespan.oathCut}년 앞당겨졌다`}` : '한 줄도 쓰지 않았다']);
  if (s.losses.length) rows.push(['잃은 것', s.losses.length > 3 ? `${s.losses.slice(0, 3).join(', ')} 외 ${s.losses.length - 3}가지` : s.losses.join(', ')]);
  return rows;
}
