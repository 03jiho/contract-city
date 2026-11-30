import type { EventDef } from '../../engine/types';

const HINT = '이 선택은 마음에 흔적을 남긴다';

export const childhood: EventDef[] = [
  {
    id: 'c_birth',
    stage: 'childhood',
    forced: true,
    text:
      '{district}의 어느 새벽, {family}에서 {name:이} 태어났다.\n\n' +
      '산파는 등불 아래에서 아이의 그림자를 오래 들여다보았다. 그림자는 둘이었다. 하나는 아이의 것이었고, 다른 하나는 {contractor}의 것이었다.',
  },
  {
    id: 'c_treasure',
    stage: 'childhood',
    forced: true,
    when: { ageMin: 4 }, // 첫 말이 먼저 나오도록
    text:
      '하이델의 아이들은 같은 말을 자장가처럼 듣고 자란다. 가장 아끼는 것이, 가장 먼저 걷힌다.\n\n' +
      '그래도 {name:은} 하나를 꼭 쥐고 놓지 않았다. {contractor:은} 그것이 무엇인지 이미 알고 있었다.',
    choices: [
      { text: '가족의 온기', effects: { treasure: 'family', traits: { devotion: 3 } } },
      { text: '단 하나의 친구', effects: { treasure: 'friend', traits: { compassion: 3 } } },
      { text: '잊고 싶지 않은 기억', effects: { treasure: 'memory', traits: { suspicion: 3 } } },
      { text: '세상의 맛과 소리', effects: { treasure: 'senses', traits: { impulse: 3 } } },
      { text: '누구에게도 묶이지 않는 자유', effects: { treasure: 'freedom', traits: { ambition: 3 } } },
      { text: '자신의 이름', effects: { treasure: 'name', traits: { cold: 3 } } },
    ],
  },
  {
    id: 'c_lullaby',
    stage: 'childhood',
    text:
      '어머니는 밤마다 같은 자장가를 불렀다. 어느 날부터 {name}에게는 그 노래의 가사가 들리지 않았다.\n\n' +
      '곡조만 남고 말이 빠져나간 자리에서, 무언가가 만족스럽게 숨을 쉬었다. 첫 대가였다.',
    effects: { traits: { cold: 5 }, toll: 4, lose: '자장가의 가사' },
  },
  {
    id: 'c_stray_dog',
    stage: 'childhood',
    text:
      '골목 끝에서 다리를 저는 개 한 마리가 {name}의 뒤를 따라왔다.\n\n' +
      '귓가에서 {contractor:이} 속삭였다. "먹이를 주면, 너는 내일도 저것을 걱정하게 될 거다."',
    choices: [
      {
        text: '남은 빵을 나눠준다',
        hint: HINT,
        effects: { traits: { compassion: 8, devotion: 4 } },
        result: '개는 그날부터 매일 문 앞에 와 있었다. {contractor:은} 아무 말도 하지 않았다.',
      },
      {
        text: '돌을 던져 쫓아낸다',
        effects: { traits: { cold: 6, impulse: 4 }, affinity: 4 },
        result: '개는 다시 오지 않았다. 이상하게도 속이 시원했다.',
      },
      {
        text: '못 본 척 지나친다',
        effects: { traits: { suspicion: 3, cold: 3 } },
        result: '개가 언제 사라졌는지는 기억나지 않는다.',
      },
    ],
  },
  {
    id: 'c_rich_child',
    stage: 'childhood',
    text:
      '축제 날, 금빛 회랑의 아이가 {name}의 손에 든 나무 인형을 탐냈다. ' +
      '그 아이의 등 뒤에는 높은 등급의 계약체가 그림자처럼 서 있었다.',
    choices: [
      {
        text: '인형을 건넨다',
        effects: { traits: { devotion: 4, ambition: -3 } },
        result: '그 아이는 고맙다는 말 대신 웃었다. 높은 곳의 사람들은 그렇게 웃는다는 것을, {name:은} 그날 배웠다.',
      },
      {
        text: '주지 않는다',
        effects: { traits: { ambition: 6, suspicion: 3 } },
        result: '그 아이의 계약체가 고개를 기울였다. 기억해두겠다는 듯이.',
      },
      {
        text: '그 아이의 장신구를 낚아채 달아난다',
        hint: HINT,
        effects: { traits: { impulse: 8, ambition: 4 } },
        result: '달리는 내내 웃음이 났다. 그날 밤, 아버지는 오래도록 사과하러 다녔다.',
      },
    ],
  },
  {
    id: 'c_covered_mirrors',
    stage: 'childhood',
    text:
      '아버지가 계약소에서 돌아온 날, 집 안의 거울이 모두 천으로 덮였다. 아무도 이유를 말해주지 않았다.\n\n' +
      '{name:은} 덮인 천 너머에서 무언가가 기다리고 있다는 것을 알았다.',
    effects: { traits: { suspicion: 6 }, flags: ['covered_mirrors'] },
  },
];
