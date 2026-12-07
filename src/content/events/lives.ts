// 삶의 결을 나누는 사건들.
//   - 가장 아끼는 것에 맞춘 "첫 대가" (무엇을 골랐는지에 따라 첫 상실이 다르다)
//   - 맞수·연인의 첫 만남 (다시 나타나기 전에 먼저 소개한다)
//   - 최하등급의 낙인 (재능이 가장 낮으면 계단이 닫힌다)
//   - 구역별 삶: 우물 / 재의 골목 / 계약소 거리 / 금빛 회랑
//   - 감정식에서 고른 길(직업)별 사건
//   - 도시가 계약체를 대하는 법: 사람들은 어떤 계약체를 반기고, 어떤 계약체를 피한다
//   - 계약체끼리의 반목: 신과 악마, 망자와 바람
import type { EventDef } from '../../engine/types';

const HINT = '이 선택은 마음에 흔적을 남긴다';

export const lives: EventDef[] = [
  // ══ 가장 아끼는 것에 맞춘 첫 대가 ══
  {
    id: 'c_first_toll_family',
    stage: 'childhood',
    forced: true,
    when: { treasure: ['family'], ageMin: 6 },
    text: '어머니는 밤마다 같은 자장가를 불렀다. 어느 날부터 {name}에게는 그 노래의 가사가 들리지 않았다. 어머니의 목소리는 그대로인데, 말만 빠져나갔다.\n\n{contractor:은} 가족의 온기 한 귀퉁이를 떼어 갔다. 아직은 귀퉁이뿐이었다. 첫 대가였다.',
    effects: { traits: { devotion: 3, cold: 2 }, toll: 4, lose: '어머니 자장가의 가사' },
  },
  {
    id: 'c_first_toll_friend',
    stage: 'childhood',
    forced: true,
    when: { treasure: ['friend'], ageMin: 6 },
    text: '단짝과 둘이서만 정한 비밀 암호가 있었다. 어느 아침, {name:은} 그것을 떠올릴 수 없었다. 친구가 암호를 속삭였을 때, 처음 듣는 말처럼 들렸다.\n\n친구는 서운한 얼굴로 돌아갔다. {contractor:은} 우정의 첫 실 한 가닥을 가져갔다. 첫 대가였다.',
    effects: { traits: { compassion: 2, suspicion: 2 }, toll: 4, lose: '친구와의 비밀 암호' },
  },
  {
    id: 'c_first_toll_memory',
    stage: 'childhood',
    forced: true,
    when: { treasure: ['memory'], ageMin: 6 },
    text: '가장 아끼던 기억은 다섯 살 생일, 아버지 어깨 위에서 본 회랑의 불빛이었다. 그날 밤 떠올리려 하자, 불빛만 남고 아버지의 얼굴이 비어 있었다.\n\n{contractor:은} 기억의 가장자리부터 갉아먹었다. 첫 대가였다.',
    effects: { traits: { suspicion: 3, cold: 2 }, toll: 4, lose: '생일 밤 아버지의 얼굴' },
  },
  {
    id: 'c_first_toll_senses',
    stage: 'childhood',
    forced: true,
    when: { treasure: ['senses'], ageMin: 6 },
    text: '장날마다 사 먹던 꿀사과가 있었다. 그날 베어 문 사과는 젖은 종이 맛이 났다. 몇 번을 다시 씹어도 마찬가지였다.\n\n{contractor:은} 세상의 맛 하나를 먼저 가져갔다. 다른 맛들은 아직 남아 있었다. 아직은. 첫 대가였다.',
    effects: { traits: { impulse: 2, cold: 3 }, toll: 4, lose: '꿀사과의 단맛' },
  },
  {
    id: 'c_first_toll_freedom',
    stage: 'childhood',
    forced: true,
    when: { treasure: ['freedom'], ageMin: 6 },
    text: '{name:은} 담장을 넘어 골목 끝까지 달려가는 걸 좋아했다. 어느 날, 담장 앞에서 발이 떨어지지 않았다. 그림자가 발목을 붙들고 있었다. "멀리 가지 마라." {contractor:이} 처음으로 명령했다.\n\n그날부터 {name:은} 혼자서는 골목 끝을 넘지 못했다. 자유의 첫 경계선이 그어졌다. 첫 대가였다.',
    effects: { traits: { ambition: 3, suspicion: 2 }, toll: 4, flags: ['leashed'], lose: '혼자서 골목 끝까지 갈 자유' },
  },
  {
    id: 'c_first_toll_name',
    stage: 'childhood',
    forced: true,
    when: { treasure: ['name'], ageMin: 6 },
    text: '누군가 {name:을} 불렀다. {name:은} 한 박자 늦게 돌아보았다. 그 이름이 자기 것이라는 걸 아주 잠깐 잊었기 때문이다.\n\n{contractor:은} 이름의 소리 한 조각을 맛보았다. 그 뒤로도 가끔, 불리는 순간 한 박자가 비었다. 첫 대가였다.',
    effects: { traits: { cold: 3, devotion: 2 }, toll: 4, lose: '이름이 불리면 곧장 알아채던 감각' },
  },

  // ══ 맞수·연인의 첫 만남 ══
  {
    id: 'n_rival_meet',
    stage: 'childhood',
    when: { ageMin: 6, notFlags: ['met_rival'] },
    weight: 22,
    text: '옆집에 {rival:이} 이사 왔다. 첫날부터 {name}보다 빨리 달리고, 높이 오르고, 큰 소리로 웃었다. 동네 아이들이 {rival}의 편에 섰다.\n\n{rival:은} 지나가며 {name}의 그림자를 밟았다. 일부러였다.',
    choices: [
      { text: '똑같이 밟아 준다', effects: { traits: { impulse: 4, ambition: 3 } }, result: '둘은 그날 해가 질 때까지 서로의 그림자를 밟았다. 그때부터 {rival:은} {name}의 맞수였다.' },
      { text: '못 본 척하고 더 빨리 달린다', effects: { traits: { ambition: 5, impulse: -2 } }, result: '다음 날 {name:은} {rival}보다 먼저 골목 끝에 닿았다. {rival:은} 이를 갈았다.' },
      { text: '그 아이의 그림자도 둘인지 본다', effects: { traits: { suspicion: 4 } }, result: '{rival}의 두 번째 그림자는 {name}의 것보다 짙었다. {contractor:이} 낮게 으르렁거렸다.' },
    ],
  },
  {
    id: 'n_love_meet',
    stage: 'youngAdult',
    when: { notFlags: ['met_love'] },
    weight: 30,
    text: '비 오는 장날, 처마 밑에서 {love:과} 나란히 비를 피했다. {love:은} {name}의 그림자 둘을 보고도 눈을 피하지 않았다. 그런 사람은 처음이었다.\n\n"당신 쪽 그림자, 비를 싫어하나 봐요." {love:이} 웃었다.',
    choices: [
      { text: '같이 비를 맞으며 걷자고 한다', hint: HINT, effects: { traits: { impulse: 4, devotion: 3 }, flags: ['lover'] }, result: '둘은 흠뻑 젖어 골목을 걸었다. {contractor:은} 투덜거렸지만, 떠나지 않았다.' },
      { text: '이름만 묻고 헤어진다', effects: { traits: { suspicion: 2, compassion: 2 } }, result: '{love}. 그 이름을 그날 밤 세 번 되뇌었다.' },
      { text: '계약체 이야기를 꺼내 시험해 본다', effects: { traits: { suspicion: 4 }, affinity: 3 }, result: '{love:은} 끝까지 들었다. 그리고 말했다. "그래서요? 저도 둘인걸요."' },
    ],
  },

  // ══ 최하등급의 낙인 ══
  {
    id: 'y_lowest_brand',
    stage: 'youth',
    forced: true,
    when: { flags: ['appraised'], gradeMax: 1, notFlags: ['branded'] },
    text: '감정관은 {name}의 손목 안쪽에 달군 인장을 눌렀다. 최하등급의 표식, 검은 동그라미 하나. 장내가 조용해졌다.\n\n그날부터 계약소의 문은 {name}에게 열리지 않았다. 혼담과 일자리가 하나씩 끊겼고, 사람들은 그 표식을 보고 길을 비켜 갔다. 계약을 제대로 치르지 못할 자라는 뜻이었다.',
    choices: [
      { text: '긴소매로 표식을 가린다', effects: { traits: { suspicion: 5, cold: 2 }, rank: -1, toll: 4, flags: ['branded', 'brand_hidden'] }, result: '여름에도 긴소매를 입었다. 들키는 날이면 모든 것이 처음부터였다.' },
      { text: '표식을 드러내고 가장 낮은 일을 받는다', hint: HINT, effects: { traits: { devotion: 4, ambition: -3 }, rank: -1, flags: ['branded'] }, result: '우물 사다리를 오르내리는 일이 주어졌다. 하루 품삯은 빵 두 개였다. 그래도 거짓말은 하지 않아도 됐다.' },
      { text: '감정관의 얼굴에 침을 뱉는다', effects: { traits: { impulse: 6, compassion: -2 }, rank: -2, toll: 6, flags: ['branded', 'brand_rebel'] }, result: '사흘을 갇혀 있었다. 나올 때 표식 옆에 줄 하나가 더 그어져 있었다. 반항자의 표시였다.' },
    ],
  },
  {
    id: 'ya_brand_refused',
    stage: ['youngAdult', 'midlife'],
    when: { flags: ['branded'] },
    weight: 26,
    text: '일자리를 구하러 간 공방에서, 주인은 {name}의 손목부터 살폈다. 검은 동그라미를 보자 웃음이 사라졌다. "최하등급은 계약체가 일을 망쳐. 다른 데 알아봐."\n\n같은 말을 이번 달에만 일곱 번 들었다.',
    choices: [
      { text: '절반 품삯이라도 일하게 해 달라고 빈다', effects: { traits: { devotion: 3, ambition: -3 }, toll: 3 }, result: '주인은 마지못해 끄덕였다. 같은 일을 하는 옆 사람은 두 배를 받았다.' },
      { text: '표식을 문지르는 약을 사러 간다', effects: { traits: { ambition: 4, suspicion: 2 }, toll: 6 }, result: '약은 살갗을 벗겨 냈지만 표식은 지우지 못했다. 장사꾼은 이미 사라진 뒤였다.' },
      { text: '표식 있는 자들끼리 일을 꾸린다', hint: HINT, effects: { traits: { compassion: 4, impulse: 3 }, flags: ['brand_guild'] }, result: '우물가 창고 하나를 빌렸다. 표식이 있는 자들이 하나둘 모였다. 아무도 서로의 손목을 보지 않았다.' },
    ],
  },

  // ══ 구역별 삶 ══
  {
    id: 'd_well_flood',
    stage: ['childhood', 'youth'],
    when: { district: ['well'] },
    weight: 20,
    text: '큰비가 사흘째 그치지 않았다. 빗물이 계단을 타고 우물 밑으로 쏟아져 내렸다. 맨 아래 칸에 사는 집들부터 물에 잠기기 시작했다.\n\n위층의 문들은 모두 닫혀 있었다.',
    choices: [
      { text: '아래 칸의 아이들을 업어 올린다', hint: HINT, effects: { traits: { compassion: 6, impulse: 3 }, toll: 4 }, result: '네 번째로 내려갔을 때 물이 목까지 찼다. {contractor:이} 처음으로 {name:을} 물 밖으로 끌어냈다.' },
      { text: '우리 집 살림부터 위로 옮긴다', effects: { traits: { devotion: 4, compassion: -2 } }, result: '항아리 두 개와 이불 한 채를 건졌다. 아래 칸에서 들리던 소리는 새벽에 그쳤다.' },
      { text: '위층 문을 두드려 열게 만든다', effects: { traits: { impulse: 5, ambition: 3 }, flags: ['well_voice'] }, result: '문 하나가 열렸다. 그 집 사람들은 다음 날부터 {name}에게 인사를 하지 않았다. 그래도 아이 여섯이 살았다.' },
    ],
  },
  {
    id: 'd_well_number',
    stage: ['youth', 'youngAdult'],
    when: { district: ['well'] },
    weight: 18,
    text: '계약소의 장부에 {name}의 이름은 없었다. 대신 숫자가 적혀 있었다. 우물에서 태어난 아이는 이름 대신 번호로 등록된다.\n\n번호를 이름으로 고쳐 달라는 청원서는 은화 세 닢이었다. 일 년 치 품삯이었다.',
    choices: [
      { text: '일 년을 굶어서라도 이름을 산다', effects: { traits: { ambition: 5, devotion: 2 }, toll: 6, flags: ['bought_name'] }, result: '장부에 처음으로 {name:이라는} 글자가 적혔다. 서기는 철자를 두 번 틀렸다.' },
      { text: '번호로 산다. 이름은 우리끼리 부르면 된다', hint: HINT, effects: { traits: { devotion: 4, cold: 2 } }, result: '우물 사람들은 서로를 이름으로 불렀다. 장부가 무엇이라 적든.' },
      { text: '남의 이름을 훔쳐 등록한다', effects: { traits: { cold: 4, suspicion: 3 }, rank: 1, flags: ['stolen_name'] }, result: '죽은 사다리꾼의 이름이었다. 그 이름으로 한 칸 위 동네에 방을 얻었다. 밤마다 그 이름이 무거웠다.' },
    ],
  },
  {
    id: 'd_ash_chimney',
    stage: ['childhood', 'youth'],
    when: { district: ['ash'], ageMin: 10 }, // "열 살이 되자"
    weight: 20,
    text: '열 살이 되자 굴뚝 청소 일이 주어졌다. 좁은 굴뚝을 기어오르다 보면 위쪽 동네의 굴뚝과 이어진 곳이 있었다. 거기서는 고기 굽는 냄새가 났다.\n\n작업반장은 위쪽 굴뚝에 들어가면 손을 자른다고 했다.',
    choices: [
      { text: '위쪽 굴뚝으로 기어가 본다', effects: { traits: { impulse: 5, ambition: 4 }, toll: 3 }, result: '회랑 사람의 부엌이 내려다보였다. 식탁 위의 음식을 처음 보았다. 그날부터 아래의 음식이 맛이 없었다.' },
      { text: '시킨 일만 하고 내려온다', effects: { traits: { devotion: 3, impulse: -3 } }, result: '하루 품삯은 그을음 묻은 동전 하나였다. 어머니는 그 동전을 부적처럼 모았다.' },
      { text: '굴뚝 속에서 길을 잃은 아이를 찾는다', hint: HINT, effects: { traits: { compassion: 6 }, flags: ['chimney_saved'] }, result: '사흘째 실종된 아이였다. 굴뚝 속에서 꺼냈을 때 그 아이의 그림자는 하나뿐이었다. 계약체가 먼저 도망친 것이다.' },
    ],
  },
  {
    id: 'd_ash_market',
    stage: ['youngAdult', 'midlife'],
    when: { district: ['ash'] },
    weight: 16,
    text: '잿물 시장에서 계약체를 잠깐 빌려주는 장사가 성행했다. 남의 계약체를 하루 빌리면 무거운 짐도 들고 위험한 일도 했다. 대신 그 하루 치 대가는 빌린 사람이 치렀다.\n\n중개인이 {name}에게 다가왔다. "네 그림자, 하루 빌려줄 생각 없나?"',
    choices: [
      { text: '빌려준다. 돈이 필요하다', effects: { traits: { ambition: 4, cold: 3 }, affinity: -6, toll: 4 }, result: '하루 뒤 돌아온 {contractor:은} 한동안 말을 하지 않았다. 무엇을 하고 왔는지는 묻지 않았다.' },
      { text: '거절한다', effects: { traits: { devotion: 3, suspicion: 2 }, affinity: 5 }, result: '{contractor:은} 그날 밤 조금 더 가까이 누웠다.' },
      { text: '중개인을 계약소에 고발한다', effects: { traits: { suspicion: 4, ambition: 3 } }, result: '중개인은 사라졌다. 다음 주에 같은 자리에 다른 중개인이 서 있었다. 계약소에 돈을 내는 쪽이었다.' },
    ],
  },
  {
    id: 'd_registry_ledger',
    stage: ['youth', 'youngAdult'],
    when: { district: ['registry'] },
    weight: 18,
    text: '계약소 거리의 아이들은 글보다 장부를 먼저 배운다. 아버지가 집에 가져온 장부 한 권에서, {name:은} 우물 사람 하나의 대가가 두 번 적혀 있는 것을 발견했다.\n\n누군가 같은 대가를 두 번 가져가고 있었다.',
    choices: [
      { text: '아버지에게 말한다', effects: { traits: { devotion: 3, suspicion: 3 } }, result: '아버지는 장부를 덮고 말했다. "우리가 고치면 우리가 사라진다." 그 줄은 그대로 남았다.' },
      { text: '몰래 한 줄을 지운다', hint: HINT, effects: { traits: { compassion: 5, impulse: 3 }, toll: 4, flags: ['erased_line'] }, result: '잉크를 긁어낸 자리가 거칠었다. 어딘가의 누군가가 그날 밤, 이유도 모른 채 조금 가벼워졌다.' },
      { text: '그 오류를 약점으로 쥐고 있는다', effects: { traits: { cold: 4, ambition: 4 }, flags: ['ledger_leverage'] }, result: '그 장부를 쓴 서기의 이름을 외워 두었다. 언젠가 쓸모가 있을 것이다.' },
    ],
  },
  {
    id: 'd_registry_audit',
    stage: ['midlife'],
    when: { district: ['registry'] },
    weight: 14,
    text: '회랑에서 내려온 감사관이 계약소 거리 전체의 장부를 뒤졌다. 누군가 한 명은 책임을 져야 했다. 감사관은 그 한 명을 고르는 일을 {name}에게 맡겼다.\n\n"네가 고르지 않으면, 내가 너를 고른다."',
    choices: [
      { text: '가장 힘없는 하급 서기를 지목한다', effects: { traits: { cold: 6, compassion: -4 }, rank: 1 }, result: '그 서기는 우물로 내려갔다. {name}의 책상은 그의 자리로 옮겨졌다. 창가 자리였다.' },
      { text: '진짜 장부를 조작한 상관을 지목한다', hint: HINT, effects: { traits: { suspicion: 5, devotion: 3 }, toll: 6, flags: ['noble_enemy'] }, result: '상관은 끌려갔다. 그러나 그 상관을 비호하던 가문이 있었다. 그 가문의 이름을 {name:은} 오래 기억하게 된다.' },
      { text: '자신이 책임을 진다', effects: { traits: { devotion: 6, ambition: -4 }, rank: -1, toll: 4 }, result: '{name:은} 한 계단 내려갔다. 거리의 서기들은 그 뒤로 {name}에게 고개를 숙였다. 아무도 이유를 말하지 않았다.' },
    ],
  },
  {
    id: 'd_gilded_feast',
    stage: ['youth', 'youngAdult'],
    when: { district: ['gilded'] },
    weight: 18,
    text: '회랑의 연회에서 귀족들은 계약체를 경주시켰다. 등급 높은 계약체끼리 그림자를 맞붙여, 먼저 흩어지는 쪽이 지는 놀이였다. 진 쪽 계약자는 대가를 대신 치렀다.\n\n가문의 어른이 {name:을} 앞으로 밀었다. "우리 가문의 그림자를 보여 줘라."',
    choices: [
      { text: '경주에 나간다', when: { gradeMin: 4 }, effects: { traits: { ambition: 5, impulse: 3 }, toll: 4 }, result: '{contractor:은} 상대의 그림자를 찢어 놓았다. 진 쪽의 아이가 그날 밤 무엇을 잃었는지는 아무도 말하지 않았다. 가문은 기뻐했다.' },
      { text: '경주에 나간다', when: { gradeMax: 3 }, effects: { traits: { ambition: 3, impulse: 3 }, toll: 10, rank: -1, flags: ['gilded_shamed'] }, result: '{contractor:은} 세 걸음도 버티지 못하고 흩어졌다. 등급표대로였다. 진 쪽의 대가는 {name:이} 치렀고, 가문 어른은 연회가 끝날 때까지 {name:을} 쳐다보지 않았다.' },
      { text: '경주 전날 밤, 상대 가문의 하인을 매수해 약점을 캐낸다', when: { gradeMax: 3, any: [{ tierMin: { suspicion: 2 } }, { tierMin: { ambition: 2 } }, { tierMin: { cold: 2 } }] }, effects: { traits: { suspicion: 5, cold: 4 }, toll: 6, flags: ['won_by_wit', 'bribed_servant'] }, result: '상대의 계약체는 종소리를 싫어했다. 경주가 시작되자 연회장 종탑이 울렸고, 그 그림자는 제풀에 흩어졌다. 등급표를 뒤집은 것은 재능이 아니라 하룻밤의 발품이었다. 그 하인이 언제까지 입을 다물지는 알 수 없었다.' },
      { text: '"그림자는 놀이 도구가 아닙니다."', hint: HINT, effects: { traits: { compassion: 5, devotion: -2 }, affinity: 4, flags: ['gilded_outcast'] }, result: '연회장이 조용해졌다. 그날 이후 연회 초대장이 오지 않았다. {contractor:은} 묘하게 만족스러워했다.' },
      { text: '져 주고, 진 쪽의 대가를 대신 치른다', effects: { traits: { devotion: 4, cold: 2 }, toll: 8, affinity: 3 }, result: '모두가 비웃었다. 상대 가문의 아이만은 웃지 않았다. 몇 년 뒤, 그 아이가 의회에서 {name}의 편에 섰다.' },
    ],
  },
  {
    id: 'd_gilded_purge',
    stage: ['youngAdult', 'midlife'],
    when: { district: ['gilded'] },
    weight: 14,
    text: '의회 표결 하루 전, 반대파 가문의 계약자 셋이 한꺼번에 "정산"되었다. 대가가 갑자기 차오른 것이다. 누군가 그들의 장부에 숫자를 더 적어 넣은 게 분명했다.\n\n다음 차례로 정산될 이름들이 적힌 명단이 {name}의 책상 위에 놓여 있었다. 맨 위에 {name}의 이름이 있었다.',
    choices: [
      { text: '먼저 표를 돌린다', effects: { traits: { cold: 5, ambition: 4 }, rank: 1 }, result: '표결은 만장일치였다. {name}의 이름은 명단에서 지워졌다. 명단에는 다른 이름이 대신 적혔다.' },
      { text: '명단을 반대파에게 흘린다', effects: { traits: { suspicion: 5, impulse: 3 }, toll: 4, flags: ['court_spy'] }, result: '반대파는 살았다. 누가 흘렸는지 찾는 일이 시작되었다. {name:은} 그날부터 잠을 설쳤다.' },
      { text: '회랑을 떠날 준비를 한다', effects: { traits: { suspicion: 4, ambition: -4 }, rank: -2 }, result: '재산 절반을 두고 내려왔다. 계약소 거리의 작은 방에서, 처음으로 아침까지 잤다.' },
    ],
  },

  // ══ 감정식에서 고른 길(직업)별 ══
  {
    id: 'j_registry_first',
    stage: 'youngAdult',
    when: { flags: ['path_registry'] },
    weight: 22,
    text: '견습 감정관의 첫 업무는 우물 사람들의 대가를 장부에 옮겨 적는 일이었다. 한 줄 한 줄이 누군가의 기억, 감각, 이름이었다.\n\n선배 감정관이 말했다. "숫자로만 봐. 그래야 오래 버틴다."',
    choices: [
      { text: '숫자로만 본다', effects: { traits: { cold: 5, compassion: -3 }, rank: 1 }, result: '석 달 만에 가장 빠른 필경사가 되었다. 그 대신 꿈에서도 숫자만 보았다.' },
      { text: '한 줄마다 그 사람의 이름을 소리 내어 읽는다', hint: HINT, effects: { traits: { compassion: 5, devotion: 2 } }, result: '일은 느렸다. 선배는 혀를 찼다. 그래도 {name:은} 그 이름들을 하나도 잊지 않았다.' },
      { text: '대가가 지나치게 적힌 줄을 표시해 둔다', effects: { traits: { suspicion: 5 }, flags: ['ledger_leverage'] }, result: '표시가 붙은 줄은 마흔 개였다. 모두 같은 서기의 글씨였다.' },
    ],
  },
  {
    id: 'j_alley_turf',
    stage: 'youngAdult',
    when: { flags: ['path_alley'] },
    weight: 22,
    text: '골목에서 살 길을 찾은 지 몇 해, {name}에게도 따르는 아이들이 생겼다. 그러자 옆 골목의 우두머리가 사람을 보냈다. "이 골목의 몫을 내놓든가, 골목을 내놓든가."',
    choices: [
      { text: '계약체를 앞세워 맞선다', effects: { traits: { impulse: 6, ambition: 3 }, toll: 4, flags: ['crime_lord'] }, result: '그날 밤 옆 골목의 그림자들이 물러났다. 다음 날부터 두 골목이 {name}의 것이었다.' },
      { text: '몫을 내고 아이들을 지킨다', effects: { traits: { devotion: 4, ambition: -3 } }, result: '번 것의 절반이 넘어갔다. 그래도 아무도 다치지 않았다.' },
      { text: '우두머리와 손잡고 더 위를 노린다', effects: { traits: { ambition: 5, cold: 3 }, rank: 1 }, result: '둘은 함께 징수관 하나를 매수했다. {name}의 이름이 계약소의 장부에 처음 올랐다. 좋은 쪽으로는 아니었다.' },
    ],
  },
  {
    id: 'j_academy_duel',
    stage: 'youngAdult',
    when: { flags: ['path_academy'] },
    weight: 22,
    text: '사관학교 졸업 시험은 계약체끼리의 실전이었다. 상대는 평민 출신 장학생이었다. 그 아이가 이기면 회랑에 남고, 지면 우물로 돌아간다고 했다.\n\n교관이 귓속말을 했다. "봐주면 네 가문 체면이 깎인다."',
    choices: [
      { text: '전력으로 이긴다', when: { gradeMin: 4 }, effects: { traits: { ambition: 5, cold: 3 }, rank: 1 }, result: '상대는 그날 짐을 쌌다. 졸업식에서 {name:은} 맨 앞줄에 섰다.' },
      { text: '전력으로 맞선다', when: { gradeMax: 3 }, effects: { traits: { ambition: 3, devotion: 2 }, rank: -1 }, result: '장학생의 계약체는 {name}의 것보다 두 계단 위였다. 한 합 만에 승부가 났다. 졸업장은 나왔지만, 회랑의 어느 부대도 {name:을} 데려가려 하지 않았다.' },
      { text: '석 달 동안 상대의 시합 기록을 외워, 빈틈 하나만 노린다', when: { gradeMax: 3, any: [{ tierMin: { suspicion: 2 } }, { tierMin: { ambition: 2 } }, { tierMin: { cold: 2 } }] }, effects: { traits: { ambition: 5, cold: 3 }, toll: 4, rank: 1, flags: ['won_by_wit'] }, result: '상대는 늘 왼쪽으로 먼저 움직였다. 석 달 동안 그것 하나만 연습했다. 시합은 일 분도 걸리지 않았다. 교관들은 등급표를 다시 들여다보았다. 이긴 것은 {contractor:이} 아니라 {name}의 노트였다.' },
      { text: '지는 척한다', when: { gradeMin: 4 }, hint: HINT, effects: { traits: { compassion: 5, ambition: -3 }, flags: ['owed_favor'] }, result: '가문은 {name:을} 한 달 동안 집에 들이지 않았다. 그 장학생은 훗날 기사단장이 되었다. 그는 빚을 잊지 않았다.' },
      { text: '시험 자체를 거부한다', effects: { traits: { impulse: 5, suspicion: 3 }, rank: -1 }, result: '둘 다 낙제했다. 둘은 같은 날 회랑을 떠났고, 골목 끝 술집에서 처음으로 이름을 주고받았다.' },
    ],
  },
  {
    id: 'j_court_marriage',
    stage: 'youngAdult',
    when: { flags: ['path_court'] },
    weight: 22,
    text: '가문은 {name}의 혼처를 정했다. 상대 가문의 계약체 등급이 높다는 것, 그것이 이유의 전부였다. 얼굴은 혼례 날 처음 보게 된다고 했다.',
    choices: [
      { text: '가문의 뜻을 따른다', effects: { traits: { ambition: 4, cold: 4 }, rank: 1, flags: ['partner'] }, result: '혼례 날, 상대의 손은 차가웠다. 둘의 계약체가 서로를 오래 노려보았다. 그것이 첫 대화였다.' },
      { text: '혼처를 다른 가문과 저울질해 값을 올린다', effects: { traits: { suspicion: 4, ambition: 4 } }, result: '세 가문이 경쟁했다. {name}의 값은 두 배가 되었다. 결혼은 거래였고, {name:은} 거래를 잘했다.' },
      { text: '혼례 전날 밤 회랑을 빠져나간다', hint: HINT, effects: { traits: { impulse: 6, devotion: -3 }, rank: -2, flags: ['eloped'] }, result: '가문은 {name}의 이름을 족보에서 지웠다. 계단 아래의 공기는 생각보다 달았다.' },
    ],
  },
  {
    id: 'j_family_debt',
    stage: 'youngAdult',
    when: { flags: ['path_family'] },
    weight: 22,
    text: '가족 곁에 남은 지 몇 해, 아버지가 쓰러졌다. 아버지의 계약체가 남은 대가를 한꺼번에 가져가려 하고 있었다. 계약체끼리는 대가를 나누어 질 수 있다고, 늙은 감정관이 말했다.',
    choices: [
      { text: '아버지의 대가를 나누어 진다', hint: HINT, effects: { traits: { devotion: 6, compassion: 3 }, toll: 10 }, result: '아버지는 일어났다. {name}의 머리카락이 한 줌 하얗게 셌다. {contractor:은} 투덜거리면서도 그 대가를 받아 냈다.' },
      { text: '아버지를 보내 드린다', effects: { traits: { cold: 4, devotion: -2 } }, result: '장례는 짧았다. 아버지의 그림자는 관 옆에 오래 서 있다가, 다음 아이를 찾아 떠났다.' },
      { text: '아버지의 계약체와 직접 거래한다', effects: { traits: { ambition: 4, suspicion: 3 }, affinity: -4, toll: 5 }, result: '두 계약체가 밤새 무언가를 주고받았다. 아침에 아버지는 눈을 떴다. 대신 {name}의 {contractor:이} 낯선 말투를 쓰기 시작했다.' },
    ],
  },

  // ══ 도시가 계약체를 대하는 법 (반기는 계약체, 피하는 계약체) ══
  {
    id: 's_god_favored',
    stage: ['youth', 'youngAdult'],
    when: { kind: ['godRemnant'] },
    weight: 18,
    text: '하이델 사람들은 신의 잔재와 계약한 아이를 "축복받은 아이"라고 불렀다. 혼담이 줄을 이었고, 신전은 {name:을} 장차 사제로 데려가겠다고 했다. 같은 골목의 악마 계약자 아이는 같은 날 혼담을 거절당했다.\n\n신전의 노사제가 물었다. "너는 무엇을 위해 그 축복을 쓰겠느냐."',
    choices: [
      { text: '신전으로 들어간다', effects: { traits: { devotion: 5, suspicion: -3 }, rank: 1, flags: ['temple_built'] }, result: '흰 옷을 입었다. 사람들이 {name}의 발밑에 엎드렸다. {contractor:은} 그 광경을 오래 바라보았다.' },
      { text: '그 악마 계약자 아이의 편을 든다', hint: HINT, effects: { traits: { compassion: 5, devotion: -2 }, affinity: -4 }, result: '"축복받은 아이"가 악마의 아이 손을 잡고 걸었다. 다음 날 혼담 몇 개가 조용히 거두어졌다.' },
      { text: '축복을 값으로 매긴다', effects: { traits: { ambition: 5, cold: 3 }, rank: 1 }, result: '가장 높은 값을 부른 가문으로 혼담이 정해졌다. 축복에도 값이 있었다.' },
    ],
  },
  {
    id: 's_demon_shunned',
    stage: ['youth', 'youngAdult'],
    when: { kind: ['demon'] },
    weight: 18,
    text: '악마와 계약한 아이에게는 딸을 주지 않는다. 하이델의 오래된 말이었다. {name}에게 들어왔던 혼담이 하나씩 거두어졌다. 이유는 아무도 말하지 않았지만, 모두가 알았다.\n\n{contractor:이} 웃었다. "사람들은 거래를 싫어하는 척하지. 다들 하면서."',
    choices: [
      { text: '악마의 방식대로, 상대 집안과 거래를 튼다', effects: { traits: { ambition: 5, cold: 3 }, affinity: 6 }, result: '상대 집안의 빚 문서를 사들였다. 다음 주, 그 집안은 먼저 혼담을 청해 왔다. 사랑은 없었다. 계약은 있었다.' },
      { text: '같은 처지의 사람들과 어울린다', hint: HINT, effects: { traits: { compassion: 4, devotion: 3 } }, result: '악마 계약자, 아귀의 계약자, 표식 있는 자. 기피받는 그림자들끼리 모인 술집은 생각보다 따뜻했다.' },
      { text: '계약체를 숨기고 다닌다', effects: { traits: { suspicion: 5 }, affinity: -6 }, result: '그림자 하나를 발밑에 꾹 눌러 감췄다. {contractor:은} 며칠 동안 말을 걸지 않았다.' },
    ],
  },
  {
    id: 's_wraith_shunned',
    stage: ['youth', 'youngAdult', 'midlife'],
    when: { kind: ['wraith'] },
    weight: 16,
    text: '망령이 붙은 집에는 초상이 잦다고들 했다. 이웃집에 상이 나자, 사람들은 {name}의 집 앞에 소금을 뿌렸다. 집주인은 다음 달까지 방을 비우라고 했다.',
    choices: [
      { text: '조문을 간다', hint: HINT, effects: { traits: { compassion: 4, devotion: 3 } }, result: '상주는 {name:을} 막지 않았다. {contractor:은} 관 옆에서 죽은 이의 마지막 말을 들려주었다. 상주는 그날 처음 울었다.' },
      { text: '소금을 뿌린 자들의 집 앞에 서서 기다린다', effects: { traits: { impulse: 4, suspicion: 3 }, affinity: 5 }, result: '밤새 서 있었다. 그 집 사람들은 그 뒤로 문을 열지 못했다. 망령은 그 밤을 즐거워했다.' },
      { text: '말없이 이사한다', effects: { traits: { cold: 3, devotion: -2 }, rank: -1 }, result: '한 칸 아래 동네로 내려갔다. 거기 사람들은 망령을 무서워할 여유가 없었다.' },
    ],
  },
  {
    id: 's_spirit_conscript',
    stage: ['youth', 'youngAdult'],
    when: { kind: ['spirit'], ageMin: 17 }, // 징집은 열일곱부터
    weight: 16,
    text: '회랑이 정령 계약자를 징집했다. 바람을 부리는 자는 전장에서도, 공사장에서도 쓸모가 있었다. 징병관은 명단에 {name}의 이름을 적으며 말했다. "정령 붙은 놈들은 몸이 튼튼하지. 다른 데 쓸 데도 없고."',
    choices: [
      { text: '징집에 응한다', effects: { traits: { devotion: 3, impulse: 3 }, rank: 1, flags: ['vanguard'] }, result: '삼 년을 국경에서 보냈다. 돌아왔을 때 {name}의 이름 앞에는 계급이 붙어 있었다.' },
      { text: '바람에 섞여 도망친다', effects: { traits: { impulse: 6, suspicion: 2 }, affinity: 6, flags: ['deserter'] }, result: '정령은 신이 나서 {name:을} 지붕 위로 날라 주었다. 그날부터 {name:은} 수배자였다.' },
      { text: '대신 갈 사람을 산다', effects: { traits: { cold: 5, ambition: 3 }, toll: 3 }, result: '우물의 소년 하나가 {name}의 이름으로 떠났다. 소년은 돌아오지 않았다.' },
    ],
  },
  {
    id: 's_hungry_feared',
    stage: ['childhood', 'youth', 'youngAdult'],
    when: { kind: ['hungry'] },
    weight: 16,
    text: '아귀와 계약한 아이가 있는 집은 개도 들이지 않는다. 그 집 개는 반드시 사라지니까. 골목 사람들은 {name}의 집 문에 빗장을 하나 더 달아 주었다. 바깥쪽에.',
    choices: [
      { text: '빗장을 부순다', effects: { traits: { impulse: 5, cold: 3 }, affinity: 5 }, result: '빗장은 아침에 사라졌다. 부순 것이 아니었다. 먹힌 자국이 있었다.' },
      { text: '아귀에게 먹지 말라고 가르친다', hint: HINT, effects: { traits: { devotion: 5, compassion: 3 }, dominance: 6 }, result: '그날 밤 {contractor:은} 처음으로 무언가를 참았다. 이빨 가는 소리가 새벽까지 들렸다.' },
      { text: '아무도 없는 우물가로 거처를 옮긴다', effects: { traits: { suspicion: 4 }, rank: -1 }, result: '우물가에는 개도, 이웃도 없었다. {contractor:은} 그곳이 마음에 든다고 했다. 먹을 게 없어서.' },
    ],
  },

  // ══ 계약체끼리의 반목 ══
  {
    id: 'f_god_demon_feud',
    stage: ['youngAdult', 'midlife'],
    when: { kind: ['godRemnant', 'demon'] },
    weight: 14,
    text: '신의 잔재와 악마는 천 년 동안 서로를 혐오했다. 하나는 숭배를 원하고, 하나는 거래를 원한다. 시장 한복판에서 {name}의 그림자와 맞은편 사람의 그림자가 동시에 곤두섰다. 상대의 계약체는 {name}의 것과 정반대였다.',
    choices: [
      { text: '그림자끼리 싸우게 둔다', effects: { traits: { impulse: 5, ambition: 3 }, affinity: 6, toll: 5 }, result: '시장의 등불이 모두 꺼졌다. 불이 다시 켜졌을 때, 상대는 무릎을 꿇고 있었다. {contractor:은} 오랫동안 웃었다.' },
      { text: '상대와 눈을 맞추고 먼저 물러선다', hint: HINT, effects: { traits: { compassion: 3, suspicion: 2, impulse: -3 }, affinity: -5 }, result: '두 사람은 동시에 물러섰다. 그림자들만 끝까지 서로를 노려보았다.' },
      { text: '상대에게 술 한잔을 청한다', effects: { traits: { devotion: 3, suspicion: -2 }, flags: ['feud_friend'] }, result: '두 계약체는 밤새 서로를 저주했다. 두 사람은 밤새 웃었다. 하이델에서 가장 이상한 우정이 시작되었다.' },
    ],
  },
  {
    id: 'f_wraith_spirit_feud',
    stage: ['youngAdult', 'midlife'],
    when: { kind: ['wraith', 'spirit'] },
    weight: 14,
    text: '망령은 머무르려 하고, 정령은 흘러가려 한다. 그래서 둘은 서로를 견디지 못한다. 새로 이사 온 이웃의 계약체가 {name}의 것과 맞지 않았다. 밤마다 벽 너머에서 바람과 한숨이 부딪쳤다.',
    choices: [
      { text: '이웃을 내쫓는다', effects: { traits: { cold: 4, ambition: 3 }, affinity: 5 }, result: '한 달 뒤 이웃이 떠났다. 벽 너머는 조용해졌다. {contractor:은} 그 조용함을 오래 즐겼다.' },
      { text: '두 계약체를 화해시켜 본다', hint: HINT, effects: { traits: { compassion: 4, devotion: 3 }, dominance: 5 }, result: '실패했다. 그러나 두 집 사람은 친구가 되었다. 계약체가 싸우는 동안 사람끼리는 차를 마셨다.' },
      { text: '내가 이사한다', effects: { traits: { suspicion: 3, devotion: -2 } }, result: '이삿짐을 싸는 동안 벽 너머의 바람이 조용했다. 이긴 쪽은 저쪽이었다.' },
    ],
  },
];
