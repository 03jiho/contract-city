import type { EventDef } from '../../engine/types';

export const elder: EventDef[] = [
  {
    id: 'e_notice',
    stage: 'elder',
    text: '계약소에서 서신이 도착했다. 정산이 가까웠다는 통지였다. 봉투에는 날짜가 적혀 있지 않았다.',
  },
  {
    id: 'e_last_walk',
    stage: 'elder',
    text: '{say:last_walk} {contractor:이} 물었다. 처음 듣는 다정한 목소리였다.',
    choices: [
      {
        text: '태어난 골목',
        when: { district: ['well', 'ash', 'registry'] },
        effects: { traits: { devotion: 4 }, affinity: 4 },
        result: '골목은 그대로였다. 그곳에서 태어난 아이들의 그림자가, 여전히 둘씩이었다.',
      },
      {
        text: '금빛 회랑의 꼭대기',
        effects: { traits: { ambition: 4 }, affinity: 4 },
        result: '꼭대기에서 내려다본 하이델은 작았다. 그 위에 얹힌 계약들은 하나도 작지 않았다.',
      },
      {
        text: '이름 없는 우물 가장자리',
        effects: { traits: { suspicion: 4 }, flags: ['well_edge'], affinity: 4 },
        result: '우물 바닥에서 누군가 {name}의 이름을 불렀다. 아주 오래된 목소리였다.',
      },
      {
        text: '어디에도 가지 않는다',
        effects: { traits: { ambition: -4, impulse: -4 } },
        result: '창가에 앉아 해가 지는 것을 보았다. {contractor:은} 아무 말 없이 같은 쪽을 보았다.',
      },
      { text: '망령과 함께 내 무덤 자리를 보러 간다', when: { kind: ['wraith'] }, effects: { traits: { devotion: 4 }, affinity: 8 }, result: '망령은 오래전부터 그 자리를 골라 두었다. 자기 무덤 옆이었다. "이제 같이 쉬자." 처음 듣는 다정한 목소리였다.' },
      { text: '신의 잔재가 머무는 무너진 신전으로 간다', when: { kind: ['godRemnant'] }, effects: { traits: { devotion: 5, suspicion: -3 }, affinity: 6 }, result: '무너진 제단 앞에서 {name:은} 평생 처음으로 진심으로 기도했다. 촛불 하나가 저절로 켜졌다.' },
    ],
  },
  {
    id: 'e_eve',
    stage: 'elder',
    when: { ageMin: 70 }, // "정산을 앞둔 밤": 노년기 칸이 늘어 너무 이르게 나오지 않도록
    text:
      '정산을 앞둔 밤, {contractor:이} 처음으로 {name}의 맞은편에 앉았다. 그림자가 아니라, 의자에.\n\n' +
      '"이제 누가 누구의 것인지 정할 때다."',
    choices: [
      {
        text: '고개를 숙인다',
        effects: { dominance: -30, affinity: 10 },
        result: '{contractor:은} 만족스럽게 웃었다. 그 웃음이 {name}의 얼굴 위에서 번졌다.',
      },
      {
        text: '눈을 마주하고 버틴다',
        effects: { dominance: 30, affinity: -5, traits: { ambition: 3 } },
        result: '밤새 아무도 눈을 피하지 않았다. 새벽이 오자, 먼저 시선을 돌린 쪽은 {contractor}였다.',
      },
      {
        text: '말없이 차를 따라준다',
        effects: { affinity: 12, traits: { suspicion: -3, impulse: -3 } },
        result: '{contractor:은} 찻잔을 오래 내려다보았다. 천 년 동안, 누구도 그것에게 차를 따라준 적이 없었다.',
      },
    ],
  },
  {
    id: 'e_same_voice',
    stage: 'elder',
    text: '{contractor:은} 이제 {name}의 목소리로 말한다. 언제부터였는지는 아무도 기억하지 못한다.',
    effects: { traits: { devotion: 2, cold: 2 } },
  },
  {
    id: 'e2_rival_bed',
    stage: 'elder',
    when: { flags: ['met_rival'] },
    weight: 14,
    text: '{rival:이} 앓아누웠다는 소식이 왔다. 평생 {name}의 앞길을 막던 이름이었다. 전갈을 가져온 아이가 말했다. "마지막으로 한번 보고 싶대요."',
    choices: [
      { text: '찾아간다', hint: '이 선택은 마음에 흔적을 남긴다', effects: { traits: { compassion: 5, devotion: 2 }, toll: -4 }, result: '{rival:은} 많이 작아져 있었다. 둘은 옛날 이야기를 했다. 누가 이겼는지는 끝내 말하지 않았다. 돌아오는 길에 장부가 한 줄 가벼워진 것 같았다.' },
      { text: '가지 않는다', effects: { traits: { cold: 4, ambition: 2 } }, result: '사흘 뒤 부고가 왔다. {name:은} 그 종이를 접어 서랍 깊숙이 넣었다. 버리지는 못했다.' },
    ],
  },
  {
    id: 'e2_ledger_stranger',
    stage: 'elder',
    weight: 12,
    text: '계약소 서고에서 낡은 장부 한 권을 발견했다. 마지막 장에 {name}의 이름이 적혀 있었다. {name:이} 태어나기 백 년도 더 전의 글씨였다. 이름 옆에는 결말 한 줄이 비어 있었다.',
    choices: [
      { text: '빈칸에 스스로 한 줄을 적는다', hint: '이 선택은 마음에 흔적을 남긴다', effects: { traits: { ambition: 3, devotion: 3 }, toll: -6 }, result: '펜을 대자 글씨가 저절로 이어졌다. 무엇이라고 적혔는지는 잉크가 마르기 전에 흐려졌다. 다만 손끝이 따뜻했다.' },
      { text: '{contractor}에게 이게 무엇이냐고 묻는다', effects: { traits: { suspicion: 5 } }, result: '{contractor:은} 오래 침묵했다. "이 도시는 같은 이름을 여러 번 산다." 그 이상은 말하지 않았다.' },
      { text: '장부를 덮고 제자리에 꽂는다', effects: { traits: { cold: 2 } }, result: '서고를 나서는 등 뒤에서, 장부가 저절로 한 장 넘어가는 소리가 났다.' },
    ],
  },
  {
    id: 'e2_young_contractor',
    stage: 'elder',
    weight: 12,
    text: '골목 어귀에서 막 계약을 맺은 아이가 울고 있었다. 그림자가 말을 듣지 않는다고 했다. 그림자는 아이보다 두 배는 컸다.',
    choices: [
      { text: '그림자 다루는 법을 가르쳐 준다', hint: '이 선택은 마음에 흔적을 남긴다', effects: { traits: { compassion: 4, devotion: 3 }, affinity: 4 }, result: '한 달 동안 아이는 매일 찾아왔다. 마지막 날, 아이의 그림자가 {contractor}에게 고개를 숙였다. {contractor:은} 모른 척했지만, 기분이 좋아 보였다.' },
      { text: '그림자에게 직접 겁을 준다', effects: { traits: { cold: 3, impulse: 3 }, dominance: 6 }, result: '{contractor:이} 일어서자 아이의 그림자가 쪼그라들었다. 아이는 울음을 그쳤다. 대신 {name:을} 무서워하게 되었다.' },
    ],
  },
];
