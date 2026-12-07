// 왕의 생: 비밀 이름 '아델리크'로 태어난 생 (engine/life.ts ROYAL_NAME).
// 지금의 하이델, 열네 계층 맨 위. 국왕의 셋째로 태어난다. 왕관은 고삐다.
// 왕가는 첫 계약자의 핏줄이고, 우물 바닥의 눈은 천 년째 왕을 통해 먹는다. 해마다 왕은 사람을 우물로 내려보낸다(「우물의 은총」).
// era: 'royal' 사건만 이 생에 나온다 (engine/select.ts eraOk). 마흔셋, 마지막 은총(ry_last_tithe)에서 생이 끝난다. 결말 셋:
//   봉인의 왕(royal_seal) : 영원히 바친다. 언제나. 수명이 다해도 여기서 끝난다
//   마지막 왕(royal_last) : 우물 바닥에서 끊는 법을 들었다면(ry_cut_known), 왕관을 들고 내려가 계약을 끊는다 → world_kingless
//   탑의 왕(royal_tower)  : 누나나 벨루아에게 왕좌를 빼앗기거나 넘긴다
// 지금의 생에 나오는 귀띔(동전의 이름)과 '왕 없는 하이델'의 메아리도 여기 있다 (era 없음).
import type { EventDef, FillerDef } from '../../engine/types';

const R = 'royal' as const;
const VOICE = '"오랜만이다, 하이델."';

export const royal: EventDef[] = [
  // ── 유년기: 왕좌까지 남은 숫자를 세는 법 ─────────────────────
  {
    id: 'ry_birth',
    era: R,
    stage: 'childhood',
    forced: true,
    text:
      '하이델력 천이백 몇 해, 금빛 회랑 꼭대기의 왕궁에서 종이 서른세 번 울렸다. 국왕의 셋째가 태어났다는 종이었다. 회랑의 귀족들은 잔을 들었고, 재의 골목 사람들은 종소리를 세다가 그만두었다.\n\n' +
      '산파가 아기를 들어 올리자 등불 아래 그림자가 둘로 갈라졌다. 하이델에서는 흔한 일이다. 다만 두 번째 그림자가, 아주 조금, 땅 밑을 향해 기울어 있었다. 아무도 그것을 보지 못했다. 보았다 해도 말하지 않았을 것이다.',
  },
  {
    id: 'ry_count',
    era: R,
    stage: 'childhood',
    forced: true,
    when: { ageMin: 4 },
    text:
      '{name:이} 처음 배운 셈은 사과도 동전도 아니었다. 유모가 손가락 셋을 펴 보였다. "큰 왕자님, 공주님, 그리고 왕자님. 왕좌까지는 둘이 남았어요." 유모는 웃으며 손가락 둘을 접었다.\n\n' +
      '그날 밤 {name:은} 혼자 손가락을 접었다 폈다 했다. 그리고 그 숫자에 빼앗기지 않을 것 하나를 꼭 쥐었다.',
    choices: [
      { text: '어머니의 손', effects: { treasure: 'family', traits: { devotion: 3 } } },
      { text: '단 하나의 친구', effects: { treasure: 'friend', traits: { compassion: 3 } } },
      { text: '잊고 싶지 않은 기억', effects: { treasure: 'memory', traits: { suspicion: 3 } } },
      { text: '회랑 밖 세상의 맛과 소리', effects: { treasure: 'senses', traits: { impulse: 3 } } },
      { text: '왕관에 묶이지 않는 자유', effects: { treasure: 'freedom', traits: { ambition: 3 } } },
      { text: '자신의 이름', effects: { treasure: 'name', traits: { cold: 3 } } },
    ],
  },
  {
    id: 'ry_friend',
    era: R,
    stage: 'childhood',
    forced: true,
    when: { ageMin: 5 },
    text:
      '세탁실 하녀의 아이 {friend:은} 이름 없는 우물에서 태어났다고 했다. 왕궁에 들어온 우물 태생은 손등에 작은 낙인을 받는다. 은총을 입은 집이라는 표시였다.\n\n' +
      '{friend:이} 빨래 바구니 뒤에서 {name:을} 훔쳐보다 눈이 마주쳤다. 도망치지 않았다. "왕자님 그림자는 왜 아래로 기울어요?"',
    choices: [
      { text: '"너도 보여?" 바구니 뒤로 같이 숨는다', effects: { traits: { compassion: 4, impulse: 2 }, flags: ['ry_friend'] }, result: '그날부터 둘은 세탁실의 김 속에서 만났다. {friend:은} 우물 이야기를 해 주었다. 밤마다 바닥에서 누가 이름을 부른다고 했다.' },
      { text: '"무엄하다." 시종을 부른다', effects: { traits: { cold: 4, ambition: 2 } }, result: '{friend:은} 고개를 숙이고 사라졌다. 그 뒤로도 복도 끝에서 가끔 그 눈과 마주쳤다. 아무 말도 하지 않는 눈이었다.' },
    ],
  },
  {
    id: 'ry_passage',
    era: R,
    stage: 'childhood',
    when: { ageMin: 7 },
    weight: 30,
    text:
      '서고의 낡은 지도 뒤에서 바람이 불어왔다. 벽돌 하나를 밀자 좁은 계단이 아래로 이어졌다. 계단은 왕궁의 지하실을 지나, 회랑의 배수로를 지나, 재의 골목 어느 빵집 뒤뜰로 나 있었다.\n\n' +
      '처음 본 골목은 냄새가 났다. 사람들은 마르고, 웃고, 싸웠다. 아무도 {name:을} 알아보지 못했다.',
    choices: [
      { text: '빵을 훔쳐 골목 아이들과 나눠 먹는다', effects: { traits: { compassion: 4, impulse: 3 }, flags: ['ry_passage'] }, result: '훔친 빵은 왕궁의 빵보다 맛있었다. 골목 아이들은 {name:을} "회랑에서 떨어진 애"라고 불렀다.' },
      { text: '돌아가 이 길을 아무에게도 말하지 않는다', effects: { traits: { suspicion: 4 }, flags: ['ry_passage'] }, result: '{name:은} 벽돌을 제자리에 밀어 넣었다. 언젠가 이 길이 필요해질 거라는 걸, 아이는 이미 알았다.' },
      { text: '근위대장에게 알린다', effects: { traits: { cold: 3, devotion: 3 } }, result: '이튿날 계단은 벽돌로 메워졌다. 근위대장이 {name:의} 머리를 쓰다듬었다. "훌륭하십니다, 왕자님." 칭찬은 오래가지 않았다.' },
    ],
  },
  {
    id: 'ry_mirror',
    era: R,
    stage: 'childhood',
    forced: true,
    when: { ageMin: 9 },
    spectacle: { art: 'eye', tone: 'mystery', title: '거울의 방', sub: '천 년의 왕들, 같은 그림자' },
    text:
      '왕궁 가장 안쪽, 거울의 방에는 역대 국왕의 초상화가 걸려 있다. 화가들은 사람을 그릴 때 계약체의 그림자를 그리지 않는다. 그게 하이델의 법도다.\n\n' +
      '그런데 왕들의 초상에는 모두 그림자가 둘이었다. 두 번째 그림자는 왕마다 달라야 했다. 계약체가 다르니까. 하지만 천 년의 왕들의 두 번째 그림자는 모두 같은 모양이었다. 모두 같은 쪽, 이름 없는 우물이 있는 쪽으로 기울어 있었다. {name:은} 자기 발밑을 내려다보았다.',
    choices: [
      { text: '초상화 속 그림자를 손가락으로 따라 그린다', effects: { traits: { suspicion: 5 }, flags: ['ry_mirror'] }, result: '그림자의 끝은 액자 밖으로 이어졌다. 벽을 타고, 바닥을 타고, 아래로.' },
      { text: '아버지에게 묻는다', effects: { traits: { devotion: 3, suspicion: 2 }, flags: ['ry_mirror'] }, result: '국왕은 오래 대답하지 않았다. "왕이 되면 알게 된다." 그리고 다시는 거울의 방에 들어가지 말라고 했다.' },
    ],
  },
  {
    id: 'ry_sister',
    era: R,
    stage: 'childhood',
    when: { ageMin: 6 },
    weight: 30,
    text:
      '누나 {rival:은} 왕궁에서 유일하게 {name:에게} 목검을 쥐여 준 사람이었다. "셋째는 아무도 안 가르쳐 줘. 그러니까 내가 가르쳐 줄게." 누나는 봐주지 않았다. {name:의} 손등은 늘 멍투성이였다.',
    choices: [
      { text: '이길 때까지 매일 덤빈다', effects: { traits: { ambition: 4, devotion: 2 }, flags: ['ry_sister_close'] }, result: '석 달째 되던 날 처음으로 누나의 목검을 쳐 냈다. 누나는 화내지 않고 웃었다. "이제 둘 중 하나는 왕이 되겠네."' },
      { text: '누나가 없는 시간에 몰래 혼자 익힌다', effects: { traits: { suspicion: 4, cold: 2 } }, result: '누나는 {name:의} 칼끝이 날카로워지는 걸 알아챘다. 무엇도 묻지 않았다. 다만 그날부터 목검 대신 진검을 들고 왔다.' },
    ],
  },
  {
    id: 'ry_father',
    era: R,
    stage: 'childhood',
    when: { ageMin: 10 },
    weight: 25,
    text:
      '국왕이 처음으로 {name:을} 집무실로 불렀다. 책상 위에는 장부 한 권이 놓여 있었다. 국왕은 장부를 펼치지 않고, 손바닥으로 덮었다.\n\n' +
      '"왕은 숫자를 센다. 백성의 수, 곡식의 수, 날짜의 수. 그리고 어떤 숫자는 아무에게도 말하지 않는다. 너는 셋째다. 이 장부를 볼 일은 없을 거다."',
    choices: [
      { text: '"그럼 왜 보여 주셨습니까?"', effects: { traits: { suspicion: 4, ambition: 2 } }, result: '국왕의 손이 장부 위에서 잠깐 떨렸다. "보여 준 게 아니다. 덮어 둔 거다." 그날 국왕은 처음으로 {name:의} 이름을 불렀다.' },
      { text: '고개를 숙이고 물러난다', effects: { traits: { devotion: 4 } }, result: '문이 닫히기 직전, {name:은} 들었다. 국왕이 아무도 없는 방에서 누군가에게 말하는 소리를. "올해도 곧 드리겠습니다."' },
    ],
  },
  {
    id: 'ry_ash_child',
    era: R,
    stage: 'childhood',
    when: { flags: ['ry_passage'], ageMin: 8 },
    weight: 20,
    text: '재의 골목 아이 하나가 사라졌다고 했다. 어른들은 찾지 않았다. "은총을 입은 거야." 늙은 여자가 말하며 우물 쪽으로 성호를 그었다. 아이들은 그 말이 무슨 뜻인지 몰랐다. {name:도} 몰랐다. 아직은.',
    choices: [
      { text: '"은총이 뭔데요?"', effects: { traits: { suspicion: 4 } }, result: '"왕이 고른 사람이 우물에 내려가는 거란다. 그럼 그해는 아무 집도 그림자를 잃지 않지." 늙은 여자는 그게 좋은 일이라는 듯 웃었다.' },
      { text: '사라진 아이의 집 앞에 빵을 두고 온다', effects: { traits: { compassion: 5 } }, result: '이튿날 빵은 그대로 있었다. 그 집에는 이제 아무도 살지 않았다.' },
    ],
  },

  // ── 소년기: 셋이 둘이 되고, 친구가 사라진다 ────────────────────
  {
    id: 'ry_hunt',
    era: R,
    stage: 'youth',
    forced: true,
    when: { ageMin: 13 },
    spectacle: { art: 'ruin', tone: 'dread', title: '왕실 사냥', sub: '셋이 둘이 되었다' },
    text:
      '가을 사냥에서 큰 왕자가 말에서 떨어졌다. 벼랑이었다. 시신을 수습한 근위병들은 안장끈이 깨끗하게 잘려 있었다는 말을 하지 않았다. 말하지 않는 것도 근위병의 일이다.\n\n' +
      '장례식에서 유모가 {name:의} 귀에 속삭였다. "왕좌까지 하나 남았어요." 누나 {rival:은} 맨 앞줄에서 울지 않았다.',
    choices: [
      { text: '형의 관 앞에서 운다', effects: { traits: { compassion: 4, devotion: 3 } }, result: '울면서도 {name:은} 손가락 하나를 접고 있었다. 그 손을 누가 볼까 봐 소매 속에 감췄다.' },
      { text: '안장끈을 직접 확인하러 간다', effects: { traits: { suspicion: 6 }, flags: ['ry_suspect'] }, result: '마구간의 안장은 이미 불태워진 뒤였다. 불을 지른 마부는 이튿날 우물 근처에서 그림자 없이 발견되었다.' },
      { text: '누나의 얼굴을 지켜본다', effects: { traits: { cold: 4, suspicion: 3 }, flags: ['ry_suspect'] }, result: '누나는 끝까지 울지 않았다. 그러다 아무도 없는 회랑 끝에서, 혼자 벽에 이마를 대고 서 있었다. 누나도 손가락을 세고 있었을까.' },
    ],
  },
  {
    id: 'ry_grace',
    era: R,
    stage: 'youth',
    forced: true,
    when: { ageMin: 15 },
    spectacle: { art: 'eye', tone: 'dread', title: '우물의 은총', sub: '올해 은총을 입은 이름' },
    text:
      '해마다 동지가 되면 왕궁 앞 광장에 이름 하나가 내걸린다. 「우물의 은총」을 입은 자의 이름이다. 그 사람은 그날 밤 흰옷을 입고 이름 없는 우물로 내려간다. 그해 하이델의 어떤 집도 그림자를 잃지 않는다.\n\n' +
      '올해 광장에 걸린 이름은 {friend}였다.',
    choices: [
      { text: '흰옷을 입은 {friend:을} 붙잡고 지하 계단으로 달아난다', when: { flags: ['ry_passage'] }, effects: { traits: { compassion: 6, impulse: 4 }, flags: ['ry_friend_taken', 'ry_ran'] }, result: '빵집 뒤뜰까지 왔을 때 {friend:이} 걸음을 멈췄다. "내가 안 가면 다른 사람이 가요. 우리 엄마일 수도 있고." {friend:은} 손을 놓았다. 그날 밤 우물에서 노랫소리 같은 것이 한 번 들렸다.' },
      {
        text: '아버지에게 무릎 꿇고 빈다',
        effects: { traits: { devotion: 4, compassion: 3 }, flags: ['ry_friend_taken'] },
        result: '국왕은 {name:을} 일으켜 세우지 않았다. "이름은 내가 고르지 않는다. 그것이 고른다." 그 말이 무슨 뜻인지 그때는 몰랐다.',
        risk: { chance: 0.4, effects: { traits: { suspicion: 4 }, flags: ['ry_friend_taken', 'ry_father_wept'] }, result: '국왕이 돌아섰다. 어깨가 떨리고 있었다. 왕이 우는 것을 본 사람은 하이델에 {name} 하나뿐이었다.' },
      },
      { text: '창가에서 흰옷의 행렬을 끝까지 지켜본다', effects: { traits: { cold: 5, suspicion: 3 }, flags: ['ry_friend_taken'] }, result: '{friend:은} 한 번도 돌아보지 않았다. 행렬이 우물에 닿았을 때, {name:의} 두 번째 그림자가 아래로 조금 더 기울었다. 배부른 짐승처럼.' },
    ],
  },
  {
    id: 'ry_ledger',
    era: R,
    stage: 'youth',
    forced: true,
    when: { ageMin: 16 },
    text:
      '국왕이 사냥을 나간 밤, {name:은} 집무실 서랍을 열었다. 아버지가 손바닥으로 덮던 그 장부였다. 첫 장은 하이델력 원년이었다.\n\n' +
      '해마다 이름이 하나씩 적혀 있었다. 천 년 동안, 한 해도 빠짐없이. 이름 옆에는 같은 글씨로 같은 말이 적혀 있었다. "바침." 맨 마지막 줄에 {friend:의} 이름이 있었다. 그리고 그 아래에 빈칸이 하나 더, 이미 그어져 있었다.',
    choices: [
      { text: '빈칸을 오래 들여다본다', effects: { traits: { suspicion: 5, cold: 2 }, flags: ['ry_ledger'] }, result: '빈칸 맨 아래에 아주 작게, 아버지의 글씨가 아닌 글씨로 적혀 있었다. "다음 왕이 채울 것."' },
      { text: '{friend:의} 이름을 손끝으로 쓸어 본다', effects: { traits: { compassion: 5 }, flags: ['ry_ledger'] }, result: '종이가 따뜻했다. 마치 아직 누가 그 아래에 살아 있는 것처럼.' },
      { text: '장부를 통째로 훔쳐 나온다', effects: { traits: { impulse: 5, ambition: 3 }, flags: ['ry_ledger'] }, result: '이튿날 집무실의 장부는 제자리에 있었다. {name:의} 침대 밑에도 있었다. 장부가 둘이 되었다. 아니, 처음부터 그랬는지도 모른다.' },
    ],
  },
  {
    id: 'ry_liberation',
    era: R,
    stage: 'youth',
    forced: true,
    when: { ageMin: 17 },
    text:
      '재의 골목 지하실, 촛불 아래에서 해방회의 늙은 사제가 {name:을} 알아보았다. 사제는 놀라지 않았다. "언젠가 왕가의 아이가 올 줄 알았습니다."\n\n' +
      '사제는 리세트의 이야기를 들려주었다. 혈서 세 줄로 계약체를 놓아준 우물의 여자. "계약은 끊을 수 있습니다, 왕자님. 사람의 계약은 사람이 끊고. 왕의 계약은…" 사제는 말을 멈추고 {name:의} 발밑을 보았다. "왕이 끊어야지요."',
    choices: [
      { text: '"왕의 계약이 무엇인지 아십니까?"', effects: { traits: { suspicion: 5 }, flags: ['ry_liberation'] }, result: '"모릅니다. 다만 천 년 전 첫 계약자가 서명한 곳이 우물 바닥이라는 건 압니다. 끊으려면, 서명한 곳으로 가야겠지요." 사제가 끊는 실 한 가닥을 내밀었다.' },
      { text: '실을 받아 손목에 감는다', effects: { traits: { compassion: 3, impulse: 3 }, flags: ['ry_liberation', 'ry_thread'] }, result: '실이 손목에 닿자 두 번째 그림자가 움찔했다. 처음으로, {name:은} 그것이 겁을 낼 수도 있다는 걸 알았다.' },
      { text: '"반역이군." 일어선다', effects: { traits: { cold: 5, ambition: 2 }, flags: ['ry_liberation'] }, result: '사제는 붙잡지 않았다. "왕자님이 왕이 되시는 날, 이 말을 기억하실 겁니다." {name:은} 그 말을 잊지 못했다.' },
    ],
  },
  {
    id: 'ry_velua',
    era: R,
    stage: 'youth',
    forced: true,
    when: { ageMin: 18 },
    text:
      '벨루아 왕가의 방계, 왕좌에서 가장 가까운 곁가지의 당주가 {name:을} 정원으로 불러냈다. 그의 목소리는 세이렌의 피를 받아 낮고 달았다.\n\n' +
      '"솔직히 말씀드리지요. 공주님보다 왕자님이 낫습니다. 공주님은 너무 많은 걸 보고 계시거든요. 벨루아는 왕자님 편에 서겠습니다. 대가는… 나중에 말씀드리지요."',
    choices: [
      { text: '그의 손을 잡는다', effects: { traits: { ambition: 6, cold: 2 }, flags: ['ry_velua_pact'] }, result: '당주의 손은 차가웠다. "현명하십니다." 그날 밤, 누나의 방 앞을 지키던 근위병이 벨루아의 사람으로 바뀌었다.' },
      { text: '"누나에게 그대로 전하겠소."', effects: { traits: { devotion: 5 }, flags: ['ry_sister_close'] }, result: '당주는 웃었다. "그러십시오. 공주님도 같은 말을 들으셨으니까요. 왕자님에 대해서." {name:은} 그 말을 누나에게 전하지 못했다.' },
      { text: '대답하지 않고 정원을 떠난다', effects: { traits: { suspicion: 5 } }, result: '등 뒤에서 노랫소리가 따라왔다. 가사는 없고, 기다림만 있었다.' },
    ],
  },
  {
    id: 'ry_love',
    era: R,
    stage: 'youth',
    when: { ageMin: 14 },
    weight: 25,
    text: '왕궁 악단의 막내 {love:은} 연주가 끝나면 늘 창밖을 보았다. 재의 골목 쪽이었다. "저기서 왔어요. 다들 제가 은총을 피한 거래요. 노래를 잘해서." {love:이} 웃었다. 웃는 얼굴이 조금 슬펐다.',
    choices: [
      { text: '밤마다 악단 연습실에 찾아간다', effects: { traits: { impulse: 4, compassion: 3 }, flags: ['ry_love'] }, result: '{love:은} 노래를 불렀고, {name:은} 들었다. 왕궁에서 유일하게 숫자를 세지 않아도 되는 시간이었다.' },
      { text: '거리를 둔다. 왕자의 곁은 위험하다', effects: { traits: { cold: 3, suspicion: 3 } }, result: '{love:은} 이유를 묻지 않았다. 다만 연주가 끝나면 이제 창밖 대신 {name} 쪽을 보았다.' },
    ],
  },
  {
    id: 'ry_well_night',
    era: R,
    stage: 'youth',
    when: { flags: ['ry_friend_taken'], ageMin: 16 },
    weight: 25,
    text: '{name:은} 지하 계단으로 나가 이름 없는 우물 가장자리에 섰다. 바닥은 보이지 않았다. 다만 저 아래 어딘가에서, 아주 오래된 무언가가 {name:을} 올려다보는 것이 느껴졌다. 두 번째 그림자가 발밑에서 꼬리를 흔들었다.',
    choices: [
      { text: '{friend:의} 이름을 부른다', effects: { traits: { compassion: 4 } }, result: '대답은 없었다. 대신 바닥에서 아주 낮은 목소리가 올라왔다. 친구의 목소리가 아니었다. "곧 보자."' },
      { text: '돌을 하나 떨어뜨린다', effects: { traits: { suspicion: 4 } }, result: '돌이 바닥에 닿는 소리는 끝내 들리지 않았다. 대신 무언가 삼키는 소리가 들렸다.' },
    ],
  },
  {
    id: 'ry_tutor',
    era: R,
    stage: 'youth',
    weight: 15,
    text: '왕실 교사는 {name:에게} 하이델의 역사를 가르쳤다. 천 년 동안 큰 역병도, 기근도, 멸망도 없었다. "왕가의 덕입니다." 교사가 말했다. 교과서 어디에도 우물은 나오지 않았다.',
    choices: [
      { text: '"그 덕의 값은 누가 치렀습니까?"', effects: { traits: { suspicion: 4, compassion: 2 } }, result: '교사는 대답 대신 다음 장을 넘겼다. 그 손이 하얗게 질려 있었다.' },
      { text: '역사를 외운다. 왕은 역사를 알아야 한다', effects: { traits: { ambition: 3, devotion: 3 } }, result: '{name:은} 천 년의 연표를 다 외웠다. 해마다 동지에 비어 있는 날짜가 하나씩 있다는 것도.' },
    ],
  },
  {
    id: 'ry_shadow_lean',
    era: R,
    stage: 'youth',
    when: { flags: ['ry_mirror'], ageMin: 15 },
    weight: 15,
    text: '거울 앞에서 {name:은} 자기 그림자를 보았다. 하나는 {contractor}의 것이었다. 그런데 그 밑에 그림자가 하나 더 겹쳐 있었다. 거울의 방 초상화 속 왕들의 것과 같은 모양으로, 우물 쪽으로 기운 그림자. {name}의 그림자는 둘이 아니라 셋이었다.',
    choices: [
      { text: '{contractor:에게} 묻는다', effects: { traits: { suspicion: 4 }, affinity: 4 }, result: '{contractor:이} 오래 침묵하다 말했다. "나는 네 것이다. 그것은 이 핏줄의 것이다. 나보다 먼저 와 있었다."' },
      { text: '등불을 끄고 잠든다', effects: { traits: { cold: 3 } }, result: '어둠 속에서도 무언가 아래로 기울어 있는 느낌은 사라지지 않았다.' },
    ],
  },

  // ── 청년기: 왕위 다툼, 강제된 대관식, 첫 은총 ───────────────────
  {
    id: 'ry_collapse',
    era: R,
    stage: 'youngAdult',
    forced: true,
    when: { ageMin: 20 },
    spectacle: { art: 'crown', tone: 'dread', title: '국왕 쓰러지다', sub: '왕좌까지 남은 사람은 둘' },
    text:
      '동지를 사흘 앞두고 국왕이 쓰러졌다. 침상에서 국왕은 {name:의} 손목을 붙잡았다. 손톱이 살을 파고들었다. "올해 이름을… 아직 못 드렸다…" 그 말을 끝으로 국왕은 다시는 눈을 뜨지 않았다.\n\n' +
      '회랑은 하룻밤 만에 둘로 갈라졌다. 공주 {rival}의 편과, 셋째 왕자의 편으로.',
    choices: [
      { text: '누나를 찾아가 손을 내민다. "같이 하자."', effects: { traits: { devotion: 5, compassion: 3 }, flags: ['ry_sister_ally'] }, result: '누나는 오래 {name:을} 보았다. 그리고 목검을 처음 쥐여 주던 날처럼 웃었다. "네가 왕 해. 나는 네 칼이 될게." 누나는 아직 장부를 몰랐다.' },
      {
        text: '누나의 잔에 독을 탄다',
        hint: '돌이킬 수 없다',
        effects: { traits: { cold: 8, ambition: 6 }, toll: 6, flags: ['ry_sister_dead'], lose: '누나 {rival}' },
        result: '누나는 잔을 비우기 전에 {name:을} 보았다. 알고 있다는 얼굴이었다. 그래도 마셨다. "넌 이 숫자를 끝까지 셀 수 있을 거야." 손가락이 하나 남았다. 이제 하나도 남지 않았다.',
      },
      { text: '벨루아의 병력을 회랑에 들인다', when: { flags: ['ry_velua_pact'] }, effects: { traits: { ambition: 6, cold: 4 }, flags: ['ry_sister_enemy'] }, result: '새벽에 회랑의 문이 열렸다. 누나는 피 한 방울 흘리지 않고 거처에 갇혔다. 창문 너머로 누나가 {name:을} 내려다보았다. 그 눈은 울지 않았다.' },
      { text: '"왕좌는 누나의 것이다." 물러선다', effects: { traits: { compassion: 4, suspicion: 2 }, flags: ['ry_renounced'] }, result: '{name:은} 처음으로 자유를 느꼈다. 그 자유는 대관식 날 아침까지 딱 일곱 날 갔다.' },
    ],
  },
  {
    id: 'ry_sister_crown',
    era: R,
    stage: 'youngAdult',
    forced: true,
    when: { flags: ['ry_renounced'], ageMin: 21 },
    text:
      '누나의 대관식. 대주교가 왕관을 누나의 머리 위에 내렸다. 그 순간 대성당의 모든 등불이 꺼졌다. 다시 켜졌을 때 왕관은 바닥에 떨어져 있었고, 누나의 그림자는 여전히 둘이었다. 갈라지지 않았다.\n\n' +
      '어둠 속에서 목소리가 들렸다. 대성당의 누구에게도 들리지 않고, {name:에게만}. "그 아이가 아니다. 셋째를 데려와라."',
    choices: [
      { text: '떨어진 왕관을 줍는다', effects: { traits: { ambition: 4, cold: 3 }, flags: ['ry_sister_enemy'] }, result: '누나는 {name:의} 손에 들린 왕관을 보았다. 그 얼굴에서 무언가가 영영 꺼졌다. "처음부터 네 거였구나."' },
      { text: '누나를 일으켜 세운다', effects: { traits: { compassion: 5, devotion: 3 }, flags: ['ry_sister_ally'] }, result: '누나의 손은 떨리고 있었다. "방금 그거… 너도 들었지?" {name:은} 고개를 끄덕였다. 둘 다, 이제 혼자 숫자를 세지 않아도 되었다.' },
    ],
  },
  {
    id: 'ry_coronation',
    era: R,
    stage: 'youngAdult',
    forced: true,
    when: { ageMin: 22 },
    spectacle: { art: 'coronation', tone: 'glory', title: '대관식', sub: '그림자가 둘로 찢어졌다' },
    text:
      '대성당의 종이 천 번 울렸다. 대주교가 왕관을 {name:의} 머리에 내리는 순간, 발밑의 그림자가 소리를 내며 찢어졌다. {contractor}의 그림자는 그대로 있었다. 찢어진 것은 그 아래, 기울어 있던 것이었다. 그것이 일어섰다. 대성당의 누구도 보지 못했다. 왕만 볼 수 있다.\n\n' +
      `땅 밑 아주 깊은 곳에서 목소리가 올라왔다. 천 년을 기다린 목소리였다. ${VOICE} 그리고 한숨처럼. "배가 고프구나."`,
    // 계약체가 떠난 생에도 왕관은 씌워진다: 핏줄의 그림자는 떠나지 않는다
    abandonedText:
      '대성당의 종이 천 번 울렸다. 계약체가 떠난 뒤로 {name}의 발밑에는 그림자가 하나뿐이었다. 사람들은 그게 흉조라고 수군거렸다. 대주교가 왕관을 내리는 순간, 그 하나뿐인 그림자가 소리를 내며 찢어졌다. 그것이 일어섰다. 처음부터 거기 있었던 것처럼.\n\n' +
      `땅 밑 아주 깊은 곳에서 목소리가 올라왔다. ${VOICE} 그리고 한숨처럼. "배가 고프구나. 다른 놈은 떠났더구나. 잘됐다. 이제 너는 내 것뿐이다."`,
    choices: [
      { text: '"나는 하이델이 아니다. 아델리크다."', effects: { traits: { ambition: 3, suspicion: 3 }, dominance: 8, flags: ['ry_crowned'] }, result: '목소리가 웃었다. "모두 그렇게 말했다. 천 년 동안, 한 명도 빠짐없이." 대성당의 사람들은 새 왕이 무릎 꿇지 않는 것에 환호했다.' },
      { text: '고개를 숙인다. 아버지가 그랬듯이', effects: { traits: { devotion: 5, cold: 2 }, affinity: 3, dominance: -6, flags: ['ry_crowned'] }, result: '"착하구나." 그것이 말했다. 고개를 숙인 새 왕을 보며 사람들은 겸손한 왕이라고 했다. 아무도 그가 누구에게 고개를 숙였는지 몰랐다.' },
      { text: '"무엇을 먹고 싶지?"', effects: { traits: { suspicion: 5, cold: 3 }, flags: ['ry_crowned'] }, result: '"이름." 그것이 대답했다. "해마다 하나. 너희가 은총이라 부르는 것. 장부는 봤겠지, 아델리크? 빈칸이 하나 남아 있다."' },
    ],
  },
  // 대관식의 목소리는 지난 생이 천 년 전에 무엇을 했는지 기억한다 (world_* 플래그)
  {
    id: 'ry_echo_first',
    era: R,
    stage: ['youngAdult', 'midlife'],
    forced: true,
    when: { flags: ['ry_crowned', 'world_first_pact'], notFlags: ['ry_echoed'] },
    effects: { flags: ['ry_echoed'], traits: { suspicion: 3 } },
    text: '그날 밤 침상에서, 목소리가 다시 올라왔다. "너는 냄새가 다르다. 첫 서명의 피. 칼데온이 무너지던 날 양피지에 손바닥을 댄 그 아이의 피." 목소리가 만족스럽게 웃었다. "내 핏줄. 천 년 만에 제대로 된 것이 왔구나."',
  },
  {
    id: 'ry_echo_well',
    era: R,
    stage: ['youngAdult', 'midlife'],
    forced: true,
    when: { flags: ['ry_crowned', 'world_well_eye'], notFlags: ['ry_echoed'] },
    effects: { flags: ['ry_echoed'], traits: { compassion: 3 } },
    text: '그날 밤 침상에서, 목소리가 다시 올라왔다. 이번에는 둘이었다. 하나는 배고픈 목소리, 하나는 지친 사람의 목소리. "우리는 아직 여기 있다." 사람의 목소리가 말했다. "천 년 전에 같이 내려온 뒤로. 아델리크, 위는 아직 따뜻하니?"',
  },
  {
    id: 'ry_echo_kaldeon',
    era: R,
    stage: ['youngAdult', 'midlife'],
    forced: true,
    when: { flags: ['ry_crowned', 'world_kaldeon'], notFlags: ['ry_echoed'] },
    effects: { flags: ['ry_echoed'], traits: { cold: 3 } },
    text: '그날 밤 침상에서, 목소리가 다시 올라왔다. 이번에는 웃지 않았다. "또 나를 가두러 왔구나. 칼데온을 다 먹던 날에도 너희는 그랬지. 남은 사람들이 양피지로 나를 묶고, 내 위에 도시를 세우고, 그 도시에 저주받은 이름을 붙였다." 그것이 이를 갈았다. "이번에는 몇 해나 버틸 것 같으냐."',
  },
  {
    id: 'ry_tithe1',
    era: R,
    stage: 'youngAdult',
    forced: true,
    when: { flags: ['ry_crowned'], ageMin: 24 },
    spectacle: { art: 'eye', tone: 'dread', title: '첫 번째 은총', sub: '왕이 이름을 골라야 하는 밤' },
    text:
      '즉위 후 첫 동지. 장부의 빈칸이 {name:을} 기다리고 있었다. 이름을 쓰지 않으면 그것이 직접 고른다. 아버지가 마지막에 하려던 말이 이것이었다.\n\n' +
      '"서두를 것 없다, 아델리크." 땅 밑의 목소리가 말했다. "하나면 된다. 해마다 하나. 그 대신 이 도시는 천 년을 더 살 것이다."',
    choices: [
      { text: '사형수 중에서 고른다', effects: { traits: { cold: 5, ambition: 2 } }, result: '살인자였다. 흰옷을 입히자 그는 울면서 웃었다. "교수대보다는 낫겠지요." 그해 겨울, 하이델의 어떤 집도 그림자를 잃지 않았다.' },
      { text: '스스로 가겠다는 사람을 찾는다', effects: { traits: { devotion: 4, compassion: 2 } }, result: '병든 노인이 손을 들었다. "제 손자가 우물가에 삽니다. 저 하나로 그 애가 한 해를 산다면." {name:은} 노인의 이름을 장부에 적었다. 손이 떨려 글씨가 번졌다.' },
      { text: '재의 골목에서 아무나 고르게 한다', effects: { traits: { cold: 7, ambition: 4 }, toll: 4 }, result: '근위대는 이름 하나를 가져왔다. {name:은} 그 이름을 몰랐다. 모르는 이름이라 쓰기 쉬웠다. 그게 제일 무서웠다.' },
      { text: '자기 이름을 반쯤 적는다. 기억과 수명을 대신 바친다', effects: { traits: { compassion: 6, devotion: 3 }, toll: 14, lose: '어린 날의 기억 한 해치' }, result: '"흥미롭군." 그것이 {name:의} 일곱 살 여름을 통째로 삼켰다. 누나와 처음 목검을 맞댄 날이었다. 이제 {name:은} 그날을 떠올릴 수 없다. 그래도 그해, 장부에 남의 이름은 적히지 않았다.' },
      { text: '빈칸을 비워 둔다', hint: '그것이 고른다', effects: { traits: { suspicion: 4, impulse: 4 }, dominance: 6, flags: ['ry_refused'] }, result: '동지의 밤이 지나도록 {name:은} 펜을 들지 않았다. 땅 밑이 조용했다. 너무 조용했다.' },
    ],
  },
  {
    id: 'ry_tithe_taken',
    era: R,
    stage: ['youngAdult', 'midlife'],
    forced: true,
    when: { flags: ['ry_refused'], notFlags: ['ry_refused_paid'] },
    spectacle: { art: 'end_devoured', tone: 'doom', title: '그것이 골랐다', sub: '왕이 고르지 않은 해' },
    text: '이튿날 아침, 재의 골목 한 줄이 비어 있었다. 집이 열두 채, 사람이 마흔한 명. 그림자째 사라졌다. 장부의 빈칸에는 {name:이} 쓰지 않은 글씨로 마흔한 개의 이름이 빼곡히 적혀 있었다.\n\n"하나면 된다고 했다." 땅 밑의 목소리가 배부르게 말했다. "네가 고르면 말이다."',
    choices: [
      { text: '다시는 비워 두지 않겠다고 맹세한다', effects: { traits: { devotion: 4, cold: 3 }, toll: 6, dominance: -10, flags: ['ry_refused_paid'] }, result: '"그래, 그래야지." 그것이 만족스럽게 가라앉았다. {name:은} 그날 마흔한 개의 이름을 하나씩 소리 내어 읽었다.' },
      {
        text: '피로 명령한다. "돌려놔라."',
        effects: { traits: { ambition: 4 }, flags: ['ry_refused_paid'] },
        result: '손바닥의 줄 하나가 불탔다. 비었던 골목에 사람들이 돌아왔다. 다만 아무도 지난밤을 기억하지 못했고, 그림자가 하나씩 모자랐다.',
        lastWord: { twisted: { toll: 12, flags: ['ry_refused_paid'] }, twistedResult: '골목에 사람들이 돌아왔다. 흰옷을 입은 채로. 그들은 말없이 우물 쪽으로 걸어가 다시 내려갔다. 이번에는 {name:의} 눈앞에서.' },
      },
    ],
  },
  {
    id: 'ry_sister_ally_fate',
    era: R,
    stage: 'youngAdult',
    forced: true,
    when: { flags: ['ry_crowned', 'ry_sister_ally'], ageMin: 26 },
    text: '재상이 된 누나 {rival:이} 어느 밤 장부를 들고 왔다. 누나는 결국 찾아낸 것이다. "왜 말 안 했어." 목소리가 떨렸다. "혼자 이걸 세고 있었던 거야? 해마다?"',
    choices: [
      { text: '모든 것을 말한다. 대관식의 목소리까지', effects: { traits: { devotion: 5, compassion: 3 } }, result: '누나는 끝까지 들었다. 그리고 장부의 다음 빈칸 옆에 자기 이름을 연필로 적었다. "다음에 정 고를 사람이 없으면, 나야. 알았지?" {name:은} 그 연필 글씨를 지우지 못했다.' },
      { text: '"누나는 몰라도 돼." 장부를 빼앗는다', effects: { traits: { cold: 5, suspicion: 3 }, unflags: ['ry_sister_ally'], flags: ['ry_sister_enemy'] }, result: '누나는 장부를 놓았다. 그리고 그날부터 {name:을} 다르게 보았다. 왕을 보는 눈이었다. 동생을 보는 눈이 아니라.' },
    ],
  },
  {
    id: 'ry_sister_enemy_fate',
    era: R,
    stage: 'youngAdult',
    forced: true,
    when: { flags: ['ry_crowned', 'ry_sister_enemy'], ageMin: 27 },
    text: '갇혀 있던 누나 {rival:의} 거처에 벨루아 당주가 드나든다는 보고가 올라왔다. 근위대장이 물었다. "공주님을 더 깊은 곳으로 옮길까요? 아니면… 우물이 더 깊습니다만."',
    choices: [
      { text: '"그대로 둬라. 누나는 누나다."', effects: { traits: { compassion: 4, devotion: 2 } }, result: '근위대장은 고개를 숙이고 물러났다. 그날 밤 누나의 창에 촛불이 오래 켜져 있었다.' },
      { text: '벨루아 당주를 체포한다', effects: { traits: { cold: 4, ambition: 3 }, unflags: ['ry_velua_pact'] }, result: '당주는 끌려가며 노래했다. "왕이시여, 공주님은 이미 은총의 이름을 알고 계십니다." 누나는 장부를 알고 있었다.' },
      {
        text: '올해의 은총에 누나의 이름을 적는다',
        hint: '돌이킬 수 없다',
        effects: { traits: { cold: 9 }, toll: 8, unflags: ['ry_sister_enemy'], flags: ['ry_sister_dead'], lose: '누나 {rival}' },
        result: '누나는 흰옷을 입고 끌려가지 않았다. 스스로 걸었다. 우물 가장자리에서 한 번 돌아보았다. "이 숫자, 끝까지 세." 그해 장부에는 {name:의} 글씨로 누나의 이름이 적혔다.',
      },
    ],
  },
  {
    id: 'ry_uprising',
    era: R,
    stage: 'youngAdult',
    forced: true,
    when: { flags: ['ry_crowned'], ageMin: 28 },
    spectacle: { art: 'ruin', tone: 'dread', title: '재의 골목 봉기', sub: '"은총을 멈춰라"' },
    text: '해방회가 들고일어났다. 재의 골목 사람들이 횃불을 들고 회랑 계단을 올라왔다. 맨 앞의 늙은 사제가 외쳤다. "천 년 동안 우물로 내려간 이름들을 돌려 달라! 왕은 무엇에게 사람을 바치는가!"',
    choices: [
      { text: '근위대에 진압을 명한다', effects: { traits: { cold: 6, ambition: 3 }, toll: 4 }, result: '횃불은 새벽이 오기 전에 다 꺼졌다. 붙잡힌 자들은 사형수가 되었다. 다음 동지에 고를 이름이 많아졌다. {name:은} 그 생각을 한 자기 자신이 역겨웠다.' },
      { text: '발코니로 나가 은총의 진실을 말한다', effects: { traits: { compassion: 6, impulse: 4 }, dominance: 5 }, result: '광장이 조용해졌다. 왕이 직접 말했다. 우물 바닥에 무엇이 있는지, 왜 해마다 하나인지. 누군가 울었고 누군가 돌을 던졌다. 늙은 사제만 {name:을} 오래 올려다보았다. "그럼 끊으십시오."' },
      { text: '사제를 몰래 왕궁으로 부른다', when: { flags: ['ry_liberation'] }, effects: { traits: { suspicion: 4, devotion: 3 }, flags: ['ry_stair'] }, result: '사제는 지하 계단으로 들어왔다. 그는 왕궁 지도의 한 곳을 짚었다. 거울의 방 바닥. "첫 계약자의 계단은 거기서 시작합니다. 우물 바닥까지 이어지지요."' },
    ],
  },
  {
    id: 'ry_tithe2',
    era: R,
    stage: 'youngAdult',
    forced: true,
    when: { flags: ['ry_crowned'], ageMin: 30 },
    text: '다섯 번째, 혹은 여섯 번째 동지. {name:은} 이제 세지 않았다. 셀 수 없게 되었다. 땅 밑의 목소리가 말했다. "올해는 조금 더 다오. 네가 오고 나서 내가 더 깨어 있다. 깨어 있으면 배가 고프다."',
    choices: [
      { text: '이름 둘을 적는다', effects: { traits: { cold: 6 }, toll: 4 }, result: '장부에 처음으로 한 해에 두 줄이 적혔다. 천 년 동안 없던 일이었다. 다음 장의 빈칸은 셋이었다.' },
      { text: '내 남은 해를 덜어 준다', effects: { traits: { compassion: 5, devotion: 4 }, toll: 16, lose: '거울 속 자기 얼굴의 기억' }, result: '"너는 맛이 좋다, 아델리크." 그날 이후 {name:은} 거울을 볼 때마다 낯선 사람을 보았다. 그해 장부에는 아무 이름도 적히지 않았다.' },
      {
        text: '"하나다. 약속은 하나였다."',
        effects: { traits: { suspicion: 4, ambition: 3 }, dominance: 10 },
        result: '땅 밑이 오래 침묵했다. 그러다 웃었다. "그래. 너는 고삐를 쥘 줄 아는구나. 네 아비는 몰랐다."',
        risk: { by: 'dominance', chance: 0.4, effects: { toll: 10, dominance: -8 }, result: '땅 밑이 웃었다. 그리고 그날 밤 왕궁의 하녀 하나가 그림자째 사라졌다. "하나다." 그것이 말했다. "약속대로."' },
      },
    ],
  },
  {
    id: 'ry_love_court',
    era: R,
    stage: 'youngAdult',
    when: { flags: ['ry_crowned', 'ry_love'], ageMin: 25 },
    weight: 30,
    text: '{love:은} 여전히 왕궁 악단에 있었다. 왕이 된 뒤로 {name:은} 연습실에 갈 수 없었다. 대신 {love:이} 왕의 침실 창 아래에서 노래했다. 그 노래가 들릴 때마다 땅 밑의 것이 귀를 기울였다.',
    choices: [
      { text: '{love:을} 왕궁 밖으로 멀리 보낸다', effects: { traits: { compassion: 5, cold: 2 }, unflags: ['ry_love'] }, result: '"왜요?" {love:이} 물었다. {name:은} 대답하지 못했다. 그것이 네 노래를 좋아한다고, 좋아하는 것은 먹는다고.' },
      { text: '왕비로 맞는다', effects: { traits: { impulse: 5, devotion: 3 } }, result: '대성당의 종이 다시 울렸다. 그날 밤 {love:의} 그림자도, 아주 조금, 우물 쪽으로 기울었다.' },
    ],
  },
  {
    id: 'ry_portrait',
    era: R,
    stage: 'youngAdult',
    when: { flags: ['ry_crowned'], ageMin: 26 },
    weight: 20,
    text: '궁정 화가가 왕의 초상을 그렸다. 완성된 그림 속 왕의 발밑에는 그림자가 둘이었다. 하나는 왕 자신의 것. 다른 하나는 {contractor}의 것이 아니라, 우물 쪽으로 기운 그 그림자였다. 화가는 그린 기억이 없다고 맹세했다.',
    choices: [
      { text: '거울의 방에 건다', effects: { traits: { devotion: 3, cold: 3 } }, result: '천 년의 왕들 옆에 {name:의} 초상이 걸렸다. 모든 그림자가 같은 쪽으로 기울어 있었다. 마치 줄을 선 것처럼.' },
      { text: '불태운다', effects: { traits: { impulse: 4, suspicion: 3 }, dominance: 4 }, result: '그림은 타지 않았다. 재가 되어야 할 캔버스에서 기운 그림자만 남아, 벽을 타고 아래로 흘러내렸다.' },
    ],
  },
  {
    id: 'ry_war',
    era: R,
    stage: 'youngAdult',
    when: { flags: ['ry_crowned'], ageMin: 29 },
    weight: 25,
    text: '아르벤의 군대가 국경을 넘었다는 전령이 왔다. 땅 밑의 목소리가 반가운 듯 말했다. "저들을 다오. 그러면 올해 은총은 면해 주마. 내년도. 그 다음 해도."',
    choices: [
      { text: '아르벤의 군대를 내준다', effects: { traits: { cold: 7, ambition: 5 }, toll: 6 }, result: '국경의 횃불이 하룻밤 만에 다 꺼졌다. 하이델은 사흘 동안 축제를 열었다. 축제의 종이 울릴 때마다 땅 밑에서 트림 소리가 들렸다. 그리고 그것은 조금 더 깨어났다.' },
      { text: '군대로 싸운다. 우물에는 아무도 주지 않는다', effects: { traits: { devotion: 4, compassion: 3 }, toll: 4, dominance: 6 }, result: '전쟁은 이 년을 끌었다. 많이 죽었다. 그래도 그들은 그림자를 가진 채 죽었다. {name:은} 그 차이를 붙들고 버텼다.' },
    ],
  },
  {
    id: 'ry_heir',
    era: R,
    stage: ['youngAdult', 'midlife'],
    when: { flags: ['ry_crowned'], ageMin: 31 },
    weight: 20,
    text: '귀족 회의가 후계를 물었다. 왕에게 아이가 없으면 왕관은 벨루아로 간다. 땅 밑의 목소리는 상관없다는 듯 말했다. "핏줄이면 된다. 어느 가지든."',
    choices: [
      { text: '아이를 갖지 않겠다고 선언한다', effects: { traits: { suspicion: 4, compassion: 3 } }, result: '회랑이 술렁였다. {name:은} 혼자 생각했다. 고삐는 내 대에서 끊는다. 어떻게든.' },
      { text: '후계를 들인다', effects: { traits: { devotion: 4, ambition: 3 } }, result: '아이가 태어났다. 등불 아래 그 그림자가, 아주 조금, 아래로 기울어 있었다. {name:은} 아이를 안고 오래 울었다.' },
    ],
  },

  // ── 장년기: 찬탈, 우물 바닥으로 내려가기, 마지막 은총 ─────────────
  {
    id: 'ry_coup',
    era: R,
    stage: 'midlife',
    forced: true,
    when: { flags: ['ry_crowned'], ageMin: 36, any: [{ flags: ['ry_sister_enemy'] }, { flags: ['ry_velua_pact'] }] },
    spectacle: { art: 'end_royal_tower', tone: 'dread', title: '찬탈의 밤', sub: '왕궁의 문이 안에서 열렸다' },
    text:
      '자정, 왕궁의 문이 안에서 열렸다. 벨루아의 병사들이 회랑을 메웠다. 그 맨 앞에 누나 {rival:이} 서 있었다. 혹은 벨루아 당주가. 횃불 때문에 얼굴이 잘 보이지 않았다.\n\n' +
      '"내려오십시오, 폐하. 탑의 방을 준비해 두었습니다. 장부는 저희가 맡겠습니다." 땅 밑의 목소리가 무심하게 말했다. "누가 앉든 상관없다. 핏줄이면."',
    choices: [
      { text: '왕관을 벗어 건넨다', hint: '돌이킬 수 없다', effects: { ending: 'royal_tower' } },
      {
        text: '근위대를 불러 맞선다',
        effects: { traits: { ambition: 5, cold: 4 }, toll: 8, unflags: ['ry_sister_enemy', 'ry_velua_pact'] },
        result: '회랑에서 칼이 부딪쳤다. 새벽이 오자 반역자들은 사형수가 되었다. 다음 동지에 고를 이름이 또 많아졌다.',
        risk: { by: 'dominance', chance: 0.45, effects: { ending: 'royal_tower' }, result: '근위대는 오지 않았다. 근위대장의 그림자가 벨루아 쪽으로 기울어 있었다.' },
      },
      {
        text: '피로 명령한다. "물러가라."',
        effects: { traits: { ambition: 3 }, unflags: ['ry_sister_enemy', 'ry_velua_pact'] },
        result: '손바닥의 줄 하나가 불탔다. 병사들이 무기를 떨어뜨리고 물러났다. 누나는 마지막까지 {name:을} 보고 있었다.',
        lastWord: { twisted: { ending: 'royal_tower' }, twistedResult: '병사들이 물러났다. 왕도 함께. {name:의} 다리가 스스로 탑의 계단을 올랐다. 명령은 "물러가라"였다. 누가 물러갈지는 명령에 없었다.' },
      },
    ],
  },
  {
    id: 'ry_descend',
    era: R,
    stage: 'midlife',
    forced: true,
    when: { flags: ['ry_crowned'], ageMin: 38, any: [{ flags: ['ry_stair'] }, { flags: ['ry_liberation'] }] },
    spectacle: { art: 'end_well_eye', tone: 'mystery', title: '첫 계약자의 계단', sub: '거울의 방 바닥 아래' },
    text:
      '거울의 방 바닥, 천 년의 왕들이 기울어진 그림자로 가리키던 그곳에 계단이 있었다. {name:은} 혼자 내려갔다. 천 개의 계단, 만 개의 계단. 빛이 닿지 않는 곳에서 눈 하나가 떴다. 우물보다 큰 눈이었다.\n\n' +
      `${VOICE} 눈이 말했다. 그리고 {name:은} 알았다. 그것이 부르는 이름은 왕 하나하나가 아니었다. 천 년 전 처음으로 서명한 자. 그 핏줄 전부가 그것에게는 같은 한 사람이었다.`,
    choices: [
      { text: '"계약을 끊는 법을 말해라."', effects: { traits: { suspicion: 5, ambition: 3 }, flags: ['ry_cut_known'] }, result: '눈이 오래 깜박이지 않았다. "왕관이다. 첫 서명의 피로 만든 고삐. 그걸 들고 여기까지 와서 부수면 된다. 그 대신 나는 하루 동안 굶는다. 너희 도시의 모든 계약도. 그리고 너는…" 눈이 웃었다. "그림자를 둘 다 잃겠지."' },
      { text: '"한 해에 하나보다 덜 먹을 수는 없나?"', effects: { traits: { devotion: 3, cold: 3 }, dominance: 5 }, result: '"흥정하는 왕은 오랜만이다." 눈이 말했다. "네가 이 계단을 해마다 내려와 말동무를 해 준다면, 열 해에 하나로 해 주마." {name:은} 그 약속이 무엇을 뜻하는지 알면서도 고개를 끄덕였다.' },
      { text: '"너는 누구지? 정말 하이델인가?"', effects: { traits: { compassion: 4, suspicion: 4 }, flags: ['ry_cut_known'] }, result: '"하이델은 이름이다. 나를 먹이고, 나를 가두고, 나와 함께 내려온 자들의." 눈이 천천히 감겼다 떠졌다. "끊고 싶으면 왕관을 가지고 와라. 그 뒤의 일은 나도 모른다. 천 년 동안 아무도 오지 않았으니까."' },
    ],
  },
  {
    id: 'ry_tithe3',
    era: R,
    stage: 'midlife',
    forced: true,
    when: { flags: ['ry_crowned'], ageMin: 40 },
    text: '동지가 또 왔다. 장부는 이제 {name:의} 글씨가 아버지의 글씨보다 많았다. 땅 밑의 목소리가 친한 사이처럼 말을 걸었다. "올해는 누구냐, 하이델."',
    choices: [
      { text: '이름 하나를 적는다', effects: { traits: { cold: 4, devotion: 3 }, toll: 3 }, result: '"고맙다, 하이델." 그것이 말했다. {name:은} 이제 그 이름으로 불려도 대꾸하지 않게 되었다. 아니, 대꾸하게 되었다.' },
      { text: '또 나를 덜어 준다', effects: { traits: { compassion: 5 }, toll: 16, lose: '어머니의 목소리' }, result: '그해 {name:은} 어머니의 목소리를 잃었다. 얼굴은 기억나는데 목소리가 나지 않았다. 장부에는 아무 이름도 적히지 않았다.' },
    ],
  },
  {
    id: 'ry_last_tithe',
    era: R,
    stage: 'midlife',
    forced: true,
    when: { flags: ['ry_crowned'], ageMin: 43 },
    spectacle: { art: 'coronation', tone: 'doom', title: '마지막 은총', sub: '장부의 마지막 장, 동지' },
    text:
      '그해 동지, 장부의 마지막 장이 끝났다. 천 년 동안 한 해 한 줄. 이제 빈칸은 없었다. 대신 새 장의 첫 줄에, {name:이} 쓰지 않은 글씨로 한 문장이 적혀 있었다. "다음 천 년을 시작할 것."\n\n' +
      '땅 밑의 눈이 {name:을} 올려다보았다. "어떻게 할 거냐, 하이델. 아니, 아델리크."',
    choices: [
      { text: '새 장의 첫 줄에 이름을 적는다. 그리고 다음 해에도', hint: '돌이킬 수 없다', effects: { ending: 'royal_seal' } },
      { text: '왕관을 들고 첫 계약자의 계단을 내려간다', when: { flags: ['ry_cut_known'] }, hint: '돌이킬 수 없다', effects: { ending: 'royal_last' } },
      { text: '왕관을 {rival:에게} 넘기고 탑으로 올라간다', when: { notFlags: ['ry_sister_dead'] }, hint: '돌이킬 수 없다', effects: { ending: 'royal_tower' } },
      { text: '왕관을 벨루아에 넘기고 탑으로 올라간다', when: { flags: ['ry_sister_dead'] }, hint: '돌이킬 수 없다', effects: { ending: 'royal_tower' } },
      {
        text: '피로 명령한다. "다음 왕을 부르지 마라."',
        hint: '돌이킬 수 없다',
        effects: { ending: 'royal_last' },
        result: '손바닥의 줄 하나가 불탔다. 땅 밑의 눈이 처음으로 감겼다. 천 년 만에, 아주 잠깐.',
        lastWord: { twisted: { ending: 'royal_seal' }, twistedResult: '그것은 다음 왕을 부르지 않았다. 다음 왕이 필요 없었다. {name:이} 영원히 왕이었으니까.' },
      },
    ],
  },

  // ── 지금의 생에 나오는 귀띔과 메아리 (era 없음) ────────────────────
  {
    id: 'w_royal_coin',
    stage: ['youth', 'youngAdult'],
    when: { notFlags: ['world_kingless'] },
    weight: 6,
    text: '시장에서 거스름돈으로 받은 은화에 왕의 옆얼굴이 새겨져 있었다. 둘레에는 「국왕 아델리크」. 동전을 뒤집자 왕의 그림자가 새겨져 있었다. 둘이었다. 하나는 이상하게도 아래쪽, 이름 없는 우물이 있는 쪽으로 기울어 있었다.',
    choices: [
      { text: '동전을 간직한다', effects: { traits: { suspicion: 3 } }, result: '그날 밤 동전은 주머니 속에서 조금 따뜻했다. 아래쪽이 더.' },
      { text: '빵값으로 써 버린다', effects: { traits: { impulse: 2 } }, result: '빵집 주인은 동전을 받고 성호를 그었다. "은총이 있기를."' },
    ],
  },
  // 천 년 전의 귀띔: 도시의 이름은 원래 한 사람의 이름이었다 (그 생을 아직 안 산 도시에서만)
  {
    id: 'w_city_name',
    stage: ['childhood', 'youth'],
    when: { ageMin: 7, notFlags: ['world_first_pact', 'world_well_eye', 'world_kaldeon'] },
    weight: 6,
    text: '이름 장부를 관리하는 늙은 서기가 아이들에게 말했다. "하이델에서는 아이에게 지어선 안 되는 이름이 셋 있다. 하나는 이 도시의 이름이다. 원래 한 사람의 이름이었거든. 천 년 전, 그 이름의 주인은 아직 칼데온이라 불리던 도시에서 태어났다." 서기는 잠시 말을 끊었다. "하나는 너희 주머니 속 은화에 새겨져 있고, 마지막 하나는 우물 사람들이 손목의 실에 묶어 전한다."',
    choices: [
      { text: '"그 이름을 지으면 어떻게 되는데요?"', effects: { traits: { suspicion: 3, impulse: 2 } }, result: '"장부가 그 이름의 주인을 기억해 낸다." 서기는 웃지 않았다. "그리고 그 아이를, 그 이름이 처음 적힌 자리로 데려가지."' },
      { text: '장부를 몰래 들여다본다', effects: { traits: { suspicion: 4 } }, result: '맨 첫 장에 이름이 하나만 적혀 있었다. 잉크가 아니라 피로. 그 아래는 천 년 동안 비어 있었다.' },
    ],
  },
  {
    id: 'w_kingless',
    stage: ['childhood', 'youth', 'youngAdult'],
    when: { flags: ['world_kingless'], ageMin: 6 },
    weight: 14,
    text: '하이델에는 왕이 없다. 어느 동지, 마지막 왕이 왕관을 들고 우물로 내려간 뒤로. 그날 하루 동안 도시의 모든 계약이 멈췄다고 했다. 그림자가 모두 하나가 된 하루. 노인들은 그날을 「빈 날」이라 부르며, 해마다 동지에 우물 가장자리에 빵을 놓는다. 이제 아무도 그 우물로 내려가지 않는다.',
    choices: [
      { text: '동지에 우물가로 빵을 들고 간다', effects: { traits: { compassion: 3, devotion: 2 } }, result: '우물 바닥에서 무언가 올려다보는 느낌은 여전했다. 다만 이제 그 눈은 배고파 보이지 않았다. 졸려 보였다.' },
      { text: '"왕이 없으면 누가 다스려?"', effects: { traits: { suspicion: 3 } }, result: '"장부가." 할머니가 웃었다. "사람이 쓰는 장부. 적어도 이제는 사람이 쓰지."' },
    ],
  },
];

export const ROYAL_FILLERS: FillerDef[] = [
  { era: R, text: '회랑의 종이 정오를 알렸다. 왕궁에서는 종소리도 숫자로 센다.' },
  { era: R, text: '두 번째 그림자가 오늘은 조금 더 아래로 기울었다. 아니면 기분 탓이다.' },
  { era: R, text: '거울의 방 앞을 지날 때마다 문틈으로 서늘한 바람이 새어 나왔다.' },
  { era: R, stage: 'childhood', text: '유모가 손가락을 세며 자장가를 불렀다. 노래는 늘 둘에서 끝났다.' },
  { era: R, stage: 'childhood', text: '근위병들은 셋째 왕자에게는 경례를 반만 했다.' },
  { era: R, stage: 'childhood', text: '창밖으로 재의 골목의 연기가 보였다. 왕궁의 창은 그쪽으로만 작게 나 있었다.' },
  { era: R, stage: 'youth', text: '귀족들이 {name:에게} 처음으로 진지하게 고개를 숙였다. 하나 남았으니까.' },
  { era: R, stage: 'youth', text: '동지가 가까워지자 왕궁 사람들이 말수가 줄었다.' },
  { era: R, stage: 'youth', when: { flags: ['ry_friend_taken'] }, text: '세탁실 김 속에서 {friend:의} 웃음소리가 들린 것 같았다. 아무도 없었다.' },
  { era: R, stage: ['youngAdult', 'midlife'], when: { flags: ['ry_crowned'] }, text: '왕관은 생각보다 가벼웠다. 무거운 건 그 아래 매달린 것이었다.' },
  { era: R, stage: ['youngAdult', 'midlife'], when: { flags: ['ry_crowned'] }, text: '밤마다 땅 밑에서 숨소리가 올라왔다. 왕만 들을 수 있는 숨소리였다.' },
  { era: R, stage: ['youngAdult', 'midlife'], when: { flags: ['ry_crowned'] }, text: '백성들은 새 왕의 치세가 평화롭다고 했다. 평화의 값을 아는 사람은 하나뿐이었다.' },
  { era: R, stage: ['youngAdult', 'midlife'], when: { flags: ['ry_crowned'] }, text: '은화에 새겨진 자기 옆얼굴을 보았다. 그림자 쪽은 보지 않았다.' },
  { era: R, when: { flags: ['ry_sister_ally'] }, text: '누나가 집무실 문을 두 번 두드리고 들어왔다. 어릴 때 정한 신호였다.' },
  { era: R, when: { flags: ['ry_sister_dead'] }, text: '회랑 끝, 누나가 이마를 대고 서 있던 벽 앞에서 {name:은} 걸음을 멈추곤 했다.' },
  { era: R, when: { flags: ['ry_love'] }, text: '먼 데서 {love:의} 노래가 들렸다. 땅 밑의 것도 조용해졌다.' },
  { era: R, when: { flags: ['ry_thread'] }, text: '손목의 끊는 실이 밤마다 조금씩 팽팽해졌다.' },
];
