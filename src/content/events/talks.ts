// 밤의 대화: 단계마다 한 번쯤, 계약체와 마주 앉아 말을 나눈다.
// 성향보다 관계(친밀 affinity / 주도권 dominance)를 직접 움직이는 사건들. 떠난 계약체(abandoned)와는 대화가 없다.
import type { EventDef } from '../../engine/types';

const TALK = { notFlags: ['abandoned'] };

export const talks: EventDef[] = [
  // 돌아온 그림자: 버려진 계약에서 무색을 벗어나면, 떠났던 계약체가 한 번 돌아와 묻는다
  {
    id: 'x_shadow_returns',
    stage: ['youth', 'youngAdult', 'midlife', 'elder'],
    forced: true,
    // 무색을 벗어난 뒤, 한 성향이 '깊음'(75)까지 차올라야 돌아온다 (그냥 벗어나는 것만으로는 너무 흔했다)
    when: {
      flags: ['abandoned', 'color_returned'],
      any: [
        { tierMin: { cold: 3 } }, { tierMin: { compassion: 3 } }, { tierMin: { ambition: 3 } },
        { tierMin: { suspicion: 3 } }, { tierMin: { impulse: 3 } }, { tierMin: { devotion: 3 } },
      ],
    },
    spectacle: { art: 'void', tone: 'mystery', title: '그림자가 돌아왔다', sub: '버려진 계약의 문을 누군가 두드렸다' },
    text:
      '오랫동안 하나뿐이던 그림자 곁에, 어느 저녁 두 번째 그림자가 다시 섰다. 낯설 만큼 익숙한 모양이었다.\n\n' +
      '{contractor:이} 말했다. "네 안에 다시 색이 들었더군. 아무것도 원하지 않던 자가, 무언가를 원하게 되었어." 잠시 뒤 덧붙였다. "다시 계약할 테냐. 이번엔 값이 조금 더 비싸다."',
    choices: [
      {
        text: '다시 손을 내민다',
        hint: '대가를 치르고 계약을 되찾는다',
        effects: { unflags: ['abandoned'], flags: ['shadow_returned'], affinity: 10, toll: 8 },
        result: '그림자가 발밑으로 스며들었다. 손목에 오래된 계약 문양이 다시 떠올랐다. 아팠다. 그래도 발밑이 조금 덜 추웠다.',
      },
      {
        text: '"돌아오지 마라. 이제 나 혼자로 충분하다."',
        effects: { traits: { cold: 3, devotion: -2 }, flags: ['refused_return'] },
        result: '{contractor:은} 한참 {name:을} 바라보다가 사라졌다. 이번에는 정말로. 그날 밤, 그림자 하나로도 잠이 잘 왔다.',
      },
      {
        text: '"돌아와라. 대신 이번엔 내가 고삐를 쥔다."',
        effects: { unflags: ['abandoned'], flags: ['shadow_returned'], dominance: 15 },
        result: '혈서가 타오르자 그림자가 무릎을 꿇은 채로 돌아왔다. 버려졌던 계약이, 처음으로 {name}의 문장으로 다시 쓰였다.',
        lastWord: {
          twisted: { unflags: ['abandoned'], flags: ['shadow_returned'], affinity: -10, dominance: -10 },
          twistedResult: '그것은 돌아왔다. 다만 고삐는 처음부터 그것의 손에 있었다는 듯이, 아주 느긋하게.',
        },
      },
    ],
  },
  {
    id: 't_talk_name',
    stage: 'childhood',
    when: { ...TALK, ageMin: 6 },
    weight: 16,
    text: '잠들기 전, {name:은} 벽에 비친 두 번째 그림자에게 처음으로 말을 걸었다. "너는… 이름이 뭐야?"\n\n그림자가 오래 대답하지 않았다. 그러다 아주 작게 말했다. "그런 걸 물은 아이는 처음이다."',
    choices: [
      {
        text: '"그럼 내가 지어 줄게."',
        effects: { traits: { devotion: 2 }, affinity: 8 },
        result: '{name:은} 밤새 이름을 골랐다. {contractor:은} 그중 하나를 입 안에서 오래 굴렸다. 마음에 든다는 말은 하지 않았다. 대신 그날 밤엔 악몽이 오지 않았다.',
      },
      {
        text: '"너는 내 거야. 이름 같은 건 필요 없어."',
        effects: { traits: { ambition: 2 }, dominance: 8, affinity: -3 },
        result: '그림자가 잠시 일렁였다. 웃음인지 분노인지 알 수 없었다. "그래. 오늘은 그렇다고 해 두지."',
      },
      {
        text: '"…사실 네가 무서워."',
        effects: { traits: { compassion: 2 }, affinity: 5, dominance: -5 },
        result: '{contractor:은} 처음으로 목소리를 낮췄다. {say:fear_ok}',
      },
    ],
  },
  {
    id: 't_talk_want',
    stage: 'youth',
    when: TALK,
    weight: 16,
    text: '감정식 뒤의 어느 밤, {contractor:이} 먼저 말을 걸었다. 드문 일이었다.\n\n{say:want}',
    choices: [
      {
        text: '숨김없이 털어놓는다',
        effects: { traits: { suspicion: -3 }, affinity: 8, dominance: -4 },
        result: '말을 마치자 방 안이 조용해졌다. {contractor:은} 그 소원을 따라 한 번 읊었다. 마치 장부에 적어 두려는 것처럼.',
      },
      {
        text: '"그건 네가 알 바 아니야."',
        effects: { traits: { suspicion: 3 }, dominance: 8, affinity: -5 },
        result: '{contractor:은} 더 묻지 않았다. 다만 그 뒤로 한동안, {name:이} 무언가를 원할 때마다 등 뒤가 서늘했다.',
      },
      {
        text: '"너는? 너는 뭘 원하는데?"',
        effects: { traits: { compassion: 2 }, affinity: 4, flags: ['asked_contractor'] },
        result: '긴 침묵. 그리고 낮은 목소리. "…천 년 동안, 아무도 그걸 묻지 않았다." 대답은 끝내 하지 않았다. 하지만 그날부터 그것은 {name:을} 조금 다르게 보았다.',
      },
    ],
  },
  {
    id: 't_talk_hate',
    stage: 'youngAdult',
    when: TALK,
    weight: 16,
    text: '잃은 것을 세던 밤이었다. {contractor:이} 물었다.\n\n{say:hate}',
    choices: [
      {
        text: '"미워해. 그래도 같이 간다."',
        effects: { traits: { cold: 2 }, affinity: 5, dominance: 5 },
        result: '{contractor:은} 그 대답이 마음에 드는 모양이었다. {say:honest}',
      },
      {
        text: '"아니. 너 때문이 아니야."',
        effects: { traits: { devotion: 2 }, affinity: 8 },
        result: '거짓말인지 아닌지, {name}도 몰랐다. {contractor:은} 알았을 것이다. 그래도 아무 말 하지 않았다.',
      },
      {
        text: '대답하지 않고 등을 돌린다',
        effects: { traits: { compassion: -2 }, affinity: -5 },
        result: '그날 밤 그림자는 평소보다 한 뼘 멀리 떨어져 누웠다.',
      },
    ],
  },
  {
    id: 't_talk_after',
    stage: 'midlife',
    when: TALK,
    weight: 16,
    text: '흰머리를 처음 발견한 날, {name:이} 먼저 물었다. "우리가 끝나면, 너는 어디로 가지?"\n\n{contractor:은} 한참 뒤에 답했다. {say:after}',
    choices: [
      {
        text: '"이번엔 그러지 마. 나랑 같이 가."',
        effects: { traits: { devotion: 3 }, affinity: 10, dominance: -6 },
        result: '{contractor:이} 웃었다. 처음 듣는, 사람 같은 웃음이었다. "그런 계약은 없다." 그러고는 덧붙였다. "…아직은."',
      },
      {
        text: '"네가 갈 곳은 내가 정한다."',
        effects: { traits: { ambition: 3 }, dominance: 12, affinity: -4 },
        result: '그림자가 바닥에 납작하게 붙었다. 순종인지 인내인지 알 수 없었다. "정해 보아라. 할 수 있다면."',
      },
      {
        text: '"그럼 나는 너를 잊을 거야."',
        effects: { traits: { suspicion: 2, devotion: -3 }, affinity: -8 },
        result: '"잊는 건 사람의 특권이지." {contractor:이} 말했다. "나는 잊지 못한다. 그게 내 대가다."',
      },
    ],
  },
  {
    id: 't_talk_last',
    stage: 'elder',
    when: { ...TALK, ageMin: 70 }, // 정산일의 종이 울리는 밤은 생의 끝 무렵에
    weight: 18,
    text: '창밖으로 정산일의 종이 멀리서 울렸다. {contractor:이} {name}의 침상 곁에 앉았다.\n\n{say:regret}',
    choices: [
      {
        text: '"너를 만난 것만은 아니야."',
        effects: { affinity: 10 },
        result: '{contractor:은} 고개를 돌렸다. 그림자에게도 표정이 있다면, 그것은 아마 들키고 싶지 않은 표정이었다.',
      },
      {
        text: '"전부 후회해. 너까지."',
        effects: { traits: { cold: 2 }, affinity: -6, dominance: 6 },
        result: '"그래도 끝까지 왔군." 그것은 화내지 않았다. 오히려 조금 자랑스러운 목소리였다.',
      },
      {
        text: '"그때 물었지. 네가 원하던 건 이루었어?"',
        when: { flags: ['asked_contractor'] },
        effects: { affinity: 12, flags: ['heard_wish'] },
        result: '오래된 질문이 돌아오자 {contractor:은} 한참을 웃었다. "그래. 누군가 끝까지 내 이름을 궁금해하는 것. 그거였다." {name:은} 그 대답을 아무에게도 말하지 않았다.',
      },
      {
        text: '아무 말 없이 웃기만 한다',
        effects: { traits: { impulse: -2, suspicion: -2 }, affinity: 3 },
        result: '말이 필요 없는 밤도 있었다. 둘은 종소리가 그칠 때까지 같은 창을 보았다.',
      },
    ],
  },
];
