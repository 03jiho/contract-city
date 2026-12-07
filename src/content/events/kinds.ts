// 계약체 종류마다 하나씩 더 깊은 이야기 (종류별 2개).
// 악마=거래와 문구, 망령=집착과 질투, 정령=몸과 감각, 신의 잔재=숭배와 이단, 아귀=식욕과 이름.
import type { EventDef } from '../../engine/types';

const HINT = '이 선택은 마음에 흔적을 남긴다';

export const kinds: EventDef[] = [
  // ── 악마
  {
    id: 'kd_demon_wager',
    stage: ['youngAdult', 'midlife'],
    when: { kind: ['demon'] },
    weight: 22,
    text:
      '악마들의 내기판이 열렸다. 판돈은 계약자의 남은 해. {contractor:이} {name:을} 판에 올려놓고 물었다.\n\n' +
      '"이기면 네 대가의 절반을 탕감해 주지. 지면 두 배다. 할 텐가?"',
    choices: [
      { text: '건다', effects: { traits: { impulse: 6, ambition: 3 }, affinity: 6, toll: 8 }, result: '졌다. {contractor:은} 아쉬워하지 않았다. 처음부터 결과를 알고 있었다는 듯이.' },
      { text: '판을 뒤엎는다', hint: HINT, effects: { traits: { cold: 4, suspicion: 3 }, dominance: 10, affinity: -4 }, result: '다른 악마들이 웃었다. {contractor:은} 웃지 않았다. 그러나 그 뒤로 {name:을} 함부로 판에 올리지 않았다.' },
      { text: '다른 계약자를 대신 건다', effects: { traits: { cold: 6, ambition: 3 }, affinity: 8 }, result: '"좋아." {contractor:은} 처음으로 진심으로 감탄했다. 내기에 걸린 사람의 이름은 묻지 않기로 했다.' },
    ],
  },
  {
    id: 'kd_demon_ledger',
    stage: ['midlife', 'elder'],
    when: { kind: ['demon'] },
    weight: 22,
    text: '{contractor:이} 장부를 펼쳐 보였다. 지금까지 대가로 가져간 것들이 한 줄씩, 정직하게 적혀 있었다. 맨 아래 줄은 아직 비어 있었다.',
    choices: [
      { text: '끝까지 읽는다', effects: { traits: { suspicion: 5, cold: 3 } }, result: '기억하지 못하는 대가가 열한 줄이었다. 악마는 정직했다. 그래서 더 끔찍했다.' },
      { text: '빈 줄에 직접 무언가를 적는다', hint: HINT, effects: { traits: { ambition: 5 }, dominance: 8, toll: 5 }, result: '{name:이} 적은 것을 보고 {contractor:은} 한참 침묵했다. "그걸 내놓겠다고?"' },
      { text: '장부를 덮어 달라고 한다', effects: { traits: { suspicion: -5 }, affinity: 4 }, result: '"모르는 게 낫지." {contractor:은} 순순히 장부를 덮었다. 그것도 계산된 친절이었다.' },
    ],
  },

  // ── 망령
  {
    id: 'kd_wraith_jealous',
    stage: ['youngAdult', 'midlife'],
    when: { kind: ['wraith'], any: [{ flags: ['lover'] }, { flags: ['partner'] }, { flags: ['has_heir'] }] },
    weight: 26,
    text: '아끼는 사람 곁에 있을 때마다 방이 추워졌다. 촛불이 꺼지고, 거울에 서리가 꼈다. {contractor:이} 질투하고 있었다.',
    choices: [
      { text: '망령을 달랜다', effects: { traits: { devotion: 5 }, affinity: 8, dominance: -6 }, result: '"너는 나만 보면 돼." 그날 밤은 따뜻했다. 다음 날 그 사람이 {name}의 얼굴을 잠깐 알아보지 못했다.' },
      { text: '그 사람을 지키기 위해 거리를 둔다', hint: HINT, effects: { traits: { compassion: 4, devotion: -4 } }, result: '그 사람은 이유를 몰랐다. 망령은 이유를 알았고, 만족했다.' },
      { text: '"선을 넘지 마라"고 경고한다', effects: { traits: { suspicion: 4, impulse: 3 }, dominance: 8, affinity: -8 }, result: '망령은 물러났다. 그리고 {name}의 꿈속으로 옮겨 갔다.' },
    ],
  },
  {
    id: 'kd_wraith_grave',
    stage: ['midlife', 'elder'],
    when: { kind: ['wraith'] },
    weight: 22,
    text: '{contractor:이} 처음으로 어딘가로 데려가 달라고 했다. 이름 없는 우물 가장자리, 이름 없는 무덤. 앞서 이 계약을 짊어졌던 사람의 무덤이었다.',
    choices: [
      { text: '무덤을 손질해 준다', hint: HINT, effects: { traits: { compassion: 5, devotion: 4 }, affinity: 8 }, result: '{contractor:은} 무덤 앞에서 아무 말도 하지 않았다. 돌아오는 길, 그림자가 처음으로 {name:과} 같은 속도로 걸었다.' },
      { text: '무덤에 그 사람의 이름을 새긴다', effects: { traits: { suspicion: 4 }, flags: ['saw_predecessor'] }, result: '이름을 새기자 {contractor:이} 비명을 질렀다. 그것이 기쁨인지 고통인지는 알 수 없었다.' },
      { text: '"나는 이렇게 끝나지 않는다"고 말한다', effects: { traits: { ambition: 5, devotion: -4 }, dominance: 6 }, result: '"모두 그렇게 말했다." {contractor:이} 대답했다.' },
    ],
  },

  // ── 정령
  {
    id: 'kd_spirit_storm',
    stage: ['youth', 'youngAdult'],
    when: { kind: ['spirit'] },
    weight: 22,
    text: '폭풍이 오는 밤이었다. {contractor:이} 몸을 빌려 달라고 했다. 하룻밤만, 바람 속을 달려 보고 싶다고.',
    choices: [
      { text: '몸을 빌려준다', effects: { traits: { impulse: 7 }, affinity: 8, toll: 4 }, result: '아침에 눈을 뜨니 도시 반대편 지붕 위였다. 발바닥이 다 해져 있었고, 이상하게 웃음이 났다.' },
      { text: '함께 달린다', hint: HINT, effects: { traits: { impulse: 4, devotion: 3 }, affinity: 5 }, result: '처음으로 몸과 그림자가 같은 방향으로 달렸다. 폭풍은 둘을 피해 갔다.' },
      { text: '거절한다', effects: { traits: { impulse: -5 }, affinity: -5 }, result: '그날 밤 창문이 모두 깨졌다. 정령은 화를 낸 것이 아니었다. 그냥 혼자 달렸을 뿐이다.' },
    ],
  },
  {
    id: 'kd_spirit_sense',
    stage: ['midlife', 'elder'],
    when: { kind: ['spirit'] },
    weight: 22,
    text: '"감각을 하나 더 가져가야 한다." {contractor:이} 무심하게 말했다. "무엇을 줄지는 네가 골라."',
    choices: [
      { text: '미각', effects: { traits: { cold: 4 }, lose: '맛을 느끼는 감각', toll: 4 }, result: '그날 이후 모든 음식이 젖은 재 맛이 났다. 먹는 일은 의무가 되었다.' },
      { text: '청각', hint: HINT, effects: { traits: { suspicion: 4 }, lose: '소리를 듣는 감각', toll: 4 }, result: '세상이 조용해졌다. 대신 {contractor}의 목소리만은 여전히 또렷했다.' },
      { text: '통증', effects: { traits: { impulse: 5 }, lose: '아픔', toll: 4 }, result: '더는 아프지 않았다. 그래서 다치는 줄도 몰랐다.' },
    ],
  },

  // ── 신의 잔재
  {
    id: 'kd_god_temple',
    stage: ['youngAdult', 'midlife'],
    when: { kind: ['godRemnant'] },
    weight: 22,
    text: '"나를 위한 신전을 세워라." {contractor:이} 말했다. "그러면 이 골목에 기적을 내리겠다. 병든 자를 낫게 하고, 굶는 자를 먹이겠다."',
    choices: [
      { text: '신전을 세운다', effects: { traits: { devotion: 6 }, affinity: 10, dominance: -10, flags: ['temple_built'] }, result: '기적은 진짜였다. 사람들은 무릎을 꿇었다. {name}에게, 아니면 {name}의 그림자에게.' },
      { text: '기적만 받고 신전은 미룬다', effects: { traits: { suspicion: 4, ambition: 3 }, affinity: -6 }, result: '기적은 반쯤만 일어났다. 신은 계약을 반쯤만 지키는 법을 알고 있었다.' },
      { text: '"사람을 살리는 데 숭배가 필요한가" 묻는다', hint: HINT, effects: { traits: { compassion: 5, devotion: -4 }, dominance: 8, affinity: -8 }, result: '{contractor:은} 오래 침묵했다. 천 년 동안 아무도 그것에게 그런 질문을 하지 않았다.' },
    ],
  },
  {
    id: 'kd_god_heretic',
    stage: ['midlife', 'elder'],
    when: { kind: ['godRemnant'] },
    weight: 22,
    text: '다른 신의 잔재를 모신 계약자를 만났다. 두 신은 서로를 거짓 신이라 불렀다. {contractor:이} 속삭였다. "저것을 무너뜨려라."',
    choices: [
      { text: '상대를 무너뜨린다', effects: { traits: { devotion: 4, cold: 4 }, affinity: 8 }, result: '상대의 신전이 불탔다. 그 계약자는 우물로 내려갔다. 그날 밤 {contractor:은} 아주 만족해 보였다.' },
      { text: '상대와 손잡는다', hint: HINT, effects: { traits: { compassion: 4, suspicion: 4 }, affinity: -10, dominance: 10 }, result: '두 신은 분노했다. 두 계약자는 처음으로, 신 없이 웃었다.' },
      { text: '둘 다 믿지 않기로 한다', effects: { traits: { suspicion: 5, devotion: -5 }, affinity: -6, flags: ['faith_lost'] }, result: '기도를 멈추자 계약체의 목소리가 작아졌다. 사라지지는 않았다.' },
    ],
  },

  // ── 아귀
  {
    id: 'kd_hungry_name',
    stage: ['youngAdult', 'midlife'],
    when: { kind: ['hungry'] },
    weight: 22,
    text: '{contractor:이} 처음으로 원하는 것을 말했다. "이름. 나도 이름이 갖고 싶어. 네 걸 반만 줘."',
    choices: [
      { text: '이름을 지어 준다', hint: HINT, effects: { traits: { compassion: 5, devotion: 3 }, affinity: 10, flags: ['named_hungry'] }, result: '그것은 새 이름을 몇 번이고 되뇌었다. 그날 이후 그것의 그림자에 윤곽이 생겼다.' },
      { text: '이름의 반을 준다', effects: { traits: { devotion: 4 }, affinity: 8, lose: '이름의 절반', toll: 4 }, result: '사람들이 {name:을} 부를 때마다 반쯤만 돌아보게 되었다. 나머지 반은 그것이 돌아봤다.' },
      { text: '거절한다', effects: { traits: { cold: 4, compassion: -3 }, affinity: -6, dominance: 6 }, result: '그것은 대답하지 않았다. 대신 그날 밤 이웃집 개의 이름을 먹었다.' },
    ],
  },
  {
    id: 'kd_hungry_feast',
    stage: ['midlife', 'elder'],
    when: { kind: ['hungry'] },
    weight: 22,
    text: '"저거 먹고 싶어." {contractor:이} 가리킨 것은 다른 사람의 계약체였다. 늙은 감정관의, 상등급 망령.',
    choices: [
      { text: '먹게 둔다', effects: { traits: { ambition: 5, cold: 4 }, affinity: 10, toll: 6, flags: ['devoured_contractor'] }, result: '감정관의 그림자가 하나가 되었다. {name}의 그림자는 그날 이후 조금 더 길어졌다.' },
      { text: '막는다', hint: HINT, effects: { traits: { compassion: 5, cold: -3 }, affinity: -8, dominance: 10 }, result: '그것은 사흘을 굶었다. 나흘째에 {name}의 손끝을 조금 핥았다. 그걸로 참겠다고 했다.' },
      { text: '대신 자기 것을 내어 준다', effects: { traits: { devotion: 6 }, affinity: 6, toll: 10 }, result: '배부른 소리가 났다. 무엇을 잃었는지는 다음 날 아침에야 알았다.' },
    ],
  },
];
