// 추가 이벤트 20개 (단계별 4개). 구역·진로·관계 플래그에 따라 갈리는 것들이 섞여 있다.
import type { EventDef } from '../../engine/types';

const HINT = '이 선택은 마음에 흔적을 남긴다';

export const more: EventDef[] = [
  // ── 유년기
  {
    id: 'c_first_word',
    stage: 'childhood',
    when: { ageMax: 3 },
    weight: 40,
    text:
      '{name}의 첫 말은 "엄마"도 "아빠"도 아니었다. 어른들이 아무도 알아듣지 못하는 낱말이었다.\n\n' +
      '{contractor}만은 알아들은 것 같았다.',
    choices: [
      { text: '그 낱말을 몇 번이고 되뇐다', effects: { traits: { devotion: 5 }, affinity: 5 }, result: '밤마다 그 낱말을 부르면, 방 안의 공기가 한 겹 두꺼워졌다.' },
      { text: '어른들의 말을 따라 배운다', effects: { traits: { suspicion: 3, ambition: 3 } }, result: '낯선 낱말은 곧 잊혔다. {contractor:은} 조금 서운해 보였다.' },
    ],
  },
  {
    id: 'c_chimney_cat',
    stage: 'childhood',
    when: { district: ['ash', 'well'] },
    weight: 14,
    text: '굴뚝 꼭대기에서 고양이 한 마리가 사흘째 울고 있었다. 골목 아이들은 서로의 등만 떠밀었다.',
    choices: [
      { text: '직접 올라간다', hint: HINT, effects: { traits: { impulse: 6, compassion: 3 } }, result: '내려올 때는 고양이보다 {name}의 무릎이 더 많이 긁혀 있었다.' },
      { text: '어른을 부르러 간다', effects: { traits: { devotion: 3, suspicion: 2 } }, result: '어른들은 늦게 왔다. 고양이는 이미 스스로 내려와 사라진 뒤였다.' },
      { text: '돌을 던져 쫓는다', effects: { traits: { cold: 4, compassion: -3 } }, result: '고양이는 굴뚝 안쪽으로 떨어졌다. 그 뒤로 그 굴뚝에서는 연기가 나지 않았다.' },
    ],
  },
  {
    id: 'c_grade_chart',
    stage: 'childhood',
    when: { district: ['gilded', 'registry'] },
    weight: 14,
    text: '가정교사가 계약 등급표를 외우게 했다. 특등급부터 최하등급까지, 그리고 각 등급이 앉을 수 있는 계단의 높이까지.',
    choices: [
      { text: '한 글자도 틀리지 않고 외운다', effects: { traits: { ambition: 6 } }, result: '가정교사는 칭찬 대신 다음 장을 넘겼다.' },
      { text: '등급표 뒷면에 낙서를 한다', effects: { traits: { impulse: 4, ambition: -3 } }, result: '낙서 속의 사람들은 모두 그림자가 하나뿐이었다.' },
      { text: '하인의 아이에게 몰래 가르쳐 준다', hint: HINT, effects: { traits: { compassion: 6 } }, result: '그 아이는 최하등급 칸을 손가락으로 오래 짚고 있었다.' },
    ],
  },
  {
    id: 'c_shadow_play',
    stage: 'childhood',
    text: '골목에서 그림자놀이를 하던 아이들이 {name}의 그림자를 보고 비명을 질렀다. 둘 중 하나가, 아이들보다 먼저 움직였기 때문이다.',
    choices: [
      { text: '그림자를 발밑에 숨긴다', effects: { traits: { suspicion: 4, impulse: -3 } }, result: '그날 이후 {name:은} 해를 등지고 걷는 법을 배웠다.' },
      { text: '보란 듯이 자랑한다', effects: { traits: { ambition: 4, impulse: 3 } }, result: '아이들은 도망쳤고, 다음 날부터 {name}의 말을 듣기 시작했다.' },
      { text: '{contractor}에게 장난을 걸어 본다', effects: { traits: { impulse: 3 }, affinity: 6 }, result: '그림자가 아이의 손을 흉내 내다가, 한 박자 늦게 웃었다.' },
    ],
  },

  // ── 소년기
  {
    id: 'y_forged_grade',
    stage: 'youth',
    when: { flags: ['path_registry'] },
    weight: 25,
    text:
      '견습 감정관으로서의 첫 일이었다. 유리판 위의 핏방울이 장부에 적힌 등급과 달랐다.\n\n' +
      '누군가 등급을 위조했다. 장부에는 회랑 가문의 인장이 찍혀 있었다.',
    choices: [
      { text: '감정관장에게 보고한다', effects: { traits: { ambition: 4, cold: 3 } }, result: '보고서는 다음 날 사라졌다. {name}의 책상에는 은화 한 줌이 놓여 있었다.' },
      { text: '못 본 척한다', effects: { traits: { devotion: -4 } }, result: '그날 배운 것은 등급이 아니라, 장부를 믿지 않는 법이었다.' },
      { text: '위조된 쪽의 진짜 등급을 몰래 적어 둔다', hint: HINT, effects: { traits: { suspicion: 3, devotion: 3 }, flags: ['forgery_evidence'] }, result: '종이 한 장이 서랍 깊숙이 들어갔다. 언젠가 쓸 데가 있을 것이다.' },
    ],
  },
  {
    id: 'y_gang_test',
    stage: 'youth',
    when: { flags: ['path_alley'] },
    weight: 25,
    text: '골목 패거리가 입단 시험을 냈다. 계약소 마차에서 장부 한 권을 훔쳐 오는 것.',
    choices: [
      { text: '훔친다', effects: { traits: { impulse: 7 } }, result: '장부는 생각보다 무거웠다. 그 안에 적힌 이름들이 무거웠다.' },
      { text: '거절한다', effects: { traits: { suspicion: 3, impulse: -4 } }, result: '그날 밤 누군가 {name}의 집 창문을 깼다. 그걸로 끝이었다.' },
      { text: '어린 동생들을 시험에 끌어들이지 말라고 막아선다', hint: HINT, effects: { traits: { compassion: 5, devotion: 3 } }, result: '패거리의 우두머리가 {name:을} 오래 쳐다보더니, 고개를 끄덕였다.' },
    ],
  },
  {
    id: 'y_father_forgets',
    stage: 'youth',
    text:
      '아버지가 {name}의 이름을 잘못 불렀다. 처음에는 웃어넘겼다.\n\n' +
      '세 번째부터는 웃지 않았다. 아버지의 계약체가 기억을 대가로 가져가고 있었다.',
    choices: [
      { text: '밤마다 곁에서 옛이야기를 들려준다', hint: HINT, effects: { traits: { devotion: 7 } }, result: '아버지는 이야기를 다 듣고 나면, 매번 처음 듣는 이야기처럼 웃었다.' },
      { text: '집을 떠날 준비를 한다', effects: { traits: { ambition: 5, devotion: -5 } }, result: '짐을 싸는 손이 생각보다 빨랐다.' },
      { text: '{contractor}에게 아버지의 기억을 지켜 달라고 한다', effects: { affinity: 4, dominance: -6, toll: 5 }, result: '{contractor:은} 고개를 끄덕였다. 다음 날 {name:은} 아버지의 목소리를 떠올릴 수 없었다. 대가는 그런 식으로 치러졌다.' },
    ],
  },
  {
    id: 'y_rival',
    stage: 'youth',
    text: '감정식 동기 {rival:이} 사사건건 {name:을} 앞질렀다. 등급도, 성적도, 감정관의 눈길도.',
    choices: [
      { text: '등급으로는 못 이긴다. 밤을 새워 다른 것으로 이긴다', when: { gradeMax: 3 }, effects: { traits: { ambition: 6, devotion: 3 }, toll: 2 }, result: '등급은 바꿀 수 없었다. 대신 셈과 글씨와 장부 읽는 법으로 이겼다. 감정관이 처음으로 {name}의 이름을 기억했다. 잠이 모자란 눈 밑이 한동안 검었다.' },
      { text: '어떻게든 이긴다', when: { gradeMin: 4 }, effects: { traits: { ambition: 6, cold: 3 } }, result: '이겼다. 동기의 눈에서 무언가가 꺼지는 것을 보았다.' },
      { text: '먼저 손을 내민다', hint: HINT, effects: { traits: { compassion: 5, ambition: -3 } }, result: '동기는 손을 잡지 않았다. 대신 다음 날 빵 반쪽을 나눠 주었다.' },
      { text: '골목 뒤에서 주먹으로 정리한다', effects: { traits: { impulse: 6 } }, result: '둘 다 코피를 흘렸다. 그날 이후 둘은 이상하게 가까워졌다.' },
      { text: '경쟁 자체를 그만둔다', effects: { traits: { ambition: -6, impulse: -2 } }, result: '등수표를 더는 보지 않았다. 가슴 한쪽이 조금 비었고, 조금 가벼워졌다.' },
      { text: '악마에게 맞수와의 거래를 맡긴다', when: { kind: ['demon'] }, effects: { traits: { ambition: 5, cold: 3 }, affinity: 6 }, result: '{contractor:은} {rival}의 계약체와 밤새 흥정했다. 다음 날부터 {rival:은} 감정관 앞에서 이상하게 말을 더듬었다. 무엇을 내주었는지는 묻지 않았다.' },
      { text: '정령의 바람으로 맞수의 시험지를 날려 버린다', when: { kind: ['spirit'] }, effects: { traits: { impulse: 6, compassion: -2 }, affinity: 5 }, result: '종이가 창밖으로 흩어졌다. 아무도 바람을 탓할 수 없었다. {rival:은} 그해 감정식을 다시 치렀다.' },
    ],
  },

  // ── 청년기
  {
    id: 'ya_grade_loan',
    stage: 'youngAdult',
    when: { any: [{ rankMax: 9 }, { gradeMax: 2 }] }, // 귀족은 재능이 낮을 때만 손을 댄다
    text:
      '재의 골목 끝에 등급을 빌려준다는 사채업자가 있었다. 한 달만 상등급처럼 보이게 해 준다는 것이다.\n\n' +
      '이자는 계약체가 직접 받아 간다고 했다.',
    choices: [
      { text: '빌린다', effects: { traits: { ambition: 7 }, toll: 6 }, result: '한 달 동안 회랑의 문이 열렸다. 한 달이 지나자, 문보다 많은 것이 닫혔다.' },
      { text: '거절한다', effects: { traits: { ambition: -4, impulse: -3 } }, result: '사채업자는 웃었다. "다들 처음엔 그러지."' },
      { text: '친구의 빚을 대신 보증한다', hint: HINT, effects: { traits: { devotion: 6 }, toll: 3 }, result: '친구는 고맙다고 울었다. 그리고 이듬해 도시를 떠났다.' },
    ],
  },
  {
    id: 'ya_archive_fire',
    stage: 'youngAdult',
    text: '계약소 기록 보관소에 불이 났다. 수백 년 치 장부가 타들어 갔다. 그 안에는 {name}의 출생 기록도 있었다.',
    choices: [
      { text: '불 속으로 뛰어들어 장부를 꺼낸다', effects: { traits: { impulse: 6, devotion: 3 } }, result: '꺼낸 장부는 남의 것이었다. 그 사람은 평생 {name:을} 은인이라 불렀다.' },
      { text: '혼란을 틈타 자기 기록만 태운다', effects: { traits: { suspicion: 5, ambition: 3 }, flags: ['burned_record'] }, result: '종이가 타는 냄새는 의외로 달았다. 이제 장부 어디에도 {name}의 등급은 없다.' },
      { text: '멀리서 지켜본다', effects: { traits: { impulse: -4, compassion: -2 } }, result: '불빛이 회랑까지 닿았다. 아름답다고 생각했다.' },
    ],
  },
  {
    id: 'ya_lamplighter_return',
    stage: 'youngAdult',
    when: { flags: ['lover'] },
    weight: 30,
    text:
      '오래전 그 등불지기가 돌아왔다. 다른 사람의 그림자를 하나 더 달고서.\n\n' +
      '"내 계약체가 너를 원해." 그 사람이 떨리는 목소리로 말했다.',
    choices: [
      { text: '함께 도망친다', hint: HINT, effects: { traits: { impulse: 7, devotion: 4 }, flags: ['eloped'] }, result: '이름 없는 우물 아래로, 그 아래로. 둘의 그림자는 넷이 되어 엉켰다.' },
      { text: '돌려보낸다', effects: { traits: { cold: 4, devotion: -4 } }, result: '등불이 하나 꺼졌다. {name:은} 그 골목을 다시 지나지 않았다.' },
      { text: '두 계약체 사이에 거래를 붙인다', effects: { traits: { ambition: 5 }, affinity: 5 }, result: '{contractor:은} 흥정을 즐겼다. 결과적으로 그 사람은 살았다. 무엇을 내주었는지는 묻지 않았다.' },
    ],
  },
  {
    id: 'ya_first_contract_dream',
    stage: 'youngAdult',
    text: '같은 꿈을 일곱 밤 연속으로 꾸었다. 천 년 전, 멸망하던 도시와, 그 앞에서 무릎 꿇은 사람들. 그리고 그들 앞에 선 무언가.',
    choices: [
      { text: '꿈을 낱낱이 적어 둔다', effects: { traits: { suspicion: 5 }, flags: ['first_contract_dream'] }, result: '여덟 번째 밤, 꿈속의 무언가가 {name}의 공책을 내려다보았다.' },
      { text: '{contractor}에게 꿈의 뜻을 묻는다', effects: { affinity: 6, dominance: -4 }, result: '"그건 꿈이 아니다." {contractor:은} 그 말만 하고 입을 다물었다.' },
      { text: '술로 꿈을 지운다', effects: { traits: { suspicion: -4, ambition: -2 } }, result: '꿈은 사라졌다. 대신 아침마다 손이 떨렸다.' },
    ],
  },

  // ── 장년기
  {
    id: 'm_old_friend_severance',
    stage: 'midlife',
    when: { flags: ['met_friend'], notFlags: ['faction_severance'] },
    text:
      '이십 년 만에 {friend:이} 찾아왔다. 해방회가 되어 있었다.\n\n' +
      '"계약은 끊을 수 있어. 대신 정산의 날까지, 거역할 수 없는 말 하나를 아껴 둬야 해."',
    choices: [
      { text: '그 길에 함께한다', hint: HINT, effects: { traits: { suspicion: 5, compassion: 3 }, flags: ['faction_severance'] }, result: '친구는 {name}의 손바닥에 실 한 가닥을 감아 주었다. 잊지 말라는 뜻이었다.' },
      { text: '돌려보낸다', effects: { traits: { cold: 4, devotion: -4 } }, result: '친구는 문간에서 한 번 돌아보았다. "아껴 둬. 언젠가 알게 될 거야."' },
      { text: '감찰관에게 알린다', effects: { traits: { ambition: 5, compassion: -4 }, affinity: 4 }, result: '친구의 이름이 광장 게시판에 붙었다. {contractor:은} 그 앞에서 오래 머물렀다.' },
    ],
  },
  {
    id: 'm_heir_appraisal',
    stage: 'midlife',
    when: { flags: ['has_heir'] },
    weight: 25,
    text: '아이의 감정식 날이 왔다. 유리판 위의 핏방울은, 하필 {name}의 것과 같은 모양이었다.',
    choices: [
      { text: '감정관을 매수해 등급을 높인다', effects: { traits: { devotion: 5, ambition: 3 }, toll: 4 }, result: '아이는 한 단계 높은 계단에 섰다. 아이는 그 이유를 끝까지 몰랐다.' },
      { text: '결과를 그대로 받아들이게 둔다', hint: HINT, effects: { traits: { ambition: -5 } }, result: '아이는 울지 않았다. 대신 {name}의 손을 아주 세게 잡았다.' },
      { text: '아이의 계약체를 직접 만나러 간다', effects: { traits: { ambition: 3 }, dominance: 8 }, result: '두 계약체가 서로를 알아보았다. 오래된 사이처럼.' },
    ],
  },
  {
    id: 'm_debt_ledger',
    stage: 'midlife',
    text:
      '이름 없는 우물에서 오래된 장부 한 권이 떠올랐다. 마지막 장에 {name}의 이름이 적혀 있었다.\n\n' +
      '태어나기도 전의 날짜로.',
    choices: [
      { text: '장부를 찢어 버린다', effects: { traits: { impulse: 7 }, toll: 5 }, result: '찢긴 종이가 손등에 달라붙었다. 떼어 낸 자리에 글씨가 남았다.' },
      { text: '적힌 빚을 갚는다', hint: HINT, effects: { traits: { devotion: 5, impulse: -3 }, toll: 8 }, result: '무엇을 갚았는지는 모른다. 다만 그날 이후 잠이 깊어졌다.' },
      { text: '다른 이의 이름으로 고쳐 쓴다', effects: { traits: { cold: 5, ambition: 4 } }, result: '잉크는 금방 말랐다. 우물 바닥에서 누군가 그 이름을 불렀다.' },
    ],
  },
  {
    id: 'm_ash_uprising',
    stage: 'midlife',
    when: { rankMax: 9 },
    text: '재의 골목이 들고일어났다. 징수관을 몰아내고 계약소 문에 불을 붙였다. 사람들이 {name}의 이름을 부르며 앞장서 달라고 했다.',
    choices: [
      { text: '앞장선다', hint: HINT, effects: { traits: { impulse: 6, compassion: 3 } }, result: '사흘 동안 골목은 자유로웠다. 나흘째에 회랑의 계약체들이 내려왔다.' },
      { text: '감찰관에게 주동자 명단을 판다', effects: { traits: { ambition: 6, devotion: -4 }, affinity: 3, rank: 1, flags: ['informer_uprising'] }, result: '명단 값으로 감찰관은 {name}의 신분을 한 단계 올려 장부에 고쳐 적었다. 한 달 뒤 {name:은} 골목을 떠나 한 계단 위의 동네로 이사했다. 이사하던 날, 아래에서 올라오는 연기 냄새가 오래 따라왔다. 명단에 적힌 이름 열한 개는 다시 보이지 않았다.' },
      { text: '문을 걸어 잠근다', effects: { traits: { compassion: -3, impulse: -3 } }, result: '창틈으로 불빛만 보였다. 그게 무엇이 타는 불인지는 보지 않았다.' },
    ],
  },

  // ── 노년기
  {
    id: 'e_grandchild',
    stage: 'elder',
    when: { flags: ['has_heir'] },
    weight: 25,
    text: '손주가 태어났다. 산파가 등불을 들자, {contractor:이} 그 아이 쪽으로 고개를 돌렸다. 오래도록.',
    choices: [
      { text: '저 아이만은 건드리지 말라고 맹세를 받아 낸다', hint: HINT, effects: { traits: { devotion: 6 }, dominance: 6 }, result: '{contractor:은} 대답하지 않았다. 대답하지 않는 것도 대답이었다.' },
      { text: '"나를 더 가져가라"고 거래한다', effects: { affinity: 8, toll: 8 }, result: '{contractor:은} 만족스럽게 웃었다. 그날 밤 {name}의 손이 한 뼘 더 차가워졌다.' },
      { text: '모른 척한다', effects: { traits: { devotion: -5 } }, result: '하이델에서 태어나는 모든 아이는 계약한다. 그것뿐이다.' },
    ],
  },
  {
    id: 'e_confession',
    stage: 'elder',
    text: '평생 아무에게도 하지 않은 이야기가 하나 있었다. 이제 털어놓을 시간이 얼마 남지 않았다.',
    choices: [
      { text: '가장 가까운 사람에게 털어놓는다', hint: HINT, effects: { traits: { compassion: 5 } }, result: '그 사람은 오래 듣고, 한 마디만 했다. "알고 있었어."' },
      { text: '끝까지 묻어 둔다', effects: { traits: { suspicion: 4, compassion: -3 } }, result: '이야기는 {name:과} 함께 정산될 것이다.' },
      { text: '{contractor}에게만 말한다', effects: { affinity: 6 }, result: '{contractor:은} 처음으로 무언가를 받아 가지 않고 그냥 들어 주었다.' },
    ],
  },
  {
    id: 'e_young_one',
    stage: 'elder',
    text: '감정식을 앞둔 아이 하나가 문을 두드렸다. "계약체랑 어떻게 살아야 해요?"',
    choices: [
      { text: '있는 그대로 말해 준다', hint: HINT, effects: { traits: { compassion: 5 } }, result: '아이는 무서워했다. 그래도 끝까지 들었다.' },
      { text: '"아무것도 아끼지 마라"고 말한다', effects: { traits: { cold: 4, devotion: -3 } }, result: '아이는 고개를 끄덕였다. 그 말이 맞는지는 {name}도 몰랐다.' },
      { text: '"한마디는 꼭 아껴 둬라"고 말한다', effects: { traits: { devotion: 4 } }, result: '아이는 무슨 뜻인지 몰랐다. 언젠가 알게 될 것이다.' },
    ],
  },
  {
    id: 'e_own_record',
    stage: 'elder',
    text: '계약소가 마침내 {name}의 생애 기록 열람을 허락했다. 두꺼운 장부였다. 대부분은 {name:이} 모르는 글씨로 적혀 있었다.',
    choices: [
      { text: '처음부터 끝까지 읽는다', effects: { traits: { suspicion: 4 }, flags: ['read_own_record'] }, result: '마지막 장은 비어 있었다. 정산의 날에 채워질 것이다.' },
      { text: '불태워 달라고 한다', effects: { traits: { suspicion: -4, ambition: -3 } }, result: '감정관은 거절했다. 장부는 사람보다 오래 산다.' },
      { text: '한 줄을 고쳐 쓴다', hint: HINT, effects: { traits: { ambition: 3 }, dominance: 6 }, result: '무엇을 고쳤는지는 {name}만 안다. {contractor:은} 그 줄을 보고 아무 말도 하지 않았다.' },
    ],
  },
];
