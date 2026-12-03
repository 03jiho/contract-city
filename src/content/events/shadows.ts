// 새 계약체와 그림자끼리의 관계.
//   - 핏줄의 그림자: 가문을 따라 붙은 계약체 (flag bloodline)
//   - 도플갱어 / 아누비스 / 베히모스 / 세이렌의 생
//   - 도시가 새 계약체를 대하는 법
//   - 세 사람(친구·맞수·연인)의 계약체가 내 것과 원수인지, 한편인지 (Condition.tie)
import type { EventDef } from '../../engine/types';

const HINT = '이 선택은 마음에 흔적을 남긴다';

export const shadows: EventDef[] = [
  // ══ 핏줄의 그림자 ══
  {
    id: 'b_bloodline',
    stage: 'childhood',
    forced: true,
    when: { flags: ['bloodline'], ageMin: 5 }, // 선택지에 말과 다짐이 있으니 말을 할 나이부터
    text: '{family}의 아이들은 대대로 {contractor:과} 계약했다. 할머니도, 그 할머니의 아버지도. {bloodWhy} 그래서 {contractor:은} {name:을} 처음 본 날 이렇게 말했다.\n\n{bloodGreet}\n\n복도에 걸린 초상화들 발치마다, 같은 모양의 그림자가 그려져 있었다.',
    choices: [
      { text: '가문의 방식대로 그것을 받든다', effects: { traits: { devotion: 5, impulse: -3 }, affinity: 8, flags: ['blood_heir'] }, result: '할머니가 가르쳐 준 대로 그림자에게 절을 했다. {contractor:은} 만족한 듯 몸을 낮췄다.\n\n{bloodBow}' },
      { text: '"나는 할머니가 아니야"라고 말한다', hint: HINT, effects: { traits: { ambition: 4, impulse: 3 }, dominance: 8 }, result: '{contractor:은} 한참 {name:을} 내려다보았다. 그리고 처음으로, 초상화가 아니라 {name:을} 보았다.' },
      { text: '초상화 속 그림자들의 끝을 묻는다', effects: { traits: { suspicion: 5, cold: 2 }, affinity: -3 }, result: '"다들 나에게 무언가를 주었지." 그것은 그 이상 말하지 않았다. 초상화 속 사람들은 하나같이 무언가가 비어 있는 얼굴이었다.' },
    ],
  },

  // ══ 도플갱어 ══
  {
    id: 'k_mirror_face',
    stage: ['youth', 'youngAdult'],
    when: { kind: ['mirror'] },
    weight: 18,
    text: '회랑의 연회에 초대장 없이 들어갈 방법이 하나 있었다. {contractor:이} 속삭였다. "초대받은 사람의 얼굴을 하루만 빌리면 돼. 그 사람은 오늘 집에서 앓아누울 거고."\n\n거울 속에서 낯선 귀족의 얼굴이 {name:을} 향해 웃었다.',
    choices: [
      { text: '그 얼굴을 쓰고 연회에 간다', effects: { traits: { ambition: 5, suspicion: 3 }, affinity: 6, rank: 1, flags: ['stolen_face'] }, result: '연회장에서 아무도 의심하지 않았다. 그날 맺은 인연으로 계단 하나를 올랐다. 다만 집에 돌아와 세수를 했을 때, 거울 속 얼굴이 아주 잠깐 늦게 돌아왔다.' },
      { text: '내 얼굴로 문 앞에 선다', hint: HINT, effects: { traits: { devotion: 3, compassion: 2, suspicion: -3 }, affinity: -6 }, result: '문지기는 {name:을} 쫓아냈다. {contractor:은} 그날 밤 내내 {name}의 얼굴을 흉내 내며 비웃었다. 그래도 그 얼굴은 {name}의 것이었다.' },
      { text: '얼굴을 빌려 나를 어떻게 보는지 엿듣는다', effects: { traits: { suspicion: 6, cold: 3 }, toll: 3 }, result: '친구의 얼굴로 친구의 집에 앉아 {name}에 대한 이야기를 들었다. 들은 것을 잊을 수 없었다. 그 뒤로 {name:은} 누구의 웃음도 그대로 믿지 못했다.' },
    ],
  },
  {
    id: 'k_mirror_double',
    stage: ['youngAdult', 'midlife'],
    when: { kind: ['mirror'] },
    weight: 14,
    text: '시장에서 사람들이 {name:을} 보고 수군댔다. 어젯밤 재의 골목에서 {name:이} 사람을 쳤다고. {name:은} 어젯밤 내내 집에 있었다.\n\n{contractor:은} 시치미를 뗐다. "거울은 원래 둘이야. 몰랐어?"',
    choices: [
      { text: '밤마다 나의 그림자를 쫓는다', effects: { traits: { suspicion: 5, impulse: 3 }, dominance: 8 }, result: '사흘째 밤, 골목 끝에서 그것과 마주쳤다. 똑같은 얼굴이 먼저 웃었다. {name:이} 손을 뻗자 그것은 물웅덩이 속으로 사라졌다. 다시는 나타나지 않았다.' },
      { text: '그 분신에게 내 일을 맡긴다', effects: { traits: { cold: 5, ambition: 4 }, affinity: 8, toll: 6, flags: ['double_life'] }, result: '그날부터 {name:은} 두 곳에 있었다. 일은 두 배로 늘었고, 쌓이는 것도 두 배였다. 다만 가끔, 어느 쪽이 진짜 {name}인지 {name} 자신도 헷갈렸다.' },
      { text: '그 사람을 찾아가 사과한다', hint: HINT, effects: { traits: { compassion: 5, devotion: 2 }, rank: -1 }, result: '맞은 사람은 {name:을} 용서하지 않았다. 소문은 계단 위까지 올라갔다. 하지 않은 일로 고개를 숙이는 것이 거울과 사는 값이었다.' },
    ],
  },

  // ══ 아누비스 ══
  {
    id: 'k_ledger_count',
    stage: ['childhood', 'youth'],
    when: { kind: ['ledger'] },
    weight: 18,
    text: '{contractor:은} 밤마다 무언가를 적었다. 어느 날 {name:이} 어깨 너머로 보자, 맨 위에 {name}의 이름이 있었고 그 아래에 숫자가 줄어들고 있었다.\n\n"남은 날이다." 그것은 아무렇지 않게 말했다. "걱정 마라. 아직 많다."',
    choices: [
      { text: '숫자를 늘리는 법을 묻는다', effects: { traits: { ambition: 4, cold: 3 }, affinity: 6 }, result: '"벌어라. 쓰지 말고." 그날부터 {name:은} 하루하루를 장부에 적었다. 웃은 날은 지출, 일한 날은 수입이었다.' },
      { text: '그 장을 찢어 버린다', hint: HINT, effects: { traits: { impulse: 6, cold: -3 }, affinity: -8, dominance: 6 }, result: '찢긴 종이는 다음 날 아침 다시 붙어 있었다. 숫자는 그대로였다. 하지만 {contractor:은} 처음으로 {name:을} 셈할 수 없는 것으로 보았다.' },
      { text: '보지 못한 척한다', effects: { traits: { suspicion: 4, devotion: 2 } }, result: '그 뒤로 {name:은} 펜 긁는 소리가 들리면 귀를 막았다. 숫자는 몰라도 줄어든다는 것만은 알았다.' },
    ],
  },
  {
    id: 'k_ledger_debt',
    stage: ['youngAdult', 'midlife'],
    when: { kind: ['ledger'], flags: ['met_friend'] },
    weight: 14,
    text: '{contractor:이} 두툼한 장부를 펼쳤다. "네게 빚진 자들의 목록이다. 밥 한 끼, 거짓말 하나, 지키지 않은 약속 하나까지. 원하면 전부 받아 주마. 이자까지."\n\n목록에는 {friend}의 이름도 있었다.',
    choices: [
      { text: '전부 받아 낸다', effects: { traits: { cold: 6, ambition: 4, compassion: -4 }, affinity: 8, rank: 1 }, result: '한 달 만에 {name:은} 부자가 되었다. 거리에서 인사하는 사람이 반으로 줄었다. {contractor:은} 말했다. "대차가 맞는군."' },
      { text: '{friend}의 줄만 지운다', hint: HINT, effects: { traits: { devotion: 5, compassion: 3 }, affinity: -4 }, result: '"비효율적이다." {contractor:은} 투덜대며 그 줄에 선을 그었다. {friend:는} 아무것도 모른 채 그날 저녁 {name:을} 술집에 불렀다.' },
      { text: '빚 문서를 계약소에 판다', effects: { traits: { ambition: 5, suspicion: 3 }, rankAtLeast: 6 }, result: '계약소는 그 장부의 정확함에 놀랐다. 다음 달, {name}의 책상이 계약소 한쪽에 놓였다.' },
    ],
  },

  // ══ 베히모스 ══
  {
    id: 'k_beast_wake',
    stage: ['childhood', 'youth'],
    when: { kind: ['beast'] },
    weight: 18,
    text: '골목 끝에서 큰 아이들이 {name:을} 에워쌌다. 돌을 쥔 손이 올라가는 순간, 등 뒤에서 무언가가 눈을 떴다. {name}의 목에서 {name}의 것이 아닌 낮은 소리가 흘러나왔다.\n\n아이들의 얼굴이 하얗게 질렸다.',
    choices: [
      { text: '짐승이 하고 싶은 대로 둔다', effects: { traits: { impulse: 6, cold: 2 }, affinity: 8, toll: 5, flags: ['beast_woke'] }, result: '정신을 차렸을 때 골목에는 아무도 없었다. 손톱 밑이 붉었다. 그날 이후 골목 아이들은 {name:을} 피해 다녔고, {name:은} 그 밤의 일을 끝내 떠올리지 못했다.' },
      { text: '"아직 아니야"라고 짐승을 누른다', hint: HINT, effects: { traits: { devotion: 4, impulse: -4 }, dominance: 8, affinity: -4 }, result: '으르렁거림이 목구멍 안으로 가라앉았다. 아이들은 돌을 내려놓고 도망쳤다. 짐승은 불만스럽게 다시 잠들었다. 처음으로 {name:이} 이긴 싸움이었다.' },
      { text: '아이들 대신 벽을 친다', effects: { traits: { impulse: 4, compassion: 3 }, toll: 2 }, result: '벽돌이 부서졌다. 주먹뼈도 부서졌다. 아이들은 다시 오지 않았고, 짐승은 그 아픔을 맛있게 먹었다.' },
    ],
  },
  {
    id: 'k_beast_hunt',
    stage: ['youngAdult', 'midlife'],
    when: { kind: ['beast'] },
    weight: 14,
    text: '보름이 다가오면 짐승이 뒤척였다. "사냥." 한 마디였다. 우물 아래에는 포식자 길드의 사냥꾼들이 남의 계약체를 빼앗으러 내려온다는 소문이 있었다.',
    choices: [
      { text: '사냥꾼을 사냥한다', effects: { traits: { impulse: 5, compassion: 3 }, affinity: 8, flags: ['hunted_hunters'] }, result: '그 보름 이후 우물에서 계약체를 빼앗긴 아이가 없었다. 우물 사람들은 그림자 짐승의 이야기를 했다. 누군지는 아무도 몰랐다.' },
      { text: '짐승을 굶긴다', hint: HINT, effects: { traits: { devotion: 4, cold: 3 }, affinity: -8, dominance: 6, toll: 3 }, result: '사흘 밤을 문고리에 손을 묶고 잤다. 짐승의 울음이 갈비뼈를 긁었다. 보름이 지나자 그것은 조용해졌다. 조금 야윈 채로.' },
      { text: '길드에 짐승의 힘을 판다', effects: { traits: { ambition: 6, cold: 4 }, rank: 1, flags: ['predator_guild'] }, result: '길드는 깨어난 짐승을 반겼다. 보수는 좋았다. 짐승이 무엇을 먹는지는 묻지 않았다.' },
    ],
  },

  // ══ 세이렌 ══
  {
    id: 'k_singer_crowd',
    stage: ['youth', 'youngAdult'],
    when: { kind: ['singer'] },
    weight: 18,
    text: '시장 한복판에서 {name:이} 흥얼거리기 시작하자, 사람들이 걸음을 멈췄다. {contractor:이} 목소리에 화음을 얹었다. 노래가 끝났을 때, 백 명이 넘는 사람이 {name:을} 보고 있었다. 무엇이든 시키면 할 것 같은 얼굴로.',
    choices: [
      { text: '징수관에 맞서자고 노래한다', effects: { traits: { impulse: 5, compassion: 4 }, affinity: 6, flags: ['song_uprising'] }, result: '그날 밤 징수소의 장부가 불탔다. 노래는 골목에서 골목으로 번졌다. 누가 처음 불렀는지는 아무도 말하지 않았다.' },
      { text: '모자를 내민다', effects: { traits: { ambition: 4, cold: 2 }, rank: 1 }, result: '모자가 동전으로 넘쳤다. 다음 장날에도, 그다음 장날에도. 회랑의 집사 하나가 {name:을} 눈여겨보았다.' },
      { text: '노래를 멈추고 그냥 돌아간다', hint: HINT, effects: { traits: { suspicion: 4, devotion: 3 }, affinity: -6 }, result: '{contractor:은} 삐졌다. 하지만 {name:은} 알았다. 그 얼굴들은 노래를 사랑한 게 아니었다. 노래에 홀렸을 뿐이었다.' },
    ],
  },
  {
    id: 'k_singer_voice',
    stage: ['midlife', 'elder'],
    when: { kind: ['singer'] },
    weight: 14,
    text: '어느 밤, {contractor:이} 낯익은 목소리로 노래했다. 오래전에 떠난 사람의 목소리였다. 숨소리까지, 노래 끝에 웃던 버릇까지 똑같았다.\n\n"듣고 싶었지? 진심 한 조각이면 매일 밤 불러 줄게."',
    choices: [
      { text: '매일 밤 듣는다', effects: { traits: { devotion: 6, impulse: -2 }, affinity: 8, toll: 6, lose: '그 사람을 진심으로 그리워하는 마음' }, result: '목소리는 매일 밤 찾아왔다. 몇 달 뒤 {name:은} 깨달았다. 노래는 그대로인데, 듣는 마음이 비어 가고 있었다.' },
      { text: '"그 사람 목소리로 부르지 마"', hint: HINT, effects: { traits: { compassion: 4, cold: -3 }, affinity: -6, dominance: 6 }, result: '노래가 멎었다. 방 안이 너무 조용했다. {name:은} 그 사람을 직접 기억해 내려 애썼다. 목소리는 흐릿했지만, 온전히 {name}의 것이었다.' },
      { text: '그 목소리로 마지막 인사를 부탁한다', effects: { traits: { devotion: 3, compassion: 3 }, toll: 3 }, result: '"잘 지내." 단 한 마디였다. 진짜가 아니라는 걸 알았다. 그래도 {name:은} 그날 밤 오랜만에 깊이 잠들었다.' },
    ],
  },

  // ══ 도시가 새 계약체를 대하는 법 ══
  {
    id: 's_ledger_hired',
    stage: ['youth', 'youngAdult'],
    when: { kind: ['ledger'], rankMax: 7 },
    weight: 16,
    text: '계약소의 서기장이 직접 찾아왔다. "아누비스와 계약했다지? 그런 아이는 틀린 셈을 하지 않는다. 계약소에 자리를 주겠다. 신분은 묻지 않는다."',
    choices: [
      { text: '자리를 받는다', effects: { traits: { cold: 4, ambition: 4 }, rankAtLeast: 6, affinity: 5 }, result: '{name}의 책상은 창가에 놓였다. 첫날부터 남의 실수를 셋이나 찾아냈다. 동료들은 웃지 않았다.' },
      { text: '"남의 장부는 쓰지 않겠다"', hint: HINT, effects: { traits: { impulse: 4, devotion: 3 }, affinity: -5 }, result: '서기장은 어깨를 으쓱하고 돌아갔다. {contractor:은} 밤새 손해 본 액수를 읊었다.' },
    ],
  },
  {
    id: 's_singer_feast',
    stage: ['youth', 'youngAdult'],
    when: { kind: ['singer'], rankMax: 11 },
    weight: 16,
    text: '회랑에서 사람이 왔다. 대가문의 연회에서 노래해 달라고. 세이렌의 계약자를 연회에 세우는 것은 회랑의 유행이었다. 노래는 원하지만, 노래하는 사람은 원하지 않는 유행.',
    choices: [
      { text: '그들이 듣고 싶은 노래를 부른다', effects: { traits: { ambition: 5, cold: 3 }, rank: 1 }, result: '박수가 쏟아졌다. 대가문의 안주인이 {name:을} 곁에 불러 앉혔다. 그 자리는 계단 하나만큼 높았다.' },
      { text: '우물의 노래를 부른다', hint: HINT, effects: { traits: { compassion: 5, impulse: 3 }, affinity: 6, rank: -1 }, result: '연회장이 얼어붙었다. 우물에서 죽은 아이들의 노래였다. {name:은} 그날 밤 회랑에서 쫓겨났고, 그 노래는 다음 날 골목 전체가 따라 불렀다.' },
    ],
  },
  {
    id: 's_mirror_suspect',
    stage: ['youngAdult', 'midlife'],
    when: { kind: ['mirror'] },
    weight: 16,
    text: '계약소에서 위조 서명이 나왔다. 감찰관이 가장 먼저 찾아온 곳은 {name}의 집이었다. "도플갱어와 계약한 자. 누구의 손글씨든 흉내 낼 수 있지."\n\n{name:은} 그 서명을 본 적도 없었다.',
    choices: [
      { text: '진짜 위조범의 얼굴을 비춰 보인다', effects: { traits: { suspicion: 4, cold: 3 }, affinity: 6 }, result: '{contractor:은} 서명에 남은 손의 기억을 비춰 냈다. 범인은 감찰관의 조카였다. 사건은 조용히 덮였고, {name}에 대한 의심만 남았다.' },
      { text: '결백을 증명하려 감정을 자청한다', hint: HINT, effects: { traits: { devotion: 4, suspicion: -2 }, toll: 4 }, result: '사흘 동안 손가락마다 인장을 찍었다. 결백은 밝혀졌다. 그러나 장부에는 "거울 계약자, 주의 요망"이라는 한 줄이 영원히 남았다.' },
      { text: '감찰관의 얼굴을 빌려 사건 기록을 고친다', effects: { traits: { cold: 5, ambition: 4 }, toll: 6, flags: ['stolen_face'] }, result: '기록 속 용의자 이름이 바뀌었다. 감찰관은 자기가 고친 줄 알았다. 거울 속 {name}의 얼굴은 그날 밤 한참을 돌아오지 않았다.' },
    ],
  },
  {
    id: 's_beast_pit',
    stage: ['youth', 'youngAdult'],
    when: { kind: ['beast'], rankMax: 9 },
    weight: 16,
    text: '재의 골목 지하에 투견장이 있었다. 개 대신 계약체를 싸움 붙이는 곳. 주인은 {name}의 그림자를 한눈에 알아보았다. "베히모스로군. 깨우기만 하면 큰돈이 된다."',
    choices: [
      { text: '싸운다', when: { gradeMax: 3 }, effects: { traits: { impulse: 6 }, affinity: 4, toll: 8 }, result: '첫 판은 이겼다. 둘째 판에서 상대는 등급이 둘 높은 짐승을 데려왔다. 베히모스는 끝까지 물러서지 않았고, {name:은} 그 대가로 사흘을 앓아누웠다. 투견장 주인은 다시 부르지 않았다.' },
      { text: '판돈을 거꾸로 건다: 일부러 지고, 내 패배에 건다', when: { gradeMax: 3, any: [{ tierMin: { suspicion: 2 } }, { tierMin: { ambition: 2 } }, { tierMin: { cold: 2 } }] }, effects: { traits: { cold: 5, suspicion: 4 }, affinity: -6, rank: 1 }, result: '짐승은 시킨 대로 쓰러졌다. 판돈은 컸다. 그날 밤 베히모스는 등을 돌리고 잤다. 그 돈으로 한 칸 위 동네에 방을 얻었다.' },
      { text: '싸운다', when: { gradeMin: 4 }, effects: { traits: { impulse: 6, ambition: 3 }, affinity: 8, toll: 4, rank: 1 }, result: '일곱 판을 이겼다. 여덟 번째 판에서 상대의 계약자가 다시 일어나지 못했다. 돈은 많았고, 잠은 적었다.' },
      { text: '짐승들을 풀어 준다', hint: HINT, effects: { traits: { compassion: 6, impulse: 3 }, affinity: 4, rank: -1 }, result: '그날 밤 투견장의 우리가 모두 열렸다. {name:은} 골목에서 쫓기는 신세가 되었지만, 짐승은 처음으로 노래 같은 소리를 냈다.' },
      { text: '거절한다', effects: { traits: { cold: 3, suspicion: 3 }, affinity: -4 }, result: '짐승은 며칠 동안 투견장 쪽으로 귀를 세웠다. {name:은} 그 골목을 돌아서 다녔다.' },
    ],
  },

  // ══ 세 사람의 그림자: 원수와 한편 ══
  {
    id: 't_friend_hostile',
    stage: ['childhood', 'youth'],
    when: { flags: ['met_friend'], tie: { who: 'friend', rel: 'hostile' } },
    weight: 32,
    text: '{friend}의 발치에는 {friendKind:이} 붙어 있었다. 두 아이가 손을 잡자, 두 그림자가 동시에 털을 곤두세웠다. {contractor:이} 낮게 말했다. "저것과는 놀지 마라. 우리는 천 년 전부터 원수다."',
    choices: [
      { text: '그래도 {friend}의 손을 놓지 않는다', hint: HINT, effects: { traits: { devotion: 5, compassion: 3 }, affinity: -8, dominance: 8, flags: ['kept_friend'] }, result: '두 그림자는 그 뒤로도 으르렁댔다. 두 아이는 그림자를 각자 집에 두고 만나는 법을 배웠다. 그 우정은 계약보다 오래갔다.' },
      { text: '계약체의 말을 듣는다', effects: { traits: { cold: 4, suspicion: 3 }, affinity: 8, flags: ['lost_friend'] }, result: '다음 날부터 {name:은} {friend:을} 모른 척했다. {friend:는} 이유를 묻지 않았다. 그림자를 보면 알 수 있었으니까.' },
      { text: '두 그림자를 싸우게 둔다', effects: { traits: { impulse: 5, ambition: 2 }, affinity: 4, toll: 3 }, result: '골목의 등불이 모두 깨졌다. 두 아이는 무서워서 서로를 끌어안았다. 그림자들은 그 모습을 보고 싸움을 멈췄다. 조금 부끄러운 듯이.' },
    ],
  },
  {
    id: 't_friend_ally',
    stage: ['childhood', 'youth'],
    when: { flags: ['met_friend'], tie: { who: 'friend', rel: 'ally' } },
    weight: 28,
    text: '{friend}의 발치에는 {friendKind:이} 붙어 있었다. 두 그림자는 처음 만난 날부터 서로의 발치에 붙어 다녔다. 아이들이 잠든 밤에도, 벽에 비친 두 그림자는 소곤소곤 무언가를 나누었다.',
    choices: [
      { text: '두 그림자의 대화를 엿듣는다', effects: { traits: { suspicion: 4 }, affinity: 4 }, result: '그것들은 두 아이의 미래를 이야기하고 있었다. "이 둘은 같은 날 큰 것을 잃는다." {name:은} 그 말을 {friend}에게 끝내 전하지 못했다.' },
      { text: '{friend}와 피를 섞어 맹세한다', hint: HINT, effects: { traits: { devotion: 5, impulse: 3 }, affinity: 6, flags: ['shadow_siblings'] }, result: '두 그림자가 하나로 겹쳤다가 다시 갈라졌다. 그날부터 {name:과} {friend:는} 서로의 그림자를 빌릴 수 있었다.' },
    ],
  },
  {
    id: 't_rival_hostile',
    stage: ['youth', 'youngAdult'],
    when: { flags: ['met_rival'], tie: { who: 'rival', rel: 'hostile' } },
    weight: 28,
    text: '{rival}의 발치에는 {rivalKind:이} 붙어 있었다. 하필이면. 감정식장에서, 시험장에서, 시장에서 두 사람이 마주칠 때마다 그림자들이 먼저 싸웠다. 오늘은 계약소 계단 한복판이었다. 사람들이 둥글게 물러섰다.',
    choices: [
      { text: '그림자의 싸움에 끝을 낸다', effects: { traits: { ambition: 5, impulse: 4 }, affinity: 8, toll: 5, rank: 1 }, result: '{rival}의 그림자가 무릎을 꿇었다. 계단 위의 사람들이 그 장면을 보았다. 이긴 쪽의 이름은 그날 회랑까지 올라갔다.' },
      { text: '{rival}에게 손을 내민다', hint: HINT, effects: { traits: { compassion: 4, devotion: 2 }, affinity: -8, dominance: 6 }, result: '{rival:은} 손을 잡지 않았다. 하지만 그림자를 거두었다. 원수의 계약자끼리 싸우지 않은 첫날이었다.' },
      { text: '먼저 물러선다', effects: { traits: { suspicion: 4, cold: 3 }, rank: -1 }, result: '등 뒤에서 웃음소리가 들렸다. {contractor:은} 그 뒤로 한동안 {name:을} 겁쟁이라고 불렀다.' },
    ],
  },
  {
    id: 't_rival_ally',
    stage: ['youngAdult', 'midlife'],
    when: { flags: ['met_rival'], tie: { who: 'rival', rel: 'ally' } },
    weight: 18,
    text: '{rival}의 발치에는 {rivalKind:이} 붙어 있었다. 평생 겨뤄 온 사이인데, 그림자들만은 처음부터 사이가 좋았다. 어느 날 {rival:이} 찾아왔다. "우리 그림자들이 같은 말을 하더군. 손을 잡으면 회랑까지 간다고."',
    choices: [
      { text: '손을 잡는다', effects: { traits: { ambition: 5, cold: 2 }, affinity: 6, rank: 1, flags: ['rival_ally'] }, result: '두 사람은 서로를 믿지 않았다. 그래서 오히려 잘 맞았다. 일 년 뒤, 둘은 나란히 한 계단을 올랐다.' },
      { text: '"너와는 끝까지 겨루겠다"', hint: HINT, effects: { traits: { impulse: 4, devotion: 3 }, affinity: -4 }, result: '{rival:은} 웃었다. "그럴 줄 알았다." 그림자들만 아쉬운 듯 서로를 돌아보았다.' },
    ],
  },
  {
    id: 't_love_hostile',
    stage: ['youngAdult', 'midlife'],
    when: { flags: ['met_love'], tie: { who: 'love', rel: 'hostile' } },
    weight: 22,
    text: '{love}의 발치에는 {loveKind:이} 붙어 있었다. {contractor:과} 천 년 동안 서로를 혐오해 온 것. {love:이} 곁에 있을 때마다 {contractor:은} 차가워졌고, 밤이면 속삭였다. "저 그림자가 언젠가 너를 먹는다. 아니면 내가 저것을 먹거나."',
    choices: [
      { text: '{love:을} 택한다', hint: HINT, effects: { traits: { devotion: 6, compassion: 3 }, affinity: -12, dominance: 10, flags: ['lover', 'chose_love'] }, result: '{contractor:은} 한 달 동안 말을 하지 않았다. 두 그림자는 같은 지붕 아래에서 평생 등을 돌리고 살았다. 두 사람은 그 사이에서 손을 잡고 잤다.' },
      { text: '계약체를 택한다', effects: { traits: { cold: 6, compassion: -3 }, affinity: 10, unflags: ['lover'] }, result: '{love:는} 이유를 묻지 않았다. 그림자들이 서로를 보는 눈빛만으로 충분했다. {contractor:은} 그날 밤 이상하리만치 다정했다.' },
      { text: '두 그림자 사이에 계약을 맺게 한다', effects: { traits: { suspicion: 4, ambition: 3 }, toll: 6, flags: ['lover'] }, result: '휴전은 비쌌다. 두 그림자는 각자 대가를 요구했고, 둘 다 {name}에게서 가져갔다. 그래도 {love:는} 곁에 남았다.' },
    ],
  },
  {
    id: 't_love_ally',
    stage: ['youngAdult', 'midlife'],
    when: { flags: ['met_love'], tie: { who: 'love', rel: 'ally' } },
    weight: 18,
    text: '{love}의 발치에는 {loveKind:이} 붙어 있었다. 둘이 처음 마주 앉은 날, 벽에 비친 두 그림자가 먼저 손을 잡았다. 사람들보다 먼저.\n\n{love:이} 웃었다. "쟤들은 벌써 정했나 봐."',
    choices: [
      { text: '그림자들을 따른다', effects: { traits: { devotion: 5, impulse: 3 }, affinity: 6, flags: ['lover'] }, result: '서두를 이유가 없었는데, 서두르게 되었다. 두 그림자는 한 지붕 아래에서 하나처럼 굴었다.' },
      { text: '그림자 말고 내 마음으로 정하겠다', hint: HINT, effects: { traits: { suspicion: 3, devotion: 3 }, dominance: 6 }, result: '{name:은} 일 년을 기다렸다. 그림자들은 조바심을 냈다. 일 년 뒤, {name:은} 스스로 {love}의 손을 잡았다. 이번에는 그림자들이 따라왔다.' },
    ],
  },
];
