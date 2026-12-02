// 히든 이벤트. 태어날 때 정해지는 징조(balance.omens) 플래그가 있어야만 일어난다.
// 대부분의 생에는 하나도 일어나지 않는다. 일어나면 전면 연출(spectacle)과 함께 진행된다.
//   omen_seal    (3%) : 첫 계약의 봉인이 갈라진다 → 도시 멸망 위기 (crisis 동안 화면이 붉어진다)
//   omen_redmoon (5%) : 붉은 달의 밤, 계약체가 하룻밤 자유로워진다
//   omen_void    (4%) : 그림자가 하나뿐인 밤
//   omen_eye     (2%) : 우물 바닥의 첫 계약자와 눈이 마주친다
import type { EventDef } from '../../engine/types';

export const hidden: EventDef[] = [
  // ── 봉인이 갈라지다 (도시 멸망 위기)
  {
    id: 'h_seal_breaks',
    stage: ['youngAdult', 'midlife'],
    forced: true,
    when: { flags: ['omen_seal'], notFlags: ['crisis'] },
    spectacle: { art: 'seal', tone: 'dread', title: '봉인이 갈라졌다', sub: '이름 없는 우물 바닥, 첫 계약의 균열' },
    text:
      '자정에 도시 전체의 그림자가 동시에 일어섰다. 이름 없는 우물 바닥에서, 천 년 동안 닫혀 있던 첫 계약의 봉인이 갈라지는 소리가 났다.\n\n' +
      '하늘이 붉게 물들었다. 회랑의 종이 제멋대로 울리고, 계약체들이 하나둘 주인의 말을 듣지 않기 시작했다. {contractor:은} {name}의 발밑에서 떨고 있었다. 처음 보는 모습이었다.',
    effects: { flags: ['crisis'], traits: { suspicion: 4 } },
    next: 'h_seal_choice',
  },
  {
    id: 'h_seal_choice',
    stage: [],
    text:
      '균열은 하루에 한 뼘씩 넓어졌다. 계약소는 문을 닫았고, 회랑은 계단을 끊었다. 사람들은 우물 쪽을 보지 않으려 애썼다.\n\n' +
      '{contractor:이} 속삭였다. "봉인을 다시 닫을 방법은 둘뿐이다. 거역할 수 없는 말이거나, 그 말을 쓸 사람의 전부거나."',
    choices: [
      {
        text: '명령한다. "봉인으로 돌아가라."',
        effects: { flags: ['crisis_over', 'sealed_by_oath'], dominance: 15, rank: 1 },
        result: '혈서가 우물 바닥까지 닿았다. 균열이 신음하며 닫혔다. 아침이 오자 하늘은 다시 잿빛이었다. 아무도 무슨 일이 있었는지 몰랐다.',
        lastWord: {
          twisted: { flags: ['crisis_over', 'sealed_by_oath'], lose: '{contractor}의 목소리', toll: 10 },
          twistedResult: '균열은 닫혔다. {contractor}를 함께 끌고 들어가는 방식으로. 그림자는 아직 둘이었지만, 그것은 더는 말하지 않았다.',
        },
      },
      {
        text: '스스로 봉인이 된다',
        hint: '돌아올 수 없다',
        when: { any: [{ tierMin: { devotion: 2 } }, { tierMin: { compassion: 2 } }] },
        effects: { ending: 'savior' },
      },
      {
        text: '북쪽 국경으로 달아난다',
        effects: { traits: { suspicion: 5, cold: 3 }, flags: ['crisis_fled', 'arven_contact'] },
        result: '국경까지 사흘이 걸렸다. 돌아보니 하이델의 하늘은 여전히 붉었다. 그리고 {name:은} 끝내 그 국경을 넘지 못하고 돌아왔다.',
      },
      {
        text: '혼란을 틈타 끊어진 계단을 오른다',
        effects: { traits: { ambition: 6, cold: 4 }, rank: 2, flags: ['crisis_exploited'] },
        result: '빈 저택, 빈 의석. 회랑의 주인들이 도망친 자리를 {name:이} 차지했다. 균열은 여전히 벌어지고 있었다.',
      },
    ],
  },
  {
    id: 'h_seal_fall',
    stage: ['midlife', 'elder'],
    forced: true,
    when: { flags: ['crisis'], notFlags: ['crisis_over'] },
    spectacle: { art: 'ruin', tone: 'dread', title: '도시가 무너진다', sub: '봉인이 끝내 버티지 못했다' },
    text:
      '균열이 우물 전체를 삼켰다. 재의 골목이 무너지고, 계약소 시계탑이 꺾였다. 자유로워진 계약체들이 하늘을 메웠다.\n\n' +
      '{contractor:은} 아직 {name}의 곁에 있었다. "선택해. 시간이 없다."',
    choices: [
      {
        text: '명령한다. "멈춰라."',
        effects: { flags: ['crisis_over', 'sealed_by_oath'], toll: 8 },
        result: '세상이 한 박자 멈췄다. 그 틈에 균열이 닫혔다. 도시의 절반이 남았다. 남은 절반은 그것을 기적이라 불렀다.',
        lastWord: {
          twisted: { flags: ['crisis_over', 'city_scarred'], lose: '고향의 절반', toll: 12 },
          twistedResult: '모든 것이 멈췄다. 무너지던 골목도, 그 안의 사람들도. 그들은 지금도 그 자세 그대로 서 있다.',
        },
      },
      { text: '끝까지 남아 사람들을 끌어올린다', hint: '돌아올 수 없다', effects: { ending: 'ruin' } },
      {
        text: '무너지는 도시를 등진다',
        effects: { flags: ['crisis_over', 'city_scarred'], rank: -2, toll: 12, traits: { cold: 5, compassion: -4 } },
        result: '살아남았다. 하이델의 절반이 우물 속으로 가라앉았다. 남은 사람들은 서로의 그림자를 세며 살아가게 되었다.',
      },
    ],
  },

  // ── 붉은 달의 밤
  {
    id: 'h_red_moon',
    stage: ['youth', 'youngAdult', 'midlife', 'elder'],
    forced: true,
    when: { flags: ['omen_redmoon'], ageMin: 16 },
    spectacle: { art: 'moon', tone: 'mystery', title: '붉은 달의 밤', sub: '백 년에 한 번, 계약이 하룻밤 잠든다' },
    text:
      '달이 붉게 떴다. 하이델의 모든 계약이 하룻밤 잠드는 밤이었다. 그림자에서 {contractor:이} 걸어 나와, 처음으로 제 모습으로 {name} 앞에 섰다.\n\n' +
      '"오늘 밤만은 나도 묶여 있지 않다." 그것이 말했다. "물어볼 것이 있다면 지금 물어라."',
    choices: [
      { text: '진짜 이름을 묻는다', effects: { flags: ['true_name'], dominance: 25, toll: 6 }, result: '그것은 오래 망설이다가 이름을 말했다. 사람의 혀로는 반쯤밖에 발음할 수 없는 이름이었다. 그 반쪽만으로도, 아침이 되자 그것은 {name}의 눈치를 보기 시작했다.' },
      { text: '문을 걸어 잠그고 아침을 기다린다', effects: { traits: { suspicion: 5, impulse: -4 } }, result: '밤새 문 너머에서 무언가가 기다렸다. 아침이 오자 그것은 다시 그림자 속에 있었다. 묻지 않은 질문은 평생 따라다녔다.' },
      { text: '달 아래를 함께 걷는다', effects: { affinity: 20, traits: { devotion: 4 } }, result: '둘은 말없이 도시를 한 바퀴 돌았다. 계약자와 계약체가 아니라, 그냥 둘이서. 그런 밤은 다시 오지 않았다.' },
    ],
  },

  // ── 그림자가 하나뿐인 밤
  {
    id: 'h_void_night',
    stage: ['youngAdult', 'midlife'],
    forced: true,
    when: { flags: ['omen_void'] },
    spectacle: { art: 'void', tone: 'mystery', title: '그림자가 하나뿐인 밤', sub: '계약이 하룻밤 사라졌다' },
    text:
      '잠에서 깼을 때 무언가가 이상했다. 너무 조용했다. 등불 아래 발밑을 보니, 그림자가 하나뿐이었다.\n\n' +
      '{contractor:이} 없었다. 대가도, 속삭임도, 무언가를 가져갈 손도. 태어나서 처음 맛보는 가벼움이었다.',
    choices: [
      { text: '아침까지 그대로 둔다', effects: { flags: ['tasted_freedom', 'faction_severance'], traits: { devotion: -4 } }, result: '아침이 오자 그림자는 다시 둘이었다. 하지만 {name:은} 이제 알았다. 계약이 없는 삶이 어떤 무게인지. 그리고 그것을 끊는 방법을 찾기 시작했다.' },
      { text: '이름을 불러 돌아오게 한다', effects: { affinity: 15, traits: { devotion: 5 } }, result: '부르자마자 그림자가 다시 갈라졌다. {contractor:은} 아무 말도 하지 않았다. 다만 그날 이후, 대가를 가져가는 손이 조금 느려졌다.' },
      { text: '그 틈에 계약소 장부를 고쳐 쓴다', effects: { rank: 1, flags: ['tasted_freedom'], traits: { ambition: 5 } }, result: '계약체가 없는 밤에는 감시하는 눈도 없었다. 장부의 한 줄이 바뀌었고, 아침이 되자 {name}의 자리가 한 계단 올라가 있었다.' },
    ],
  },

  // ── 첫 계약자의 눈
  {
    id: 'h_first_eye',
    stage: ['midlife', 'elder'],
    forced: true,
    when: { flags: ['omen_eye'] },
    spectacle: { art: 'eye', tone: 'dread', title: '첫 계약자', sub: '우물 바닥에서 무언가가 눈을 떴다' },
    text:
      '우물 가장자리를 지나던 밤이었다. 바닥 깊은 곳에서 거대한 눈 하나가 떠올랐다. 천 년 전, 도시를 산 값으로 첫 계약을 맺은 그것이었다.\n\n' +
      '눈은 {name:을} 정확히 바라보고 있었다. {contractor:은} 그림자 속으로 바짝 움츠러들었다.',
    choices: [
      { text: '눈을 마주한다', effects: { flags: ['first_gaze'], dominance: 20, toll: 10 }, result: '얼마나 서 있었는지 모른다. 눈이 먼저 감겼다. 그날부터 모든 계약체가 {name:을} 피해 다녔다. 마치 무언가의 표식이 찍힌 것처럼.' },
      { text: '말을 건넨다', effects: { flags: ['first_gaze'], affinity: -10, traits: { suspicion: 5 }, lose: '꿈' }, result: '눈은 대답하지 않았다. 대신 그날 이후 {name:은} 꿈을 꾸지 않게 되었다. 대답은 거기 있었을지도 모른다.' },
      { text: '눈을 감고 지나간다', effects: { traits: { ambition: -4, impulse: -3 } }, result: '등 뒤로 시선이 따라왔다. 우물을 벗어날 때까지. 아니, 그 뒤로도 오래.' },
    ],
  },
];
