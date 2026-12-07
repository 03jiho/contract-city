import type { EventDef } from '../../engine/types';

const HINT = '이 선택은 마음에 흔적을 남긴다';

export const midlife: EventDef[] = [
  {
    id: 'm_voice_gone',
    stage: 'midlife',
    weightMods: [{ when: { tierMin: { devotion: 2 } }, x: 3 }],
    text:
      '어느 아침, {name:은} 가장 아끼는 사람의 목소리를 떠올리려다 실패했다. 얼굴은 남아 있었다. 목소리만 깨끗이 지워져 있었다.\n\n' +
      '"되돌릴 수는 있다." {contractor:이} 말했다. "대신 다른 무언가를 내놓아야겠지."',
    choices: [
      {
        text: '되돌려 달라고 한다',
        hint: HINT,
        effects: { traits: { devotion: 10 }, affinity: 8, dominance: -10, toll: 10, lose: '알 수 없는 무언가' },
        result: '목소리가 돌아왔다. 대신 무엇이 사라졌는지는, 끝내 알아내지 못했다.',
      },
      {
        text: '그대로 둔다',
        effects: { traits: { cold: 5, devotion: -4 } },
        result: '얼굴만 남은 사람과 함께 사는 일에도 사람은 익숙해진다.',
      },
    ],
  },
  {
    id: 'm_records',
    stage: 'midlife',
    weightMods: [{ when: { tierMin: { suspicion: 2 } }, x: 3 }],
    text:
      '오래된 계약소 기록을 뒤지던 {name:은} 이상한 문장 하나를 발견했다. {contractor}에 관한 기록이었다.\n\n' +
      '지금까지 {contractor:이} 해 준 말과 딱 한 군데가 달랐다.',
    choices: [
      {
        text: '끝까지 확인한다',
        hint: HINT,
        effects: { traits: { suspicion: 10 }, flags: ['saw_lie'], affinity: -10, dominance: 10 },
        result: '기록이 맞았다. 그날 이후 {contractor:은} 더는 거짓말을 하지 않았다. 아무 말도 하지 않았기 때문이다.',
      },
      {
        text: '기록을 덮는다',
        effects: { traits: { suspicion: -6 }, affinity: 5 },
        result: '모르는 채로 사는 것도 계약의 일부였다.',
      },
    ],
  },
  {
    id: 'm_well_child',
    stage: 'midlife',
    weightMods: [{ when: { tierMin: { compassion: 2 } }, x: 3 }],
    text:
      '이름 없는 우물 근처에서, 계약체에게 버림받기 직전의 아이를 만났다. 아이의 그림자가 둘로 갈라지며 떨고 있었다.',
    choices: [
      {
        text: '그 아이의 계약을 대신 떠안는다',
        hint: HINT,
        effects: { traits: { compassion: 10, cold: -4 }, flags: ['double_burden'], toll: 5 },
        result: '그날부터 치러야 할 대가가 두 배로 불어났다. 아이는 처음으로 깊이 잠들었다.',
      },
      {
        text: '외면한다',
        effects: { traits: { cold: 5, compassion: -4 } },
        result: '돌아서는 등 뒤로 그림자 찢어지는 소리가 들렸다. 생각보다 조용한 소리였다.',
      },
    ],
  },
  {
    id: 'm_heir_grows',
    stage: 'midlife',
    when: { flags: ['has_heir'] },
    weight: 25,
    text: '아이가 물었다. "그림자가 왜 둘이야?"',
    choices: [
      {
        text: '진실을 말한다',
        hint: HINT,
        effects: { traits: { compassion: 5, devotion: 4 }, flags: ['heir_knows'] },
        result: '아이는 오래 생각하더니, {contractor}에게 인사를 했다. {contractor:은} 어색하게 고개를 숙였다.',
      },
      {
        text: '웃으며 얼버무린다',
        effects: { traits: { devotion: 3, suspicion: 2 } },
        result: '아이는 더 묻지 않았다. 대신 밤마다 자기 그림자를 세어보았다.',
      },
      {
        text: '그림자를 숨기는 법을 가르친다',
        effects: { traits: { ambition: 4, suspicion: 4 } },
        result: '아이는 빨리 배웠다. 너무 빨리.',
      },
      {
        text: '대답하지 않고 등을 돌린다',
        effects: { traits: { compassion: -4, devotion: -3 } },
        result: '아이는 다시 묻지 않았다. 그날 이후로 무엇도 묻지 않았다.',
      },
    ],
  },
  {
    id: 'm_plague',
    stage: 'midlife',
    text:
      '이름 없는 우물에서 시작된 열병이 골목을 타고 올라왔다.\n\n' +
      '사람들은 계약체를 가진 자들의 문을 두드렸다. {name}의 문도.',
    choices: [
      {
        text: '{contractor}에게 기적을 청한다',
        effects: { traits: { compassion: 6 }, affinity: 5, dominance: -8, toll: 8 },
        result: '열병은 {name}의 골목에서만 멈추었다. 대가는 다음 날 아침 청구되었다.',
      },
      {
        text: '문을 걸어 잠근다',
        effects: { traits: { cold: 5, suspicion: 3, compassion: -3 } },
        result: '문 두드리는 소리는 사흘 밤낮 이어졌다. 나흘째에는 조용했다.',
      },
      { text: '정령에게 병든 공기를 골목 밖으로 날려 보내라 한다', when: { kind: ['spirit'] }, effects: { traits: { impulse: 4, compassion: 4 }, toll: 6, affinity: 4 }, result: '사흘 밤 동안 바람이 골목을 쓸었다. 열병은 위쪽 동네로 옮겨 갔다. 회랑 사람들이 앓아눕기 시작했다.' },
      { text: '아귀에게 병을 먹여 본다', when: { kind: ['hungry'] }, effects: { traits: { cold: 3, devotion: 3 }, toll: 8, affinity: 6 }, result: '{contractor:은} 열병을 남김없이 삼켰다. 골목이 나았다. 대신 {name:은} 한 달 내내 열에 시달렸다. 그것이 소화하는 동안.' },
    ],
  },
  {
    id: 'm_mirror',
    stage: 'midlife',
    text:
      '거울 속 얼굴이 조금씩 낯설어졌다. 웃는 모양이 {contractor}의 웃음을 닮아가고 있었다.',
    effects: { traits: { cold: 3 } },
  },
  // ── 장년기의 갈림길: 정산 말고 다른 끝으로 이어지는 문
  {
    id: 'm2_arven_barge',
    stage: 'midlife',
    when: { notFlags: ['arven_contact'] },
    weight: 12,
    text: '강가에 낯선 깃발을 단 거룻배가 닿았다. 아르벤에서 소금을 싣고 온 배였다. 선원들의 발치에는 그림자가 하나씩뿐이었다. 그런데도 다들 웃고 있었다.',
    choices: [
      { text: '선원에게 국경 너머의 삶을 묻는다', hint: HINT, effects: { traits: { suspicion: 3, impulse: 3 }, flags: ['arven_contact'] }, result: '선원은 소금 자루에 걸터앉아 한참을 이야기했다. 장부 없는 도시, 대가 없는 아침. 헤어질 때 선원이 말했다. "건너고 싶으면 다음 배를 찾으시오. 늘 한 자리는 비워 두니까."' },
      { text: '계약소에 수상한 배가 왔다고 알린다', effects: { traits: { ambition: 4, compassion: -3 } }, result: '이튿날 배는 묶인 채 불탔다. 계약소는 {name:을} 장부에 "협조적"이라고 적었다.' },
      { text: '멀리서 보기만 한다', effects: { traits: { devotion: 2 } }, result: '배는 사흘 뒤 떠났다. {name:은} 그 깃발이 강 끝에서 사라질 때까지 서 있었다.' },
    ],
  },
  {
    id: 'm2_alley_flood',
    stage: 'midlife',
    when: { rankMax: 5, notFlags: ['hometown_hero'] },
    weight: 12,
    text: '장마가 길었다. 우물 쪽 골목이 허리까지 잠겼다. 계약소의 구조선은 금빛 회랑부터 돌았다. 아래쪽 골목에는 끝내 오지 않았다.',
    choices: [
      { text: '{contractor}의 힘을 빌려 골목 사람들을 끌어낸다', hint: HINT, effects: { traits: { compassion: 6, impulse: 3 }, toll: 8, flags: ['hometown_hero'] }, result: '사흘 밤을 물속에서 보냈다. 열여섯 명을 끌어냈다. 물이 빠진 뒤 골목 사람들은 {name}의 이름을 부르기 시작했다. 계약소의 이름보다 먼저.' },
      { text: '내 집 식구부터 지킨다', effects: { traits: { devotion: 4, cold: 2 } }, result: '집은 지켰다. 옆집 창문이 물에 잠기는 것을 지붕 위에서 보았다.' },
      { text: '구조선을 회랑에서 빼돌린다', effects: { traits: { impulse: 5, suspicion: 3 }, toll: 4, rank: -1 }, result: '배 한 척이 골목으로 왔다. 회랑에서는 도둑을 찾는다는 방이 붙었다. 얼굴 그림은 다행히 하나도 닮지 않았다.' },
    ],
  },
  {
    id: 'm2_heir_question',
    stage: 'midlife',
    when: { flags: ['has_heir'] },
    weight: 14,
    text: '아이가 저녁상 앞에서 물었다. "{contractor:은} 나중에 나한테 와?" 숟가락을 든 손이 멈췄다. {contractor:은} 식탁 밑에서 아무 소리도 내지 않았다.',
    choices: [
      { text: '"네가 원하면, 그렇게 되도록 해 볼게."', hint: HINT, effects: { traits: { devotion: 5, compassion: 3 } }, result: '아이는 고개를 끄덕이고 다시 밥을 먹었다. {contractor:은} 그날 밤 아이의 방문 앞에서 오래 머물렀다.' },
      { text: '"그림자는 내가 데리고 간다."', effects: { traits: { cold: 4, suspicion: 2 } }, result: '아이는 더 묻지 않았다. 그날 이후로 아이는 {name}의 그림자 쪽으로 잘 다가오지 않았다.' },
    ],
  },
  {
    id: 'm2_shadow_memory',
    stage: 'midlife',
    when: { affinityMin: 45 },
    weight: 12,
    text: '{contractor:이} 처음으로 자기 기억을 보여 주겠다고 했다. {name}을 만나기 전, 오래전 다른 주인들의 기억이었다. "보고 나면 돌아가지 못한다."',
    choices: [
      { text: '본다', hint: HINT, effects: { traits: { devotion: 4 }, affinity: 10, toll: 5 }, result: '수십 개의 생이 한꺼번에 밀려들었다. 모두 같은 장면에서 끝났다. 정산의 날. 깨어났을 때 {contractor:이} 처음으로 {name}의 손을 잡고 있었다.' },
      { text: '대신 네 이름을 내놓으라고 한다', effects: { traits: { cold: 4, ambition: 3 }, dominance: 12 }, result: '{contractor:은} 한참을 망설였다. 그리고 이름의 첫 글자만 알려 주었다. 그 한 글자만으로도 그것은 {name}의 말을 조금 더 듣게 되었다.' },
      { text: '보지 않는다', effects: { traits: { suspicion: 3 } }, result: '{contractor:은} 고개를 끄덕였다. 실망한 것 같기도, 안도한 것 같기도 했다.' },
    ],
  },
];
