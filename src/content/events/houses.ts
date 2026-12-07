// 가문의 내력이 실제로 일어나는 사건들. 가문 설명(families.ts의 desc·role)에 적힌 것은 게임 안에서도 이어진다.
//   한 가문당 하나씩, 그 가문에서 태어났을 때만 (Condition.family).
//   고린 가는 포식자 길드와 엮인다 (ya_factions의 복수 선택지, fp_2의 조상 계약체).
import type { EventDef } from '../../engine/types';

const HINT = '이 선택은 마음에 흔적을 남긴다';

export const houses: EventDef[] = [
  // ══ 금빛 회랑 ══
  {
    id: 'h_velua_three',
    stage: ['youth', 'youngAdult'],
    when: { family: ['velua'] },
    weight: 40,
    text: '벨루아 왕가의 아이는 숫자를 세는 법부터 배운다. 왕좌까지 남은 사람의 수. 오늘 아침, 그 숫자가 셋에서 둘로 줄었다. 사냥터에서 떨어진 사촌이었다.\n\n장례식장에서 모두가 서로의 얼굴을 살폈다. 누가 다음 숫자를 줄일 것인가. 몇몇의 시선이 {name}에게 머물렀다.',
    choices: [
      { text: '남은 둘에게 충성을 맹세한다', hint: HINT, effects: { traits: { devotion: 5, ambition: -4 }, flags: ['velua_loyal'] }, result: '맹세는 받아들여졌다. 의심도 함께 거둬졌다. 다만 그날부터 {name}의 이름은 숫자에서 빠졌다. 왕좌에서 한 걸음 멀어졌고, 칼끝에서도 한 걸음 멀어졌다.' },
      { text: '조용히 숫자를 센다', effects: { traits: { ambition: 6, suspicion: 4 }, flags: ['velua_counting'] }, result: '둘. {name:은} 그 숫자를 매일 밤 되뇌었다. {contractor:이} 속삭였다. "숫자는 저절로 줄기도 한다. 기다리면."' },
      { text: '왕가의 이름을 버리고 회랑을 내려간다', effects: { traits: { impulse: 5, compassion: 3 }, rank: -3 }, result: '벨루아라는 이름을 내려놓자, 아무도 {name:을} 쳐다보지 않았다. 처음으로 아무도 자기를 세지 않는 거리를 걸었다.' },
    ],
  },
  {
    id: 'h_aurel_grade',
    stage: ['youth'],
    when: { family: ['aurel'], flags: ['appraised'] },
    weight: 50,
    text: '아우렐 가의 저녁 식탁. 삼 대째 특등급을 낸 집안의 할아버지가 감정 결과를 물었다. 회랑의 첫 계단에 새겨진 이름이 이 집안의 것이었다. 그 이름을 이을 수 있느냐는 질문이었다.\n\n{name}의 감정 결과는 {grade}.',
    choices: [
      { text: '등급을 그대로 말한다', hint: HINT, effects: { traits: { devotion: 3, suspicion: 2 }, toll: 3 }, result: '할아버지는 오래 침묵했다. 특등급이 아니라면, 기대는 실망이 되고 실망은 냉대가 된다. 그것이 아우렐 가의 방식이었다. 등급이 높았다면 그 침묵은 자랑이었을 것이다.' },
      { text: '등급을 부풀려 말한다', effects: { traits: { ambition: 5, cold: 3 }, flags: ['grade_boast'] }, result: '할아버지가 고개를 끄덕였다. 거짓말은 식탁 위에서 조용히 자리를 잡았다. 언젠가 그 자리값을 치러야 한다는 것을, {name:은} 알았다.' },
      { text: '"등급이 사람을 정하지는 않습니다."', effects: { traits: { impulse: 5, compassion: 3 }, rank: -1 }, result: '식탁이 얼어붙었다. 그 말은 아우렐 가에서 백 년 동안 아무도 하지 않은 말이었다. {name}의 자리는 식탁 끝으로 밀려났다.' },
    ],
  },
  {
    id: 'h_vesmar_chair',
    stage: ['youth', 'youngAdult'],
    when: { family: ['vesmar'] },
    weight: 40,
    text: '베스마르 가의 저녁 식탁에는 늘 빈자리가 하나 있었다. 등급이 높은 형제가 다른 가문에 팔려 간 자리였다. 혼인이라 불렀지만 모두가 거래인 줄 알았다.\n\n오늘 어머니가 {name}의 접시 옆에 혼약서를 내려놓았다. 상대 가문은 {name}의 등급에 값을 매겨 왔다.',
    choices: [
      { text: '혼약서에 서명한다', effects: { traits: { cold: 4, ambition: 4, devotion: -3 }, rank: 1, flags: ['political_marriage', 'partner'] }, result: '다음 달부터 그 식탁의 빈자리는 둘이 되었다. 새 집의 식탁에서 {name:은} 늘 손님처럼 앉았다.' },
      { text: '빈자리의 주인을 찾아간다', hint: HINT, effects: { traits: { devotion: 5, compassion: 4 }, flags: ['vesmar_sibling'] }, result: '팔려 간 형제는 회랑 다른 끝의 저택에 있었다. 둘은 아무 말 없이 차를 마셨다. 돌아오는 길에 {name:은} 혼약서를 찢었다.' },
      { text: '값을 더 올려 부른다', effects: { traits: { ambition: 6, cold: 4 }, rank: 2, toll: 5, flags: ['political_marriage'] }, result: '상대 가문은 두 배를 냈다. 어머니는 처음으로 {name:을} 자랑스러워했다. 그것이 자랑인지 계산인지는 끝내 알 수 없었다.' },
    ],
  },
  {
    id: 'h_lioren_mirrors',
    stage: ['childhood', 'youth'],
    when: { family: ['lioren'] },
    weight: 40,
    text: '리오렌 가 저택의 거울은 모두 북쪽 벽에만 걸려 있었다. 어느 밤, {name:은} 그 까닭을 알게 되었다. 거울 속에서 몰락하기 전의 리오렌 가 사람들이 연회를 열고 있었다. 회랑의 비밀을 속삭이며.\n\n거울 속 증조할머니가 손짓했다. "이리 와. 우리가 모은 비밀을 이어받으렴. 언젠가 그걸로 회랑에 돌아가는 거야."',
    choices: [
      { text: '거울 속 비밀을 이어받는다', effects: { traits: { suspicion: 5, ambition: 4 }, affinity: 5, flags: ['lioren_secrets'] }, result: '회랑의 대가문 셋이 숨겨 온 일들이 {name}의 머릿속에 쌓였다. 몰락한 가문의 아이는 그날부터 칼 대신 비밀을 품고 자랐다.' },
      { text: '거울을 돌려 벽을 보게 한다', hint: HINT, effects: { traits: { devotion: 3, impulse: 3 } }, result: '거울 속 연회는 그날로 끝났다. 증조할머니의 마지막 말이 벽 너머로 들렸다. "너도 결국 돌아오게 될 거다."' },
      { text: '거울 속으로 들어간다', effects: { traits: { impulse: 6 }, toll: 8, flags: ['lioren_secrets'], lose: '거울 밖에서 보낸 일 년' }, result: '하룻밤이 지나 거울 밖으로 나왔을 때, 바깥에서는 일 년이 흘러 있었다. 그 사이 {name:은} 회랑의 모든 계단을 거울 속에서 걸어 보았다.' },
    ],
  },
  // ══ 계약소 거리 ══
  {
    id: 'h_serne_threat',
    stage: ['youth', 'youngAdult'],
    when: { family: ['serne'] },
    weight: 40,
    text: '세르네 가의 문 앞에 검은 리본이 걸렸다. 회랑의 경고였다. 아버지가 대가문 하나의 계약 위반을 캐고 있었다. 회랑은 세르네 가를 가장 먼저 지우고 싶어 했다.\n\n아버지가 {name}에게 서류 한 묶음을 맡겼다. "내게 무슨 일이 생기면, 이것을 감찰청에 가져가라."',
    choices: [
      { text: '서류를 감찰청에 가져간다', hint: HINT, effects: { traits: { devotion: 4, suspicion: 4 }, rank: 1, flags: ['faction_inspectors'] }, result: '감찰청장은 서류를 넘겨보다 손을 떨었다. 그날로 {name:은} 견습 감찰관의 휘장을 받았다. 세르네 가의 펜이 한 자루 늘었다.' },
      { text: '서류를 들고 회랑과 흥정한다', effects: { traits: { ambition: 6, cold: 4 }, rank: 2, toll: 6, flags: ['serne_deal'] }, result: '대가문은 서류를 받는 대가로 세르네 가에 의회 한 자리를 내주었다. 아버지는 그 일을 끝내 용서하지 않았다.' },
      { text: '서류를 태운다', effects: { traits: { compassion: 3, impulse: 3 } }, result: '검은 리본은 다음 날 사라졌다. 아버지는 아무 말도 하지 않았다. 다만 그 뒤로 집안의 펜은 조금 덜 날카로워졌다.' },
    ],
  },
  {
    id: 'h_hask_drop',
    stage: ['childhood'],
    forced: true, // 하스크 가의 아이라면 반드시 겪는 일
    when: { family: ['hask'], ageMin: 5 },
    weight: 50,
    text: '하스크 가의 아이들은 글자보다 핏방울의 모양을 먼저 배운다. 생일날, 할머니가 {name}의 손가락을 찔러 유리판에 피 한 방울을 떨어뜨렸다. "읽어 보렴. 네 것이다."\n\n핏방울이 천천히 번졌다. {name:은} 그 모양을 읽을 수 있었다. 감정식이 몇 년이나 남았는데.',
    choices: [
      { text: '읽은 것을 할머니에게 말한다', effects: { traits: { devotion: 3, suspicion: 2 }, flags: ['hask_reader'] }, result: '할머니는 고개를 끄덕였다. "그래. 그 눈이면 감정관이 되겠구나." 그날부터 {name:은} 남의 핏방울도 읽기 시작했다. 감정소의 문이 {name}에게는 늘 열려 있었다.' },
      { text: '읽은 것을 비밀로 한다', hint: HINT, effects: { traits: { suspicion: 5 }, affinity: 4, flags: ['hask_reader'] }, result: '{name:은} 자기 등급을 아무에게도 말하지 않았다. {contractor:은} 그 비밀이 마음에 드는 눈치였다.' },
    ],
  },
  {
    id: 'h_orvel_ink',
    stage: ['youth', 'youngAdult'],
    when: { family: ['orvel'] },
    weight: 40,
    text: '오르벨 가는 계약소의 등록부를 베껴 쓰는 집안이었다. 잉크에는 늘 조금씩 피가 섞였다. 피 섞인 잉크로 쓴 글씨는 지워지지 않았기 때문이다.\n\n오늘 베껴 쓰던 계약서에 이상한 조항이 있었다. 우물 아이 하나가 열 살이 되면 계약체를 길드에 넘긴다는 조항. 한 글자만 바꾸면 무효가 된다.',
    choices: [
      { text: '한 글자를 바꿔 쓴다', hint: HINT, effects: { traits: { compassion: 5, impulse: 3 }, toll: 5, flags: ['orvel_altered'] }, result: '피 섞인 잉크는 지워지지 않았다. 그 아이의 계약은 무효가 되었고, 아무도 그 이유를 몰랐다. 오르벨 가의 펜이 처음으로 누군가를 살렸다.' },
      { text: '그대로 베껴 쓴다', effects: { traits: { cold: 4, devotion: 3 }, rankAtLeast: 6 }, result: '정확한 필사였다. 계약소는 오르벨 가의 정확함을 다시 칭찬했다. {name:은} 그 아이의 이름을 오래 기억했다.' },
      { text: '그 조항을 감찰관에게 알린다', effects: { traits: { suspicion: 4, devotion: 3 }, flags: ['faction_inspectors'] }, result: '감찰관은 그 계약서 뒤에 포식자 길드가 있다는 것을 밝혀냈다. 그리고 {name}에게 펜 대신 은빛 휘장을 내밀었다.' },
    ],
  },
  {
    id: 'h_mertz_door',
    stage: ['youth', 'youngAdult'],
    when: { family: ['mertz'] },
    weight: 40,
    text: '메르츠 가의 문간에는 늘 그림자 조각들이 널려 말라 갔다. 징수관인 아버지가 빚진 자들에게서 거둬 온 것이었다. 오늘 처음으로 아버지가 {name:을} 데리고 징수에 나섰다.\n\n이름 없는 우물의 맨 아래 칸. 빚진 노파가 손녀를 등 뒤에 숨기고 있었다.',
    choices: [
      { text: '규정대로 그림자를 거둔다', effects: { traits: { cold: 6, ambition: 3 }, rank: 1, flags: ['mertz_collector'] }, result: '그림자 조각은 생각보다 가벼웠다. 메르츠 가의 문간에 조각이 하나 더 걸렸다. 그날 밤 {name:은} 그 조각이 바람에 흔들리는 소리를 오래 들었다.' },
      { text: '내 몫에서 대신 갚는다', hint: HINT, effects: { traits: { compassion: 6 }, toll: 5 }, result: '아버지는 아무 말도 하지 않았다. 집에 돌아와 문간의 그림자 조각 하나를 떼어 냈을 뿐이었다. 그날 처음으로 아버지가 늙어 보였다.' },
      { text: '아버지의 장부를 조작한다', effects: { traits: { suspicion: 5, impulse: 3 }, flags: ['mertz_ledger_forged'] }, result: '노파의 빚은 장부에서 사라졌다. 아버지가 눈치챘는지는 끝내 알 수 없었다. 메르츠 가의 장부에 처음으로 틀린 숫자가 생겼다.' },
    ],
  },
  // ══ 재의 골목 ══
  {
    id: 'h_brann_rank',
    stage: ['youngAdult', 'midlife'],
    when: { family: ['brann'] },
    weight: 40,
    text: '브란 가는 잿물 시장의 가장 큰 좌판을 가졌다. 돈으로는 회랑에 닿을 만큼 벌었다. 그러나 계약소의 장부는 끝내 그들을 골목에 적었다.\n\n회랑의 몰락한 귀족 하나가 족보를 팔겠다고 나섰다. 값은 브란 가 재산의 절반.',
    choices: [
      { text: '족보를 산다', effects: { traits: { ambition: 6 }, rank: 3, toll: 6, flags: ['bought_rank'] }, result: '새 이름이 장부에 적혔다. 회랑의 연회에 처음으로 초대받았다. 그러나 누구도 {name}의 옆자리에 앉지 않았다. 돈 냄새는 족보로 지워지지 않았다.' },
      { text: '그 돈으로 시장 사람들의 빚을 사들인다', hint: HINT, effects: { traits: { compassion: 4, ambition: 3 }, flags: ['brann_market_lord'] }, result: '잿물 시장의 빚 문서 절반이 브란 가로 넘어왔다. {name:은} 이자를 받지 않았다. 그날부터 시장의 모든 좌판이 {name}의 말을 따랐다. 회랑이 부럽지 않았다.' },
      { text: '골목에 남는다', effects: { traits: { devotion: 4, ambition: -3 } }, result: '"우리 이름은 골목에서도 충분히 크다." {name}의 말에 늙은 상인들이 웃었다. 그 웃음이 회랑의 박수보다 따뜻했다.' },
    ],
  },
  {
    id: 'h_kaddo_shard',
    stage: ['childhood', 'youth'],
    when: { family: ['kaddo'] },
    weight: 40,
    text: '카도 가는 굴뚝을 청소하며 재 속에서 남이 버린 계약체 조각을 주워 팔았다. 오늘 {name:이} 주운 조각은 따뜻했다. 그리고 작게 울고 있었다.\n\n아직 살아 있는 계약체 조각이었다. 포식자 길드라면 비싸게 쳐줄 것이었다.',
    choices: [
      { text: '길드에 판다', effects: { traits: { ambition: 5, cold: 3 }, flags: ['kaddo_sold'] }, result: '중개인은 조각을 병에 넣으며 금화 세 닢을 내밀었다. 카도 가가 한 달을 먹고살 돈이었다. 병 속의 조각은 더 이상 울지 않았다.' },
      { text: '조각을 내 그림자에 품어 준다', hint: HINT, effects: { traits: { compassion: 5, devotion: 3 }, affinity: 6, toll: 3 }, result: '{contractor:은} 처음엔 싫어했다. 그러나 며칠 뒤, 조각은 {name}의 그림자 한 귀퉁이에 자리를 잡고 조용해졌다. 가끔 꿈속에서 모르는 사람의 기억이 스쳤다.' },
      { text: '조각을 원래 주인에게 돌려줄 방법을 찾는다', effects: { traits: { suspicion: 3, compassion: 4 }, flags: ['kaddo_returned'] }, result: '조각의 주인은 계약을 잃고 번호로 불리는 집에 사는 노인이었다. 조각이 돌아오자 노인은 처음으로 자기 이름을 기억해 냈다.' },
    ],
  },
  {
    id: 'h_rhine_names',
    stage: ['childhood', 'youth'],
    when: { family: ['rhine'] },
    weight: 40,
    text: '라인 가 사람은 누구나 이름이 셋이었다. 시장에서 쓰는 이름, 성벽 너머에서 쓰는 이름, 그리고 아무도 모르는 진짜 이름. 오늘 아버지가 {name}에게 두 번째 이름을 지어 주었다. "성벽 밖에서는 이 이름으로 살아라. 진짜 이름은 아무에게도 말하지 마. 계약체에게도."',
    choices: [
      { text: '진짜 이름을 끝까지 숨긴다', hint: HINT, effects: { traits: { suspicion: 6 }, flags: ['rhine_true_name'] }, result: '{contractor:은} 그 뒤로 가끔 {name}의 진짜 이름을 맞혀 보려 했다. 한 번도 맞히지 못했다. 이름을 모르는 것은 끝까지 다 가져갈 수 없었다.' },
      { text: '아버지의 밀수 길을 따라나선다', effects: { traits: { impulse: 5, ambition: 3 }, flags: ['arven_contact', 'rhine_runner'] }, result: '성벽 아래 물길을 지나 국경까지 갔다. 아르벤의 불빛이 멀리 보였다. 두 번째 이름으로 처음 장사를 한 밤이었다.' },
      { text: '"나는 이름 하나로 살고 싶어."', effects: { traits: { devotion: 4, compassion: 2 } }, result: '아버지는 한참 웃었다. "라인 가에서 그런 말은 처음 듣는다." 그래도 {name}의 이름은 하나로 남았다.' },
    ],
  },
  {
    id: 'h_temmet_lamp',
    stage: ['youth', 'youngAdult'],
    when: { family: ['temmet'] },
    weight: 40,
    text: '골목의 마지막 등불은 언제나 템멧 가에서 꺼졌다. 등불지기의 집안은 밤에 일어나는 일을 가장 먼저 보았다. 오늘 밤, 마지막 불을 끄려던 {name:이} 골목 끝에서 그것을 보았다. 포식자 길드의 사냥꾼이 아이 하나의 그림자를 갈고리로 걸고 있었다.',
    choices: [
      { text: '등불을 높이 들어 골목을 밝힌다', hint: HINT, effects: { traits: { compassion: 5, impulse: 3 }, toll: 4, flags: ['temmet_witness'] }, result: '불빛이 골목을 가득 채우자 집집마다 창문이 열렸다. 사냥꾼은 갈고리를 버리고 도망쳤다. 그날부터 템멧 가의 등불은 조금 더 늦게 꺼졌다.' },
      { text: '불을 끄고 못 본 척한다', effects: { traits: { cold: 4, suspicion: 3 } }, result: '어둠 속에서 아이의 울음이 멎었다. 다음 날 아침, 그 아이의 그림자는 하나였다. {name:은} 그날 이후 마지막 불을 끄는 손이 떨렸다.' },
      { text: '사냥꾼의 얼굴을 기억해 둔다', effects: { traits: { suspicion: 5 }, flags: ['temmet_witness'] }, result: '등불지기의 눈은 어둠 속에서도 얼굴을 기억했다. 그 얼굴은 언젠가 쓸모가 있을 것이었다.' },
    ],
  },
  // ══ 이름 없는 우물 ══
  {
    id: 'h_numbered_name',
    stage: ['childhood', 'youth'],
    when: { family: ['numbered'] },
    weight: 40,
    text: '번호로 불리는 집에서는 서로를 숫자로 불렀다. 계약을 잃은 자들이 모여 이룬 집이라, 이름은 잃어버린 것의 일부였다. {name:은} 사백열두 번이었다.\n\n오늘 집의 가장 나이 많은 노인이 {name:을} 불렀다. "너는 계약체가 있다. 우리 중 유일하게. 이름을 가져도 된다."',
    choices: [
      { text: '이름을 받는다', hint: HINT, effects: { traits: { devotion: 4, ambition: 3 }, flags: ['numbered_named'] }, result: '집 안의 모든 사람이 그 이름을 한 번씩 불러 주었다. 그 이름은 집 전체의 것이 되었다. {name:은} 그 이름을 지키기로 했다.' },
      { text: '숫자로 남는다', effects: { traits: { devotion: 5, compassion: 3 } }, result: '"나는 사백열두 번이 좋아요." 노인이 웃었다. 그날부터 집 사람들은 {name:을} 더 소중하게 불렀다. 숫자로.' },
      { text: '버려진 아이들을 집에 데려온다', effects: { traits: { compassion: 6 }, toll: 4, flags: ['numbered_keeper'] }, result: '사백열세 번, 사백열네 번. 번호로 불리는 집은 그해 겨울 열한 명이 늘었다. 모두 {name:이} 골목에서 데려온 아이들이었다.' },
    ],
  },
  {
    id: 'h_drowse_voice',
    stage: ['childhood', 'youth'],
    when: { family: ['drowse'] },
    weight: 50,
    text: '드로우즈 가 사람들은 밤마다 우물 바닥에 귀를 대고, 바닥에서 올라오는 목소리를 받아 적었다. 목소리는 늘 같은 말을 되풀이했다. 처음 듣는 사람에게는 알아들을 수 없는 말이었다.\n\n오늘 처음으로 {name:이} 그 말을 알아들었다. "장부가 찬다. 장부가 찬다. 첫 계약의 장부가 찬다." 받아 적을 때마다 손끝이 차가워지고, 숨이 조금씩 짧아졌다. 드로우즈 가 사람들이 마흔을 넘기지 못하는 이유였다.',
    choices: [
      { text: '계속 받아 적는다', hint: HINT, effects: { traits: { devotion: 6 }, toll: 6, flags: ['drowse_scribe'] }, result: '받아 적은 종이는 집안의 상자에 쌓였다. 백 년 치의 목소리가 같은 말을 하고 있었다. 언젠가 누군가 이 상자를 열어야 한다는 것을, {name:은} 알았다.' },
      { text: '받아 적은 것을 계약소에 가져간다', effects: { traits: { suspicion: 4, ambition: 3 }, flags: ['drowse_scribe', 'drowse_warned'] }, result: '계약소의 서기는 종이를 훑어보더니 웃으며 돌려주었다. 그러나 그날 밤, 감찰관 하나가 조용히 그 종이를 베껴 갔다.' },
      { text: '귀를 막고 우물을 떠난다', effects: { traits: { impulse: 5, devotion: -4 } }, result: '목소리는 우물을 떠나도 따라왔다. 다만 받아 적지 않으니 숨은 조금 덜 짧아졌다. 드로우즈 가에서 마흔을 넘긴 몇 안 되는 사람들은 모두 그렇게 도망친 이들이었다.' },
    ],
  },
  {
    id: 'h_gorrin_hide',
    stage: ['childhood'],
    forced: true, // 고린 가의 아이라면 반드시 겪는 일
    when: { family: ['gorrin'], ageMin: 5 },
    weight: 50,
    text: '고린 가의 아이는 걷기 전에 그림자 숨기는 법부터 배운다. 할아버지의 계약체는 서른 해 전 포식자 길드의 갈고리에 끌려갔다. 그 뒤로 할아버지의 그림자는 하나였다.\n\n오늘 할아버지가 {name}에게 마지막 수업을 했다. "그림자를 발밑에 납작하게 눌러라. 길드의 사냥꾼은 그림자가 둘인 아이만 찾는다."',
    choices: [
      { text: '그림자 숨기는 법을 끝까지 익힌다', hint: HINT, effects: { traits: { suspicion: 5, devotion: 3 }, affinity: -4, flags: ['gorrin_hidden'] }, result: '{contractor:은} 발밑에 눌려 지내는 것을 싫어했다. 그러나 그 덕분에 {name:은} 길드의 사냥철을 한 번도 들키지 않고 넘겼다.' },
      { text: '"숨지 않고, 그 길드를 무너뜨릴 거예요."', effects: { traits: { impulse: 5, ambition: 4 }, flags: ['gorrin_vow'] }, result: '할아버지는 오래 {name:을} 바라보았다. 그리고 자기 계약체를 끌고 간 사냥꾼의 이름을 처음으로 말해 주었다.' },
      { text: '할아버지의 계약체가 어디로 갔는지 묻는다', effects: { traits: { suspicion: 4, compassion: 3 }, flags: ['gorrin_vow'] }, result: '"길드의 시장. 우물 아래, 지도에 없는 층. 거기 병 속에 아직 있을지도 모른다." 할아버지의 목소리가 떨렸다.' },
    ],
  },
];
