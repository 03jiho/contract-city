import type { EventDef } from '../../engine/types';

const HINT = '이 선택은 마음에 흔적을 남긴다';

export const youngAdult: EventDef[] = [
  {
    id: 'ya_drunk_word',
    stage: ['youth', 'youngAdult', 'midlife'],
    // 혈서가 무엇인지 알고 난 뒤에만: 둘째 생부터(출생 때 혈서의 내력을 본다), 첫 생이면 혈서 선택지를 한 번 본 뒤
    when: { tierMin: { impulse: 2 }, lastWordsMin: 1, ageMin: 17, any: [{ flags: ['has_past'] }, { flags: ['inherited'] }, { flags: ['oath_known'] }] },
    weight: 25,
    text:
      '술자리가 길어졌다. 누군가 {name}의 등급을 두고 비웃었고, 취기가 오른 귓가에 {contractor:이} 속삭였다. "한 줄쯤이야. 본때를 보여 줘."\n\n' +
      '{name:은} 웃으며 손바닥의 붉은 줄 하나를 깨물었다. 피가 터지며 핏방울이 허공에 글씨가 되었다. 혈서였다.\n\n' +
      '다음 날 아침, 골목의 등불이 모두 꺼져 있었다. 술김에 무엇을 명령했는지는 기억나지 않았다. 손바닥의 혈서는 한 줄이 줄어 있었고, 정산의 날도 그만큼 가까워져 있었다. {contractor:은} 그 혈서가 타고 남은 재를 소중하게 모아 품에 넣었다.',
    effects: { lastWords: -1, dominance: -5, traits: { impulse: 4 } },
  },
  {
    id: 'ya_collector',
    stage: 'youngAdult',
    when: { rankMax: 9 },
    text:
      '계약소의 징수관이 찾아왔다. 정해진 날보다 일찍.\n\n' +
      '"올해 몫입니다." 징수관은 {name}의 그림자를 한 뼘 잘라 갔다. 계약소는 해마다 그림자를 조금씩 잘라 세금으로 거둬 갔다.',
    effects: { traits: { cold: 3 }, toll: 8, lose: '그림자 한 뼘' },
  },
  {
    id: 'ya_factions',
    stage: 'youngAdult',
    text:
      '스무 살이 넘자, 서로 다른 사람들이 {name}의 문을 두드렸다.\n\n' +
      '계약소의 감찰관은 질서를, 계약을 끊자는 해방회의 전도사는 자유를, 남의 계약체를 빼앗아 파는 포식자 길드의 중개인은 더 큰 힘을 약속했다.',
    choices: [
      {
        text: '감찰관의 손을 잡는다',
        effects: { traits: { cold: 4, ambition: 4, compassion: -3 }, flags: ['faction_inspectors'] },
        result: '은빛 휘장을 받던 날, {contractor:은} 처음으로 고개를 숙이는 시늉을 했다.',
      },
      {
        text: '해방회의 집회에 나간다',
        hint: HINT,
        effects: { traits: { suspicion: 6, impulse: 3 }, flags: ['faction_severance'] },
        result: '집회가 열리는 지하실에서는 아무도 자기 그림자를 보지 않았다.',
      },
      {
        text: '포식자 길드와 거래한다',
        effects: { traits: { ambition: 7, compassion: -3 }, flags: ['faction_predators'] },
        result: '중개인은 {contractor}의 크기를 손뼘으로 재더니, 만족스럽게 웃었다.',
      },
      {
        text: '누구의 편에도 서지 않는다',
        effects: { traits: { devotion: -4, ambition: -3 } },
        result: '혼자 걷는 길은 조용했다. 조용해서, {contractor}의 숨소리가 더 잘 들렸다.',
      },
      { text: '신전파의 손을 잡는다 (신의 잔재가 원한다)', when: { kind: ['godRemnant'] }, effects: { traits: { devotion: 5, suspicion: -3 }, affinity: 6, rank: 1, flags: ['faction_temple'] }, result: '신전은 {name:을} 반겼다. 신의 잔재와 계약한 자는 어느 파벌에서나 환영받았다. 신전에서는 특히.' },
      { text: '할아버지의 계약체를 찾으러 길드에 숨어든다 (고린 가)', hint: HINT, when: { family: ['gorrin'] }, effects: { traits: { suspicion: 5, ambition: 3 }, flags: ['faction_predators', 'gorrin_infiltrate'] }, result: '고린 가의 아이가 길드의 문을 두드렸다. 중개인은 그 성씨를 듣고도 웃었다. 원수의 자식을 부리는 것이 길드의 오랜 취미였다. {name:은} 그 웃음을 기억해 두었다.' },
      { text: '포식자 길드가 먼저 찾아온다 (아귀의 냄새를 맡았다)', when: { kind: ['hungry'] }, effects: { traits: { cold: 4, ambition: 4 }, affinity: 5, flags: ['predator_guild'] }, result: '길드는 아귀의 계약자를 늘 찾고 있었다. 남의 계약체를 먹어 치울 수 있는 자는 드물었다. {name}의 첫 일은 다음 날 밤이었다.' },
    ],
  },
  {
    id: 'ya_adoption',
    stage: 'youngAdult',
    // 회랑의 양자는 아무나 되지 못한다: 재능이 눈에 띄거나 야망이 짙어야 한다
    when: { rankMin: 4, rankMax: 10, any: [{ gradeMin: 4 }, { tierMin: { ambition: 2 } }] },
    text:
      '금빛 회랑의 한 가문이 {name:을} 양자로 들이겠다는 서신을 보냈다.\n\n' +
      '조건은 하나였다. 낳아준 이들의 이름을 다시는 입에 올리지 말 것.',
    choices: [
      {
        text: '서신에 서명한다',
        effects: { traits: { ambition: 10, devotion: -5 }, rankAtLeast: 11, flags: ['adopted'] },
        result: '새 이름의 첫 글자를 쓰던 날, 어머니의 얼굴이 잠깐 떠올랐다가 사라졌다.',
      },
      {
        text: '서신을 불태운다',
        hint: HINT,
        effects: { traits: { devotion: 6, ambition: -5 } },
        result: '재가 된 서신은 가벼웠다. 거절한 것들이 언제나 그렇듯이.',
      },
    ],
  },
  {
    id: 'ya_partner',
    stage: 'youngAdult',
    when: { flags: ['lover'] }, // 마음을 나눈 뒤에 (lives.ts의 n_love_meet, youth.ts의 y_lamplighter에서 다가갔을 때)
    text:
      '{love:과} 함께 지낸 지 몇 해가 지났다. 어느 밤, {love:이} 벽에 비친 {name}의 두 번째 그림자를 오래 바라보다가 물었다.\n\n' +
      '"저것이 너한테서 뭘 가져가든, 앞으로는 나도 같이 치르고 싶어. 네 계약체까지 함께 짊어져도 괜찮을까."',
    choices: [
      {
        text: '손을 잡는다',
        hint: HINT,
        effects: { traits: { devotion: 6, suspicion: -4 }, flags: ['partner'] },
        result: '그 사람의 손은 따뜻했다. {contractor:은} 그 온기를 오래 재어보았다.',
      },
      {
        text: '"내 대가는 내가 치른다."',
        effects: { traits: { suspicion: 4, devotion: -3 } },
        result: '그 사람은 고개를 끄덕이고 떠났다. 문이 닫히는 소리가 생각보다 오래 울렸다.',
      },
      {
        text: '{contractor}에게 대신 묻는다',
        effects: { affinity: 6, dominance: -5, traits: { impulse: 3 } },
        result: '{contractor:은} 대답 대신 웃었다. 그 웃음의 의미를 {name:은} 몇 년 뒤에야 알았다.',
      },
    ],
  },
  {
    id: 'ya_child',
    stage: 'youngAdult',
    text:
      '{name}의 곁에 아이가 생겼다. 피를 나눈 아이인지 거둔 아이인지는 중요하지 않았다.\n\n' +
      '{contractor:은} 아이를 처음 본 순간부터, 그 아이만 바라보았다.',
    abandonedText:
      '{name}의 곁에 아이가 생겼다. 피를 나눈 아이인지 거둔 아이인지는 중요하지 않았다.\n\n' +
      '발밑에 그림자가 하나뿐인 집에서도, 아이는 잘 웃었다.',
    choices: [
      {
        text: '아이를 곁에 둔다',
        hint: HINT,
        effects: { traits: { devotion: 6, ambition: -3 }, flags: ['has_heir'] },
        result: '아이는 {name}의 그림자를 밟으며 걸음마를 배웠다.',
      },
      {
        text: '아이를 멀리 보낸다',
        effects: { traits: { cold: 5, devotion: -4 } },
        result: '아이가 떠난 길을 오래 바라보았다. 발밑의 그림자도 같은 쪽을 보고 있었다.',
      },
    ],
  },
];
