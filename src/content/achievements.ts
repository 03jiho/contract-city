// 업적. 생애가 끝날 때(ui/storage.ts recordLife) 판정하고 도감에 모은다. live 업적은 생 도중 조건을 채우는 순간 바로 얻는다.
// hidden: 얻기 전까지 이름과 설명이 "???"로 보인다.
import { bondOf } from '../engine/affinity';
import { BASIC_KINDS } from './contractors';
import { SECRET_IDS } from './events/secrets';
import { lifespanOf } from '../engine/life';
import type { LifeState } from '../engine/types';
import { ENDINGS } from './endings';

export interface AchievementCtx {
  s: LifeState; // 막 끝난 생
  endingsSeen: string[]; // 이번 생까지 본 엔딩
  contractorsMet: string[]; // 이번 생까지 만난 계약체
  lineageDepth: number; // 이번 생까지 이어진 계보의 대 수 (물려받지 않았으면 1)
  eventsSeen: string[]; // 이번 생까지 도감에 기록된 사건
  dailyStreak: number; // 이번 생이 오늘의 운명이면, 그날까지 이어진 연속 일수 (아니면 0)
}

export type AchievementCat = 'life' | 'blood' | 'rank' | 'bond' | 'record' | 'hidden';
/** 도감 업적 탭에 보이는 순서와 이름 */
export const ACH_CATS: [AchievementCat, string][] = [
  ['life', '생과 결말'],
  ['blood', '혈서'],
  ['rank', '계단'],
  ['bond', '그것과 당신'],
  ['record', '기록'],
  ['hidden', '숨겨진 업적'],
];

export interface AchievementDef {
  id: string;
  name: string;
  desc: string;
  hint: string; // 잠겨 있을 때 도감에 보이는 길잡이
  cat: AchievementCat; // 도감 업적 탭의 분류
  hidden?: boolean;
  /** 생 도중에도 판정한다: 조건을 채우는 순간 바로 얻는다 (ui/storage.ts unlockLive). 생을 마쳐야 알 수 있는 업적은 생략 */
  live?: boolean;
  test: (c: AchievementCtx) => boolean;
}

const peakRank = (s: LifeState) => Math.max(s.rank, ...(s.rankHistory ?? []).map(([, r]) => r));
const lowRank = (s: LifeState) => Math.min(s.rank, ...(s.rankHistory ?? []).map(([, r]) => r));
const FIRST_FIVE = ['demon', 'wraith', 'spirit', 'godRemnant', 'hungry'];

export const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'first_ledger', cat: 'life', name: '첫 장부', desc: '첫 생애를 마친다.', hint: '어떤 결말이든 좋다. 한 생을 끝까지 살아 보라.', test: () => true },
  { id: 'no_blood', cat: 'blood', name: '피 한 방울 없이', desc: '혈서를 한 줄도 쓰지 않고 정산의 날까지 산다.', hint: '혈서 선택지(붉은 테두리)를 끝까지 고르지 말고, 대가가 100에 닿지 않게 제 수명이 다할 때까지 버텨라.', test: ({ s }) => s.lastWords === 3 && s.age >= lifespanOf(s) },
  { id: 'three_lines', live: true, cat: 'blood', name: '세 줄의 피', desc: '혈서 세 줄을 모두 쓴다.', hint: '혈서 선택지를 세 번 고르라. 쓸 때마다 피의 대가가 커지니 대가가 쌓이기 전에.', test: ({ s }) => s.lastWords === 0 },
  { id: 'fine_print', live: true, cat: 'blood', name: '문구를 읽지 않은 자', desc: '혈서가 두 번 이상 뒤틀린다.', hint: '혈서를 여러 번 쓰라. 친밀이 낮을수록, 아귀·종언처럼 변덕스러운 계약체일수록 잘 뒤틀린다.', test: ({ s }) => s.twists >= 2 },
  { id: 'well_to_crown', live: true, cat: 'rank', name: '우물에서 왕관까지', desc: '이름 없는 우물에서 태어나 왕가의 계단에 오른다.', hint: '이름 없는 우물에서 태어나, 규격 외 재능·왕실 징병·혼란을 틈탄 출세 같은 기회를 잡아라.', test: ({ s }) => (s.birthRank ?? s.rank) <= 2 && peakRank(s) >= 12 },
  { id: 'fall', live: true, cat: 'rank', name: '추락', desc: '왕가의 계단에서 태어나 재의 골목 아래로 떨어진다.', hint: '왕가에서 태어나 몰락·추문·후계 다툼에서 지거나, 회랑을 스스로 떠나라.', test: ({ s }) => (s.birthRank ?? s.rank) >= 12 && lowRank(s) <= 5 },
  { id: 'reins', cat: 'bond', name: '고삐를 쥔 자', desc: '계약체를 지배한 채 생을 마친다.', hint: '친밀을 85 이상으로 올리면서, 혈서·명령조의 대답으로 주도권을 당신 쪽(+)에 두어라.', test: ({ s }) => bondOf(s) === 'master' },
  { id: 'voice', cat: 'bond', name: '그림자의 목소리', desc: '계약체에게 지배당한 채 생을 마친다.', hint: '친밀을 85 이상으로 올리되, 계약체에게 몸을 맡기는 선택으로 주도권을 그것 쪽(−)에 넘겨라.', test: ({ s }) => bondOf(s) === 'mastered' },
  { id: 'returned', live: true, cat: 'bond', name: '돌아온 그림자', desc: '떠났던 계약체와 다시 계약한다.', hint: '모든 성향이 옅어 계약체가 떠난 뒤(무색), 다시 한 성향을 깊게 키워 보라.', test: ({ s }) => s.flags.includes('shadow_returned') },
  { id: 'nameless', cat: 'life', name: '이름 없는 자', desc: '이름이 지워진 채 생을 마친다.', hint: '헌신을 깊게 키우고, 그 헌신으로 많은 대가를 치른 밤을 받아들여라.', test: ({ s }) => s.flags.includes('name_erased') },
  { id: 'kept', live: true, cat: 'blood', name: '끝까지 지킨 것', desc: '가장 아끼는 것을 혈서로 지켜 낸다.', hint: '가장 아끼는 것을 빼앗기려 할 때, 혈서로 지켜라.', test: ({ s }) => s.flags.includes('treasure_guarded') },
  { id: 'irregular', live: true, cat: 'rank', name: '규격 외', desc: '감정식에서 규격 외 판정을 받는다.', hint: '재능은 태어날 때 정해진다. 규격 외가 나올 때까지 여러 번 태어나 보라.', test: ({ s }) => s.contractor.grade === 6 && s.flags.includes('appraised') },
  { id: 'early', cat: 'life', name: '너무 이른 장부', desc: '노년기를 보지 못하고 정산된다.', hint: '대가를 쌓아 노년기 전에 정산되어 보라. 혈서로 죽음을 막지 않으면 된다.', test: ({ s }) => s.ending === 'settlement' && s.age < 55 },
  { id: 'legend', cat: 'life', name: '전설', desc: '전설의 결말에 닿는다.', hint: '첫 계약자는 혈서 세 줄을 끝까지 아끼고 고삐를 완전히 쥐어야, 왕좌는 계단의 꼭대기에 올라야 열린다.', test: ({ s }) => ENDINGS[s.ending!].rarity === 'legendary' },
  { id: 'thread_end', cat: 'life', name: '실마리의 끝', desc: '지난 생이 꿈으로 건넨 실마리를 따라가, 그 결말에 닿는다.', hint: '생이 끝날 때 남은 실마리를 기억해 두어라. 다음 생의 장년기에 그 꿈이 찾아온다.', test: ({ s }) => !!s.ending && s.flags.includes(`thread_${s.ending}`) },
  { id: 'five_shadows', live: true, cat: 'record', name: '다섯 그림자', desc: '악마·망령·정령·신의 잔재·아귀를 모두 만난다.', hint: '계약체는 무작위로 붙는다. 여러 번 태어나 다섯을 모두 만나라.', test: ({ contractorsMet }) => FIRST_FIVE.every((k) => contractorsMet.includes(k)) },
  { id: 'nine_secrets', live: true, cat: 'record', name: '아홉 개의 비밀', desc: '아홉 계약체의 특수 사건을 모두 본다.', hint: '계약체와 깊어지면 한 생에 한 번, 그 계약체만의 일이 일어난다. 큰일일수록 먼저 조짐이 오고, 친밀과 그 계약체가 좋아하는 성향이 아주 깊어야 한다.', test: ({ eventsSeen }) => SECRET_IDS.every((id) => eventsSeen.includes(id)) },
  { id: 'nine_shadows', live: true, cat: 'record', name: '아홉 그림자', desc: '추첨되는 아홉 계약체를 모두 만난다.', hint: '도플갱어, 아누비스, 베히모스, 세이렌은 핏줄을 따라 붙기도 한다. 가문을 바꿔 태어나 보라.', test: ({ contractorsMet }) => BASIC_KINDS.every((k) => contractorsMet.includes(k)) },
  { id: 'collector', cat: 'record', name: '장부 수집가', desc: '엔딩 여덟 가지를 본다.', hint: '정산의 날에 고를 수 있는 결말이 여럿이면, 매번 다른 것을 골라 보라.', test: ({ endingsSeen }) => endingsSeen.length >= 8 },
  { id: 'three_gen', cat: 'record', name: '삼대', desc: '한 가문이 3대째 그림자를 물려받는다.', hint: '「물려준 그림자」로 끝낸 뒤 "아이로 이어 태어나기"를 두 번 이어 가라.', test: ({ lineageDepth }) => lineageDepth >= 3 },
  { id: 'same_fate', cat: 'record', name: '같은 운명', desc: '운명 번호로 다시 태어나 생을 마친다.', hint: '엔딩 카드 아래의 운명 번호로 다시 태어나, 그 생을 끝까지 살아라.', test: ({ s }) => s.flags.includes('replayed') },
  { id: 'daily_fate', cat: 'record', name: '오늘의 운명', desc: '오늘의 운명을 끝까지 산다.', hint: '표지의 "오늘의 운명"으로 태어나, 그 생을 끝까지 살아라.', test: ({ s }) => s.flags.includes('daily') },
  { id: 'daily_week', cat: 'record', name: '일주일의 장부', desc: '오늘의 운명을 7일 연속으로 끝까지 산다.', hint: '하루도 거르지 말고, 날마다 오늘의 운명을 끝까지 살아라.', test: ({ dailyStreak }) => dailyStreak >= 7 },
  { id: 'heard_wish', live: true, cat: 'hidden', name: '천 년 만의 대답', desc: '계약체가 원하던 것을 끝내 듣는다.', hidden: true, hint: '어린 날 그것에게 원하는 것을 되물은 적이 있다면, 마지막 밤에 그 질문을 돌려주어라.', test: ({ s }) => s.flags.includes('heard_wish') },
  { id: 'thousand_years', cat: 'hidden', name: '천 년 전', desc: '그림자가 둘인 첫 아이의 생을 끝까지 산다.', hidden: true, hint: '이 도시의 이름은 원래 한 사람의 이름이었다. 이름 칸에 그 이름을 적어 보라.', test: ({ s }) => s.flags.includes('era_ancient') },
  { id: 'crown_leash', cat: 'hidden', name: '왕관은 고삐', desc: '국왕 아델리크의 생을 끝까지 산다.', hidden: true, hint: '지금 하이델의 은화에는 왕의 이름이 새겨져 있다. 이름 칸에 그 이름을 적어 보라.', test: ({ s }) => s.flags.includes('era_royal') },
  { id: 'hand_thread', cat: 'hidden', name: '손목의 실', desc: '해방회를 세운 리세트의 생을 끝까지 산다.', hidden: true, hint: '해방회는 백 년 동안 한 사람의 이름을 손목의 실에 묶어 전해 왔다. 이름 칸에 그 이름을 적어 보라.', test: ({ s }) => s.flags.includes('era_risette') },
  { id: 'seal_night', live: true, cat: 'hidden', name: '봉인이 갈라지던 밤', desc: '첫 계약의 봉인이 갈라진 도시에서 살아남는다.', hidden: true, hint: '드물게, 첫 계약의 봉인이 갈라지는 생이 있다. 그 밤을 살아 넘겨라.', test: ({ s }) => s.flags.includes('crisis_over') },
  { id: 'the_end', live: true, cat: 'hidden', name: '종언', desc: '세계를 끝낼 수 있는 것과 계약한다.', hidden: true, hint: '천 년에 한 번 붙는 규격 외의 그림자가 있다고 한다.', test: ({ s }) => s.contractor.kind === 'calamity' && s.flags.includes('appraised') }, // 감정식에서 정체가 드러난 뒤에
  { id: 'nameless_crown', cat: 'hidden', name: '이름 없는 왕', desc: '이름이 지워진 채 왕좌에 앉는다.', hidden: true, hint: '이름을 잃고도 멈추지 말고, 계단의 꼭대기까지 올라 왕좌에 앉아라.', test: ({ s }) => s.flags.includes('name_erased') && s.ending === 'throne' },
  { id: 'tamed_end', cat: 'hidden', name: '끝을 길들인 자', desc: '종언의 고삐를 쥐고 그 끝을 정한다.', hidden: true, hint: '세계를 끝낼 것이 깨어나는 날, 그때까지 쌓은 힘으로 고삐를 쥐어라.', test: ({ s }) => ['calamity_seal', 'calamity_end', 'conquest'].includes(s.ending!) },
];

export const ACHIEVEMENT_BY_ID = new Map(ACHIEVEMENTS.map((a) => [a.id, a]));
