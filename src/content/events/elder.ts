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
];
