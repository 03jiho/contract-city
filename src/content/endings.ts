// 엔딩 10종.
//   - 정산의 날(FINAL_EVENT)에 조건을 만족한 엔딩만 선택지로 나온다. 정산은 조건이 없어 항상 고를 수 있다.
//   - final: false 인 엔딩(봉인, 무너진 도시)은 히든 사건 도중에만 도달한다.
//   - 엔딩마다 전면 연출(art·epitaph·rarity)과 회고(epilogue: 계층의 여정, 혈서, 가장 아끼던 것, 남긴 흔적)가 붙는다.
import type { BondStage, EndingDef, EndingId, EventDef } from '../engine/types';

export const ENDINGS: Record<EndingId, EndingDef> = {
  settlement: {
    name: '정산',
    epitaph: '장부의 마지막 칸이 채워졌다',
    rarity: 'common',
    art: 'end_book',
    choiceText: '모든 대가를 치르고, 장부를 닫는다',
    text:
      '{contractor:은} 마지막 장부를 펼쳤다. 걷어 갈 것은 거의 남아 있지 않았다. 남은 몇 줄을 마저 받아 적는 손이, 이상하게 조심스러웠다.\n\n' +
      '{name:은} 조용히 눈을 감았다. 같은 시각, 하이델 어딘가에서 아이 하나가 첫 울음을 터뜨렸고, 그 숨에 무언가가 들러붙었다.',
    aftermath: '장부는 계약소 지하 서고로 옮겨졌다. 같은 선반에 꽂힌 수만 권과 구별되지 않았다.',
  },
  quiet: {
    name: '작은 등불',
    epitaph: '장부 밖에도 삶은 있었다',
    rarity: 'uncommon',
    art: 'end_lamp',
    choiceText: '곁의 사람들 사이에서 조용히 눈을 감는다',
    // 대가를 크게 치르지 않았고, 곁에 남은 사람이 있을 때
    when: { tollMax: 60, any: [{ flags: ['partner'] }, { flags: ['lover'] }, { flags: ['has_heir'] }] },
    text:
      '정산의 날, {contractor:이} 장부를 펼쳤지만 {name:은} 그쪽을 보지 않았다. 곁에 앉은 사람들의 얼굴을 하나씩 보는 것으로 충분했다.\n\n' +
      '등불 하나가 켜져 있었다. 누군가 손을 잡았다. 계약은 끝까지 계약이었지만, 그 손만은 계약이 아니었다.',
    aftermath: '하이델의 장부에는 짧은 한 줄로 남았다. 그 집 창가에는 지금도 밤마다 작은 등불이 켜진다.',
  },
  inheritance: {
    name: '물려준 그림자',
    epitaph: '이야기는 끝나지 않는다',
    rarity: 'uncommon',
    art: 'end_heir',
    choiceText: '아이에게 물려준다',
    when: { flags: ['has_heir'], any: [{ tierMin: { devotion: 2 } }, { tierMin: { compassion: 2 } }] },
    text:
      '{name:은} 마지막 숨을 아이의 이마에 얹었다. {contractor:은} 잠시 망설이다가, 익숙한 그림자 속으로 미끄러져 들어갔다.\n\n' +
      '아이는 울지 않았다. 다만 제 발밑을 오래 내려다보았다. 그림자가, 하나 더 늘어 있었다.',
    aftermath: '다음 생에서, 그것은 당신을 기억할 것이다. 당신이 아이에게 무엇을 남겼는지도.',
  },
  fusion: {
    name: '그림자가 되다',
    epitaph: '사람도 존재도 아닌 무엇이 되었다',
    rarity: 'uncommon',
    art: 'end_fusion',
    choiceText: '{contractor}의 안으로 걸어 들어간다',
    when: { any: [{ bond: ['mastered'] }, { affinityMin: 80, tollMin: 60 }] },
    text:
      '{name:은} 경계를 넘었다. 사람의 쪽에서 존재의 쪽으로. 혹은 그 둘 사이 어딘가로.\n\n' +
      '처음에는 아무것도 느껴지지 않았다. 그다음엔 모든 것이 느껴졌다. 천 년 치의 계약, 천 년 치의 대가, 그리고 그 모든 것을 걷어 간 손의 무게가.',
    aftermath: '재의 골목에는 그림자가 하나뿐인 무언가가 산다는 소문이 돈다. 그것은 가끔, 당신의 이름에 대답한다.',
  },
  severance: {
    name: '끊어진 실',
    epitaph: '천 년 만에 계약 하나가 끊어졌다',
    rarity: 'rare',
    art: 'end_thread',
    choiceText: '계약을 끊는다',
    hint: '남은 혈서 한 줄로 끊는다',
    when: { flags: ['faction_severance'], tierMin: { suspicion: 2 }, lastWordsMin: 1 },
    text:
      '마지막 혈서는 명령이 아니었다. 계약서의 단서 조항, 그 한 줄을 거꾸로 읽는 일이었다. 손바닥의 붉은 줄이 타오르고, 그림자 사이를 잇던 실이 소리 없이 끊어졌다.\n\n' +
      '{contractor:은} 비명을 지르지 않았다. 다만 오래 웃었다. "끊어진 자리로 무엇이 흘러들어올지, 너는 모르지."',
    aftermath: '그날 밤, 하이델의 모든 그림자가 한 번씩 떨렸다. 해약파는 그것을 첫 번째 균열이라 부른다.',
  },
  dominion: {
    name: '첫 계약자',
    epitaph: '천 년 만에, 계약체가 무릎을 꿇었다',
    rarity: 'legendary',
    art: 'end_dominion',
    choiceText: '{contractor:을} 무릎 꿇린다',
    hint: '남은 혈서로 묶는다',
    // 전설: 계약체를 쥐고 혈서도 남겼거나, 혈서 둘을 아끼며 주도권을 크게 쥐었거나, 첫 계약자와 눈을 마주쳤을 때
    when: { any: [{ bond: ['master'], lastWordsMin: 2 }, { lastWordsMin: 2, dominanceMin: 75 }, { flags: ['first_gaze'], lastWordsMin: 1 }] },
    text:
      '{name:은} 장부를 빼앗아 직접 펼쳤다. 남은 혈서가 한꺼번에 타올랐다. {contractor:은} 처음으로, 시늉이 아니라 진짜로 고개를 숙였다.\n\n' +
      '그날 밤 하이델의 모든 계약체가 동시에 몸을 떨었다. 우물 바닥의 무언가가 처음으로 눈을 떴다. 천 년 만에, 새로운 "첫 계약자"가 태어난 것이다.',
    aftermath: '계약소의 장부 맨 앞장에 새 이름이 적혔다. 그 이름 아래에서 계약은 다시 쓰이기 시작했다.',
  },
  throne: {
    name: '왕좌',
    epitaph: '계단의 꼭대기에는 의자가 하나 있었다',
    rarity: 'legendary',
    art: 'end_throne',
    choiceText: '왕좌에 앉는다',
    when: { any: [{ rankMin: 8, flags: ['throne_claim'] }, { rankMin: 9, tierMin: { ambition: 3 } }] },
    text:
      '회랑의 가장 높은 계단, 첫 계약자의 의자. {name:은} 그 위에 앉았다. 의자는 차가웠고, 생각보다 작았다.\n\n' +
      '발아래로 하이델 전체가 내려다보였다. 금빛 회랑도, 계약소도, 재의 골목도, 빚의 우물도. 그 모든 그림자가 지금 {name:을} 올려다보고 있었다. {contractor:이} 귓가에 속삭였다. "이제 너는 모든 장부의 첫 줄이다."',
    aftermath: '새 왕의 첫 칙령은 계약소의 모든 문을 사흘 동안 닫는 것이었다. 그 사흘을, 도시는 오래 기억했다.',
  },
  exile: {
    name: '아르벤으로',
    epitaph: '그림자가 하나뿐인 도시에서',
    rarity: 'rare',
    art: 'end_gate',
    choiceText: '북쪽 국경을 넘는다',
    when: { any: [{ flags: ['arven_contact'] }, { flags: ['arven_peace'], tierMin: { compassion: 2 } }, { flags: ['crisis_fled'] }] },
    text:
      '국경의 문은 낡은 나무였다. 넘는 순간 발밑이 가벼워졌다. 돌아보니, 그림자 하나가 국경선 앞에 멈춰 서 있었다.\n\n' +
      '{contractor:은} 따라오지 않았다. 따라올 수 없었다. 아르벤의 저녁 햇살 아래, {name}의 그림자는 처음으로 하나뿐이었다.',
    aftermath: '하이델의 장부에는 "실종"이라고 적혔다. 아르벤의 묘비에는 이름 하나와, 그림자를 그린 그림 하나가 새겨졌다.',
  },
  wellking: {
    name: '우물의 왕',
    epitaph: '가장 아래에서, 가장 많은 이가 그 이름을 불렀다',
    rarity: 'rare',
    art: 'end_wellcrown',
    choiceText: '골목과 우물의 사람들 곁에 남는다',
    when: { rankMax: 3, any: [{ flags: ['crime_lord'] }, { flags: ['hometown_hero'] }, { flags: ['marked_by_inspectors'], tierMin: { impulse: 2 } }] },
    text:
      '정산의 날, {name}의 집 앞에는 줄이 늘어섰다. 굴뚝 아이들, 사다리꾼들, 계약을 잃은 자들. 아무도 부르지 않았는데 모두 왔다.\n\n' +
      '{contractor:이} 장부를 펼치자, 그들이 한 사람씩 앞으로 나와 {name}의 남은 대가를 나누어 짊어졌다. 회랑의 누구도 그런 정산을 본 적이 없었다.',
    aftermath: '재의 골목 가장 깊은 곳에 의자 하나가 놓였다. 아무도 앉지 않는다. 그것이 우물의 왕좌다.',
  },
  savior: {
    name: '봉인이 된 자',
    epitaph: '도시는 그 이름을 모른 채 살아남았다',
    rarity: 'legendary',
    art: 'end_seal',
    final: false,
    choiceText: '',
    text:
      '{name:은} 우물 바닥, 갈라진 봉인 위에 섰다. 손바닥을 펼치자 남은 피가 모두 흘러내렸다. 첫 계약의 균열이 그 피를 마시고, 천천히 닫히기 시작했다.\n\n' +
      '{contractor:은} 마지막까지 곁에 있었다. "바보 같은 거래로군." 그것이 말했다. 그리고 처음으로, 대가를 걷어 가지 않았다.',
    aftermath: '봉인은 다시 천 년을 버틸 것이다. 그 위에는 이름이 없다. 우물 사람들은 그 자리에 매일 등불 하나를 켠다.',
  },
  ruin: {
    name: '무너진 도시',
    epitaph: '첫 계약이 끝나던 날',
    rarity: 'rare',
    art: 'end_ruin',
    final: false,
    choiceText: '',
    text:
      '봉인이 끝내 부서졌다. 우물에서 솟구친 것이 하늘을 덮었고, 금빛 회랑의 첨탑이 하나씩 꺾였다. 모든 계약체가 동시에 자유로워졌다.\n\n' +
      '{name:은} 무너지는 계단 위에서 마지막까지 사람들을 끌어올렸다. {contractor:은} 떠나지 않았다. 떠날 수 있었는데도.',
    aftermath: '하이델은 지도에서 지워졌다. 아르벤의 노래에만 남았다. 그림자가 둘이었던 사람들의 도시.',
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

export const RARITY_NAMES = { common: '흔한 결말', uncommon: '드문 결말', rare: '희귀한 결말', legendary: '전설의 결말' } as const;

/** 회고에 들어갈 "남긴 흔적" (위에서부터 우선, 최대 2개) */
export const LEGACY_LINES: [flag: string, line: string][] = [
  ['first_gaze', '우물 바닥의 첫 계약자와 눈을 마주치고도 살아남은 사람이었다.'],
  ['sealed_by_oath', '갈라진 봉인을 혈서로 다시 닫은 사람이었다. 도시는 그 사실을 모른다.'],
  ['crisis_over', '봉인이 갈라지던 밤을 살아남은 몇 안 되는 사람이었다.'],
  ['true_name', '계약체의 진짜 이름을 아는 단 한 사람이었다.'],
  ['vanguard', '아르벤 국경에서 깃발을 들었던 이름으로 기억되었다.'],
  ['hometown_hero', '고향 골목에는 그 이름을 딴 계단이 남았다.'],
  ['named_hungry', '이름 없는 것에게 이름을 지어 준 유일한 사람이었다.'],
  ['temple_built', '그가 세운 신전은 지금도 골목 끝에 서 있다.'],
  ['eloped', '사랑을 위해 계단을 거꾸로 내려간 적이 있었다.'],
  ['blood_on_hands', '손에 묻은 피는 끝내 씻기지 않았다.'],
  ['name_erased', '이름은 이미 오래전에 지워져 있었다.'],
  ['tasted_freedom', '그림자가 하나뿐이던 하룻밤을 평생 잊지 못했다.'],
];

const ORDER: EndingId[] = ['throne', 'dominion', 'wellking', 'exile', 'severance', 'fusion', 'inheritance', 'quiet', 'settlement'];

export const FINAL_EVENT: EventDef = {
  id: 'final_reckoning',
  stage: 'elder',
  text:
    '정산의 날이 왔다. {contractor:이} 마지막 장부를 펼쳤다. 펜촉이 {name}의 이름 위에서 멈추었다.\n\n' +
    '남은 것은, 어떻게 끝낼 것인가뿐이었다.',
  choices: ORDER.map((id) => ({ text: ENDINGS[id].choiceText, hint: ENDINGS[id].hint, when: ENDINGS[id].when, effects: { ending: id } })),
};
