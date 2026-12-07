// 조건이 붙은 이벤트: 계약체 종류 / 세력 / 칭호 / 강제(이름 지움, 모순의 아이).
import type { EventDef } from '../../engine/types';

const HINT = '이 선택은 마음에 흔적을 남긴다';
const LATER = ['youth', 'youngAdult', 'midlife', 'elder'] as const;

export const special: EventDef[] = [
  // ── 계약체 종류별
  {
    id: 'k_demon_deal',
    stage: ['youth', 'youngAdult'],
    when: { kind: ['demon'] },
    weight: 20,
    text:
      '"작은 거래 하나 하지." {contractor:이} 손가락을 튕겼다.\n\n' +
      '"원하는 걸 하나 말해. 값은 그다음에 정하자."',
    choices: [
      {
        text: '"더 높은 곳."',
        effects: { traits: { ambition: 8 }, affinity: 6, toll: 6, lose: '첫 기억 하나' },
        result: '다음 날, 계약소 사람들이 {name}의 이름을 부르는 목소리가 공손해져 있었다. 대신 가장 오래된 기억 하나가 떠오르지 않았다.',
      },
      {
        text: '"아무것도."',
        hint: HINT,
        effects: { traits: { ambition: -6 }, affinity: -5, dominance: 6 },
        result: '"거래하지 않는 것도 거래다." {contractor:은} 웃었지만, 눈은 웃지 않았다.',
      },
      {
        text: '"값부터 말해."',
        effects: { traits: { suspicion: 3, ambition: 3 }, affinity: 3 },
        result: '"영리하군." {contractor:은} 값을 말해주지 않았다. 대신 오래도록 {name:을} 바라보았다.',
      },
    ],
  },
  {
    id: 'k_wraith_vigil',
    stage: ['youth', 'youngAdult'],
    when: { kind: ['wraith'] },
    weight: 20,
    text:
      '밤마다 {contractor:이} 기억을 보여주었다. {name}의 기억이 아니었다.\n\n' +
      '앞서 이 계약을 짊어졌던 누군가의, 마지막 날이었다.',
    choices: [
      {
        text: '끝까지 지켜본다',
        effects: { traits: { suspicion: 5, devotion: 5 }, flags: ['saw_predecessor'] },
        result: '그 사람은 웃으며 죽었다. 왜 웃었는지는, 끝내 보여주지 않았다.',
      },
      {
        text: '그 사람의 이름을 묻는다',
        hint: HINT,
        effects: { traits: { compassion: 5, devotion: 3 }, affinity: 6 },
        result: '{contractor:은} 오래 대답하지 않았다. 그러다 아주 작게, 이름 하나를 불렀다. 처음으로 떨리는 목소리였다.',
      },
      {
        text: '눈을 감는다',
        effects: { traits: { devotion: -4, suspicion: -2 }, affinity: -4 },
        result: '눈을 감아도 보였다. 망령의 기억은 눈꺼풀 안쪽에서 상영된다.',
      },
    ],
  },
  {
    id: 'k_spirit_taste',
    stage: ['childhood', 'youth'],
    when: { kind: ['spirit'] },
    weight: 20,
    text: '어느 아침부터 꿀이 쓰게 느껴졌다. {contractor:은} 미안해하지 않았다. 원래 그런 것이니까.',
    effects: { traits: { impulse: 3 }, toll: 5, lose: '단맛' },
  },
  {
    id: 'k_god_prayer',
    stage: ['childhood', 'youth'],
    when: { kind: ['godRemnant'] },
    weight: 20,
    text:
      '"무릎을 꿇어라." 목소리는 머리 위가 아니라 뼛속에서 울렸다.\n\n' +
      '"그러면 오늘 밤, 네 어머니의 열이 내릴 것이다."',
    choices: [
      {
        text: '무릎을 꿇는다',
        effects: { traits: { devotion: 7, suspicion: -4 }, affinity: 6, dominance: -6 },
        result: '열은 내렸다. 그날부터 {name}의 무릎에는 굳은살이 박이기 시작했다.',
      },
      {
        text: '이를 악물고 선다',
        hint: HINT,
        effects: { traits: { suspicion: 6, devotion: -4 }, affinity: -6, dominance: 6 },
        result: '열은 사흘 뒤에야 내렸다. 사흘 내내, 집 안의 촛불이 하나도 켜지지 않았다.',
      },
      {
        text: '어머니 곁에서 밤을 새운다',
        effects: { traits: { compassion: 6 } },
        result: '{contractor:은} 기도 대신 젖은 수건을 짜는 손을 오래 내려다보았다. 이해할 수 없다는 듯이.',
      },
    ],
  },
  {
    id: 'k_hungry_mouth',
    stage: ['youth', 'youngAdult', 'midlife'],
    when: { kind: ['hungry'] },
    weight: 20,
    text: '{contractor:이} 배고프다고 했다. 무엇을 먹고 싶은지는 말하지 않았다. 말할 수 없는 것인지도 몰랐다.',
    choices: [
      {
        text: '무언가를 내어준다',
        effects: { toll: 8, affinity: 10, lose: '이름 모를 하루' },
        result: '배부른 소리가 났다. 그날 하루가 통째로 기억에서 사라졌다.',
      },
      {
        text: '굶긴다',
        hint: HINT,
        effects: { traits: { cold: 4, impulse: -3 }, affinity: -6, dominance: 10 },
        result: '밤새 벽 안쪽에서 긁는 소리가 났다. 아침이 되자, 소리는 조금 작아져 있었다.',
      },
      {
        text: '함께 굶는다',
        effects: { traits: { devotion: 5, compassion: 3 } },
        result: '둘은 사흘을 같이 굶었다. 그것이 처음으로, {name:을} 먹이가 아닌 무언가로 보았다.',
      },
    ],
  },

  // ── 세력
  {
    id: 'f_severance_rite',
    stage: ['youngAdult', 'midlife'],
    when: { flags: ['faction_severance'] },
    weight: 30,
    text:
      '해방회의 지하실, 촛불 아래에서 늙은 사제가 실 한 타래를 내밀었다.\n\n' +
      '"계약은 실로 엮여 있다. 한 가닥만 끊어보아라. 혈서로."',
    choices: [
      {
        text: '실 한 가닥을 직접 끊어 본다',
        hint: '이 선택은 마음에 흔적을 남긴다',
        effects: { traits: { suspicion: 6, impulse: 3 }, dominance: 8, flags: ['severance_thread'] },
        result: '실이 끊어지는 소리는 아주 작았다. {contractor:이} 처음으로 움찔했다. 사제가 속삭였다. "진짜는 정산의 날에 끊는다. 그때까지 혈서 한 줄을 아껴 두어라."',
      },
      {
        text: '아직은 때가 아니다',
        effects: { traits: { impulse: -5 } },
        result: '사제는 실을 거두며 말했다. "때는 오지 않는다. 고르는 것이다."',
      },
      {
        text: '사제를 계약소에 넘긴다',
        effects: { traits: { ambition: 5, devotion: -4 }, unflags: ['faction_severance'], flags: ['informer'], affinity: 4 },
        result: '그날 밤 지하실의 촛불이 모두 꺼졌다. {contractor:은} 아주 오래, 소리 없이 웃었다.',
      },
    ],
  },
  {
    id: 'f_predator_hunt',
    stage: ['youngAdult', 'midlife'],
    when: { flags: ['faction_predators'] },
    weight: 30,
    text:
      '길드가 사냥감을 정해주었다. 상등급 계약을 가진 늙은 상인.\n\n' +
      '계약체를 뜯어내면, 그 힘의 일부는 {name}의 것이 된다.',
    choices: [
      {
        text: '사냥에 나선다',
        effects: { traits: { ambition: 8, impulse: 4 }, affinity: 5, toll: 4 },
        result: '상인의 그림자가 찢어지는 소리를, {name:은} 평생 잊지 못했다. 잊고 싶지도 않았다.',
      },
      {
        text: '상인에게 몰래 경고한다',
        hint: HINT,
        effects: { traits: { compassion: 7 }, flags: ['guild_traitor'] },
        result: '상인은 그날 밤 도시를 떠났다. 길드의 장부에 {name}의 이름이 붉게 적혔다.',
      },
      {
        text: '길드에서 발을 뺀다',
        effects: { traits: { ambition: -5 }, unflags: ['faction_predators'] },
        result: '길드는 붙잡지 않았다. 대신 오랫동안 {name}의 뒤를 밟았다.',
      },
    ],
  },
  {
    id: 'f_inspector_order',
    stage: ['youngAdult', 'midlife'],
    when: { flags: ['faction_inspectors'] },
    weight: 30,
    text:
      '감찰관 명령서가 내려왔다. 해방회의 집회에 드나든 아이 하나를 잡아들일 것.\n\n' +
      '아이는 열두 살이었다.',
    choices: [
      {
        text: '명령대로 한다',
        effects: { traits: { ambition: 6, cold: 4 }, affinity: 3 },
        result: '아이는 울지 않았다. 계약소의 문이 닫힐 때까지, {name}에게서 눈을 떼지 않았다.',
      },
      {
        text: '아이를 놓아준다',
        hint: HINT,
        effects: { traits: { compassion: 7, ambition: -3 }, flags: ['inspector_traitor'] },
        result: '아이는 골목 끝에서 한 번 돌아보았다. 그 얼굴이 오래도록 꿈에 나왔다.',
      },
      {
        text: '아이의 계약체만 압수한다',
        effects: { traits: { suspicion: 4, ambition: 3 } },
        result: '그림자가 하나뿐인 아이는 가볍게 뛰어 달아났다. 무엇을 빼앗은 것인지, {name:은} 한참 뒤에야 알았다.',
      },
    ],
  },

  // ── 칭호가 여는 이벤트
  {
    id: 't_council_seat',
    stage: ['midlife', 'elder'],
    when: { rankMin: 8, titles: ['crownless', 'flame_ambition', 'loyal_blade', 'gambler_throne'] },
    weight: 30,
    text:
      '금빛 회랑의 의회에 빈자리가 났다. 그 자리는 피와 계약으로만 얻을 수 있다고들 했다.\n\n' +
      '지금의 {name}에게는 둘 다 있었다.',
    choices: [
      {
        text: '자리를 차지한다',
        effects: { traits: { ambition: 8 }, rankAtLeast: 11, dominance: 8 },
        result: '의자는 생각보다 차가웠다. 앉자마자, 회랑의 모든 계약체가 {name:을} 향해 고개를 돌렸다.',
      },
      {
        text: '꼭두각시를 앉히고 뒤에서 움직인다',
        effects: { traits: { suspicion: 5, cold: 3 }, affinity: 5 },
        result: '{contractor:은} 이 방식을 아주 마음에 들어 했다.',
      },
      {
        text: '고개를 젓는다',
        hint: HINT,
        effects: { traits: { ambition: -6 } },
        result: '빈자리는 사흘 만에 채워졌다. 그 사흘 동안, 회랑의 누구도 {name:을} 이해하지 못했다.',
      },
    ],
  },
  {
    id: 't_saint_line',
    stage: ['youngAdult', 'midlife'],
    when: { titles: ['saint_vessel', 'well_guardian', 'wounded_savior', 'moth'] },
    weight: 30,
    text:
      '{name}의 문 앞에 줄이 생겼다. 대가를 대신 짊어져 달라는 사람들이었다.\n\n' +
      '맨 앞의 노파는 손녀의 이름이 적힌 쪽지를 쥐고 있었다.',
    choices: [
      {
        text: '모두 받아준다',
        hint: HINT,
        effects: { traits: { compassion: 8, devotion: 4 }, toll: 10 },
        result: '그날 밤, {name}의 그림자가 눈에 띄게 무거워졌다. 줄은 다음 날에도 있었다.',
      },
      {
        text: '노파의 것만 받는다',
        effects: { traits: { compassion: 4, suspicion: 2 }, toll: 4 },
        result: '노파는 쪽지를 {name}의 손에 쥐여주고 울었다. 나머지 사람들은 조용히 흩어졌다.',
      },
      {
        text: '문을 닫는다',
        effects: { traits: { cold: 5, compassion: -4 } },
        result: '문 너머에서 오래도록 사람들이 서 있었다. 발소리가 사라진 건 새벽이었다.',
      },
    ],
  },

  // ── 강제 이벤트
  {
    id: 'x_name_erased',
    stage: [...LATER],
    forced: true,
    // 헌신이 깊고, 계약체와 가까우며, 이미 대부분을 치렀을 때만 (그보다 느슨하면 네 판에 한 번꼴로 일어났다)
    when: { tierMin: { devotion: 3 }, tollMin: 75, affinityMin: 40, notFlags: ['name_erased'] },
    text:
      '누군가를 위해 너무 많은 것을 내어준 밤, {contractor:이} 다정하게 말했다. "이제 그것도 필요 없겠지."\n\n' +
      '아침에 눈을 떴을 때, 아무도 {name}의 이름을 기억하지 못했다. {name} 자신조차.',
    choices: [
      {
        text: '받아들인다',
        effects: { traits: { suspicion: -3, ambition: -3 }, flags: ['name_erased'], affinity: 8, lose: '이름' },
        result: '그날부터 {name:은} 불리지 않았다. 불리지 않아도, 곁에 있을 수는 있었다.',
      },
      {
        text: '명령한다. "이름은 가져가지 마라."',
        effects: { dominance: 10, traits: { suspicion: 3 } },
        result: '이름이 돌아왔다. 입 안에서 낯선 사탕처럼 굴러다녔다.',
        lastWord: {
          twisted: { flags: ['name_erased'], toll: 6, lose: '이름' },
          twistedResult: '{contractor:은} 이름을 돌려주었다. 다만 그것은 {contractor:이} 기억하는 이름, 오래전 다른 계약자의 이름이었다. {name:은} 그 이름에 대답하지 않기로 했다.',
          byKind: {
            demon: { twistedResult: '악마는 이름을 돌려주었다. 계약서에 적힌 글자 그대로. 다만 다른 사람들은 여전히 그 글자를 읽지 못했다.' },
            wraith: { twistedResult: '망령은 이름을 돌려주었다. 그 이름을 부를 수 있는 것이 이제 망령 하나뿐이라는 것만 빼면.' },
            spirit: { twistedResult: '정령은 이름을 바람에 실어 돌려보냈다. 이름은 돌아오는 길에 흩어졌다. 정령은 미안해하지 않았다.' },
            // 신의 잔재만은 이름을 지우지 않는다: 이름은 남되, 그 이름이 신의 것이 된다
            godRemnant: { twisted: { traits: { devotion: 5, suspicion: -3 }, toll: 6, flags: ['god_named'] }, twistedResult: '이름이 돌아왔다. 다만 신의 잔재가 제 입으로 다시 불러 준 이름이었다. 그날부터 누가 그 이름을 부를 때마다, 무릎이 저절로 굽었다.' },
            hungry: { twistedResult: '아귀는 이름을 뱉어 냈다. 반쯤 씹힌 채로. 아무도 그것을 끝까지 발음하지 못했다.' },
          },
        },
      },
    ],
  },
  {
    id: 'x_contradiction',
    stage: [...LATER],
    forced: true,
    when: { titles: ['contradiction'] },
    text:
      '같은 날, {name:은} 적의 목을 베었고 그 적의 아이를 거두었다. 손은 한 번도 떨리지 않았다.\n\n' +
      '{contractor:은} 처음으로 {name:을} 두려워했다.',
    effects: { dominance: 20, flags: ['contradiction_seen'] },
  },
];
