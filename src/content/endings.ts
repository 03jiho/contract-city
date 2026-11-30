// 엔딩 5종. 노년기가 끝나면 정산의 날(FINAL_EVENT)에서 조건을 만족한 엔딩만 선택지로 나온다.
// 정산은 조건이 없어서 항상 고를 수 있다 → 데드엔드 없음.
import type { BondStage, EndingDef, EndingId, EventDef } from '../engine/types';

export const ENDINGS: Record<EndingId, EndingDef> = {
  settlement: {
    name: '정산',
    choiceText: '모든 대가를 치르고, 장부를 닫는다',
    text:
      '{contractor:은} 마지막 장부를 펼쳤다. 걷어갈 것은 거의 남아 있지 않았다.\n\n' +
      '{name:은} 조용히 눈을 감았다. 하이델의 어딘가에서 아이 하나가 첫 울음을 터뜨렸고, 그 숨에 무언가가 들러붙었다.',
  },
  dominion: {
    name: '지배',
    choiceText: '{contractor:을} 무릎 꿇린다',
    hint: '남은 마지막 한마디로 묶는다',
    // 관계를 쥐었거나, 거역할 수 없는 말을 둘 이상 아껴 두었을 때
    when: { any: [{ bond: ['master'] }, { lastWordsMin: 2, dominanceMin: 35 }] },
    text:
      '{name:은} 장부를 빼앗아 직접 펼쳤다. {contractor:은} 처음으로, 시늉이 아니라 진짜로 고개를 숙였다.\n\n' +
      '그날 밤 하이델의 모든 계약체가 동시에 몸을 떨었다. 천 년 만에 새로운 "첫 계약자"가 태어났다.',
  },
  fusion: {
    name: '융합',
    choiceText: '{contractor}의 안으로 걸어 들어간다',
    when: { any: [{ bond: ['mastered'] }, { affinityMin: 80, tollMin: 60 }] },
    text:
      '{name:은} 경계를 넘었다. 사람의 쪽에서 존재의 쪽으로. 혹은 그 둘 사이 어딘가로.\n\n' +
      '이후 재의 골목에는 그림자가 하나뿐인 무언가가 산다는 소문이 돌았다. 그것은 가끔 {name}의 이름에 대답한다.',
  },
  severance: {
    name: '해약',
    choiceText: '계약을 끊는다',
    hint: '남은 마지막 한마디 하나로 끊는다',
    // 해약파의 길을 걸었고, 끊을 말 하나를 끝까지 남겨 두었을 때
    when: { flags: ['faction_severance'], tierMin: { suspicion: 2 }, lastWordsMin: 1 },
    text:
      '해약파가 천 년 동안 꿈꾸던 일이 일어났다. {name}의 그림자가 둘에서 하나가 되었다.\n\n' +
      '{contractor:은} 비명을 지르지 않았다. 다만 오래 웃었다. 끊어진 계약의 자리로 무엇이 흘러들어올지, 도시는 아직 모른다.',
  },
  inheritance: {
    name: '계승',
    choiceText: '아이에게 물려준다',
    when: { flags: ['has_heir'], any: [{ tierMin: { devotion: 2 } }, { tierMin: { compassion: 2 } }] },
    text:
      '{name:은} 마지막 숨을 아이의 이마에 얹었다. {contractor:은} 잠시 망설이다가, 익숙한 그림자 속으로 미끄러져 들어갔다.\n\n' +
      '이야기는 끝나지 않는다. 다음 생에서, 그것은 당신을 기억할 것이다.',
  },
};

/** 엔딩 카드의 "당신과 계약체의 관계" 한 문장 */
export const BOND_SUMMARY: Record<BondStage, string> = {
  bound: '끝까지 당신은 그것의 계약자였고, 그것은 당신의 채권자였다.',
  companion: '당신과 그것은 서로의 침묵에 익숙해진, 오래된 동행이었다.',
  accomplice: '당신이 저지른 일의 절반은 그것의 것이었고, 그것이 저지른 일의 절반은 당신의 것이었다.',
  master: '마지막에 고삐를 쥔 것은 당신이었다.',
  mastered: '언제부터인가, 당신의 목소리로 말하는 것은 그것이었다.',
};

const ORDER: EndingId[] = ['dominion', 'fusion', 'severance', 'inheritance', 'settlement'];

export const FINAL_EVENT: EventDef = {
  id: 'final_reckoning',
  stage: 'elder',
  text:
    '정산의 날이 왔다. {contractor:이} 마지막 장부를 펼쳤다. 펜촉이 {name}의 이름 위에서 멈추었다.\n\n' +
    '남은 것은, 어떻게 끝낼 것인가뿐이었다.',
  choices: ORDER.map((id) => ({ text: ENDINGS[id].choiceText, hint: ENDINGS[id].hint, when: ENDINGS[id].when, effects: { ending: id } })),
};
