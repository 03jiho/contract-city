// 계층의 삶: 감정식 결과의 파장 / 하층의 부조리 / 중층의 관료제 / 상층의 정치·전쟁·왕실 / 계층 이동.
// 계층 조건은 rankMin·rankMax(content/ranks.ts), 재능 조건은 gradeMin·gradeMax(1~6, 6 = 규격 외).
import type { EventDef } from '../../engine/types';

const HINT = '이 선택은 마음에 흔적을 남긴다';

export const society: EventDef[] = [
  // ── 감정식의 파장 (감정식 바로 뒤에 강제로 이어진다)
  {
    id: 'y_irregular',
    stage: 'youth',
    forced: true,
    spectacle: { art: 'star', tone: 'glory', title: '{grade}', sub: '유리판 밖으로 피가 기어 나갔다' },
    // 규격 외(종언)는 calamity.ts의 x_appraisal이 감정식을 따로 치른다
    when: { flags: ['appraised'], gradeMin: 5, gradeMax: 5, rankMax: 5 },
    text:
      '감정관의 손에서 유리판이 떨어졌다. 핏방울이 판 밖으로 기어 나가고 있었다.\n\n' +
      '"{grade}." 장내가 얼어붙었다. 사흘 뒤, 금빛 회랑의 문장을 단 마차가 {district}까지 내려왔다. 이 골목에 마차가 들어온 것은 처음이었다.',
    choices: [
      {
        text: '왕실 징병관을 따라 회랑으로 올라간다',
        effects: { traits: { ambition: 6 }, rankAtLeast: 10, flags: ['royal_recruit'] },
        result: '가족은 문간에서 손을 흔들었다. 다시 내려올 수 있을지는 아무도 묻지 않았다. 회랑의 계단은 생각보다 가팔랐다.',
      },
      {
        text: '계약소의 연구 대상이 되는 대신 서기 자리를 얻는다',
        effects: { traits: { suspicion: 5 }, rankAtLeast: 6, toll: 5, flags: ['studied'] },
        result: '매달 한 번, 감정관들이 {name}의 피를 뽑아 갔다. 대신 가족은 더 이상 굶지 않았다.',
      },
      {
        text: '모든 제안을 거절하고 골목에 숨는다',
        hint: HINT,
        effects: { traits: { ambition: -6 }, flags: ['hidden_talent'] },
        result: '마차는 빈손으로 돌아갔다. 그날 밤부터 골목 끝에 낯선 사람들이 서성이기 시작했다.',
      },
    ],
  },
  {
    id: 'y_noble_disgrace',
    stage: 'youth',
    forced: true,
    when: { flags: ['appraised'], rankMin: 10, gradeMax: 2 },
    text:
      '{family}의 아이가 {grade}. 감정관은 결과를 두 번 읽었고, 두 번 다 같은 말이 나왔다.\n\n' +
      '그날 저녁, 식탁의 자리 순서가 바뀌었다. {name}의 의자는 문 쪽으로 한 칸 밀려나 있었다.',
    choices: [
      {
        text: '감정관을 매수해 기록을 고친다',
        effects: { grade: 1, traits: { ambition: 5, suspicion: 3 }, toll: 4, flags: ['forged_grade'] },
        risk: { chance: 0.25, effects: { rank: -1, toll: 4, traits: { suspicion: 3 } }, result: '감정관은 돈주머니를 받지 않았다. 대신 그 일을 장부에 적었다. 다음 날 저녁, {name}의 의자는 문 쪽으로 한 칸 더 밀려나 있었다.' },
        result: '다음 날 장부에는 다른 등급이 적혀 있었다. 감정관은 {name:과} 눈을 마주치지 않았다.',
      },
      {
        text: '동생에게 후계를 넘긴다',
        hint: HINT,
        effects: { traits: { devotion: 5, ambition: -5 }, rank: -1 },
        result: '동생은 울면서 고맙다고 했다. 회랑은 {name}의 이름을 빠르게 잊었다.',
      },
      {
        text: '결과를 받아들이고, 다른 방식으로 이긴다',
        effects: { traits: { cold: 5, ambition: 4 }, flags: ['outcast_heir'] },
        result: '재능이 없으면 정보가 있어야 한다. {name:은} 그날부터 연회에서 듣기만 했다.',
      },
    ],
  },

  // ── 하층의 부조리 (rank 0~3)
  {
    id: 'l_shadow_tax',
    stage: ['youth', 'youngAdult'],
    when: { rankMax: 5 },
    weight: 16,
    text:
      '징수관이 골목을 돌며 "그림자세"를 걷었다. 회랑에서 열리는 봄 축제의 비용을 골목 사람들에게 대라는 것이었다.\n\n' +
      '세금은 그림자 하나에 은화 한 닢. 하이델 사람은 누구나 그림자가 둘이니, 한 사람이 두 닢씩 내야 했다. 골목에서는 일주일 치 밥값이었다.',
    choices: [
      { text: '두 닢을 낸다', effects: { traits: { impulse: -4 }, toll: 6 }, result: '그 주 내내 저녁은 묽은 수프였다. 회랑의 불꽃놀이는 골목에서도 잘 보였다.' },
      { text: '계약체의 그림자를 숨기고 한 닢만 낸다', effects: { traits: { suspicion: 5 }, flags: ['tax_evader'] }, result: '{contractor:은} 기꺼이 벽 속으로 숨었다. 징수관은 장부에 표시를 하나 남기고 지나갔다.' },
      { text: '징수관 앞을 막아선다', hint: HINT, effects: { traits: { impulse: 6, compassion: 3 }, flags: ['marked_by_inspectors'] }, result: '골목 사람들이 뒤에서 지켜봤다. 아무도 나서지 않았고, 아무도 잊지 않았다.' },
    ],
  },
  {
    id: 'l_eviction',
    stage: ['youngAdult', 'midlife'],
    when: { rankMax: 5 },
    weight: 16,
    text: '회랑에 새 계단을 놓는다며 철거반이 내려왔다. 계단이 놓일 자리는 {name}의 집이었다. 보상은 "회랑의 은혜에 대한 감사"로 갈음한다고 했다.',
    choices: [
      { text: '끝까지 버틴다', hint: HINT, effects: { traits: { devotion: 5, impulse: 3 }, toll: 6 }, result: '사흘을 버텼다. 나흘째에 철거반의 계약체들이 벽을 뜯어냈다. 계단은 예정대로 놓였다.' },
      { text: '골목 아래로 내려간다', effects: { traits: { ambition: -4, devotion: -2 }, rank: -1 }, result: '더 아래로. 우물에 가까운 곳은 언제나 자리가 있었다.' },
      { text: '철거반에 들어가 남의 집을 허문다', effects: { traits: { cold: 5, compassion: -4 } }, result: '하루 일당은 은화 두 닢이었다. 허문 집의 아이가 {name:을} 오래 쳐다보았다.' },
    ],
  },
  {
    id: 'l_contract_sale',
    stage: ['youngAdult', 'midlife'],
    when: { rankMax: 3 },
    weight: 14,
    text:
      '이웃집이 아이의 계약체를 회랑의 귀족에게 팔기로 했다. 계약체를 잃은 사람은 우물 밑바닥으로 내려가야 한다. 아이도 예외가 아니었다.\n\n' +
      '대신 그 집은 삼 년을 먹고살 수 있다.',
    choices: [
      { text: '거래를 막는다', hint: HINT, effects: { traits: { compassion: 6 }, toll: 4 }, result: '이웃은 {name:을} 원망했다. 아이는 계약체를 지켰고, 그해 겨울 그 집은 셋이 굶었다.' },
      { text: '중개를 맡고 수수료를 받는다', effects: { traits: { ambition: 5, compassion: -4 } }, result: '회랑의 하인은 친절했다. 아이가 마차에 실려 가는 동안 계약서에 서명은 세 번이면 충분했다.' },
      { text: '모른 척한다', effects: { traits: { compassion: -4 } }, result: '이 골목에서는 흔한 일이었다. 흔한 일이어서 더 견디기 어려웠다.' },
    ],
  },
  {
    id: 'l_well_collapse',
    stage: ['youth', 'youngAdult', 'midlife'],
    when: { rankMax: 2 },
    weight: 16,
    text: '우물의 셋째 갱도가 무너졌다. 열두 명이 아래에 있었다. 회랑에 보낸 구조 요청에는 "우물의 일은 우물에서"라는 답장이 왔다.',
    choices: [
      { text: '직접 내려간다', hint: HINT, effects: { traits: { impulse: 5, devotion: 4 }, toll: 6 }, result: '다섯을 데리고 올라왔다. 나머지 일곱의 이름은 {name:이} 끝까지 외웠다.' },
      { text: '죽은 이들의 이름을 장부로 남긴다', effects: { traits: { suspicion: 4, devotion: 2 }, flags: ['well_ledger'] }, result: '계약소는 그 장부를 받아 주지 않았다. 그래서 {name:은} 그것을 벽에 새겼다.' },
      { text: '회랑의 답장을 들고 계단을 오른다', effects: { traits: { ambition: 4, impulse: 3 }, flags: ['marked_by_inspectors'] }, result: '회랑의 문지기는 편지를 읽지도 않고 돌려주었다. 계단 위에서 내려다본 우물은 아주 작았다.' },
    ],
  },

  // ── 중층의 관료제 (rank 4~5)
  {
    id: 'r_audit',
    stage: ['youngAdult', 'midlife'],
    when: { rankMin: 6, rankMax: 9 },
    weight: 16,
    text: '감찰관의 감사가 시작됐다. 서랍 깊숙한 곳에서 상관의 뇌물 장부가 나왔다. 그것을 찾은 사람은 {name}뿐이었다.',
    choices: [
      { text: '감찰관에게 넘긴다', effects: { traits: { ambition: 5, cold: 2 }, rank: 1 }, result: '상관의 자리는 일주일 만에 비었다. 그 의자에 앉는 데는 사흘이면 충분했다.' },
      { text: '상관에게 몰래 돌려준다', hint: HINT, effects: { traits: { devotion: 4, ambition: -3 }, flags: ['owed_favor'] }, result: '상관은 아무 말도 하지 않았다. 대신 다음 달 {name}의 이름이 승진 명단 맨 위에 있었다.' },
      { text: '자기 몫부터 챙긴다', effects: { traits: { cold: 4, ambition: 3 }, toll: 3 }, result: '장부에서 몇 줄이 사라졌다. 그만큼 {name}의 서랍이 무거워졌다.' },
    ],
  },
  {
    id: 'r_exam',
    stage: 'youngAdult',
    when: { rankMin: 6, rankMax: 9 },
    weight: 14,
    text: '계약소 견습 감정관 시험이 열렸다. 합격하면 감정실에 책상 하나를 받는다. 시험 문제는 이미 골목 뒷시장에 돌고 있었다.',
    choices: [
      { text: '실력으로 치른다', when: { gradeMin: 3 }, effects: { traits: { ambition: 4 }, rank: 1 }, result: '답안지를 내고 나오는 길, {contractor:이} 처음으로 칭찬 비슷한 것을 했다.' },
      { text: '문제를 사서 치른다', effects: { traits: { ambition: 4, suspicion: 2 }, rank: 1, toll: 5, flags: ['bought_exam'] }, result: '합격했다. 시험지를 판 사람이 언제 다시 찾아올지, {name:은} 매일 밤 생각했다.' },
      { text: '시험을 포기하고 아래 서기들을 가르친다', hint: HINT, effects: { traits: { compassion: 5, ambition: -5 } }, result: '가르친 아이들 중 둘이 이듬해 합격했다. 둘 다 {name}의 이름을 기억하지 못했다.' },
    ],
  },

  // ── 상층의 정치·전쟁·왕실 (rank 6~9)
  {
    id: 'u_duel',
    stage: ['youth', 'youngAdult'],
    when: { rankMin: 10 },
    weight: 14,
    text: '연회에서 다른 가문의 후계자가 {family}의 이름을 비웃었다. 회랑의 법도에 따라, 결투는 거절할 수 없었다. 거절하는 순간 가문이 진다.',
    choices: [
      { text: '직접 칼을 든다', when: { gradeMax: 3 }, effects: { traits: { impulse: 6, devotion: 3 }, toll: 10, lose: '그림자 한쪽', rank: -1 }, result: '상대의 계약체는 {name}의 것보다 두 계단 위였다. 승부는 길지 않았다. 쓰러진 것은 {name} 쪽이었고, 그림자 한쪽은 영영 돌아오지 않았다. 회랑은 그 결과를 가문의 품격으로 기록했다.' },
      { text: '결투 시각을 고를 권리로, 상대의 계약체가 가장 약한 때를 고른다', when: { gradeMax: 3, any: [{ tierMin: { suspicion: 2 } }, { tierMin: { ambition: 2 } }, { tierMin: { cold: 2 } }] }, effects: { traits: { cold: 5, suspicion: 4 }, toll: 4, flags: ['won_by_wit'] }, result: '상대의 계약체는 해 질 녘이면 그림자가 짧아졌다. 그 시각을 고른 것은 법도 안의 일이었다. 등급 낮은 쪽이 이겼다는 소문이 회랑을 한 바퀴 돌았다. 그날부터 사람들은 {name}의 등급보다 {name}의 머리를 경계했다.' },
      { text: '직접 칼을 든다', when: { gradeMin: 4 }, effects: { traits: { impulse: 6, ambition: 2 }, toll: 4 }, result: '두 사람의 계약체가 먼저 맞붙었다. {name:은} 이겼고, 상대의 그림자 한쪽은 영영 돌아오지 않았다.' },
      { text: '대리인을 세운다', effects: { traits: { cold: 4, impulse: -4 } }, result: '대리인은 졌다. 그리고 죽었다. 회랑은 그것을 정당한 절차라고 불렀다.' },
      { text: '공개적으로 사과한다', hint: HINT, effects: { traits: { compassion: 4, ambition: -4 }, flags: ['dishonor'] }, result: '연회장이 조용해졌다. 그날 이후 {family}의 초대장은 절반으로 줄었다.' },
    ],
  },
  {
    id: 'u_marriage',
    stage: 'youngAdult',
    when: { rankMin: 10 },
    weight: 16,
    text: '{family}가 혼담을 정했다. 상대는 한 번도 본 적 없는 대가문의 자식. 계약체 등급이 맞는다는 것이 이유의 전부였다.',
    choices: [
      { text: '받아들인다', effects: { traits: { ambition: 4, impulse: -4 }, rank: 1, flags: ['political_marriage', 'partner'] }, result: '혼례식에서 두 사람의 계약체가 먼저 인사를 나눴다. 사람들은 그다음이었다.' },
      { text: '거절한다', effects: { traits: { impulse: 5 }, flags: ['family_rift'] }, result: '아버지는 그날 {name}의 이름을 가문 장부에서 지울지 의논했다. 결정은 미뤄졌을 뿐이다.' },
      { text: '사랑하는 이와 도망친다', hint: HINT, when: { flags: ['lover'] }, effects: { traits: { devotion: 6, impulse: 4 }, rank: -4, flags: ['eloped'] }, result: '회랑의 계단을 거꾸로 달려 내려갔다. 내려갈수록 숨이 쉬워졌다.' },
    ],
  },
  {
    id: 'u_arven_envoy',
    stage: ['youngAdult', 'midlife'],
    when: { rankMin: 10 },
    weight: 16,
    text:
      '북쪽 국경 너머에 "아르벤"이라는 도시가 있다. 계약 없이 사는 도시. 하이델은 그곳을 이단이라 부르고, 그곳은 하이델을 노예의 도시라 부른다.\n\n' +
      '국경 분쟁을 막기 위해 의회가 {name:을} 사절로 보냈다.',
    choices: [
      { text: '평화 협정을 맺는다', hint: HINT, effects: { traits: { compassion: 5, ambition: -3 }, flags: ['arven_peace'] }, result: '아르벤의 사람들은 그림자가 하나였다. 협정서에 서명하는 {name}의 그림자를, 그들은 오래 쳐다보았다.' },
      { text: '계약체의 힘으로 위협한다', effects: { traits: { ambition: 5, cold: 3 }, affinity: 4, flags: ['arven_hostile'] }, result: '아르벤의 장로는 겁먹지 않았다. "당신은 그것을 부리는 게 아니라, 그것에 부려지고 있소."' },
      { text: '몰래 망명 제안을 듣는다', effects: { traits: { suspicion: 5 }, flags: ['arven_contact', 'faction_severance'] }, result: '계약을 끊는 방법이 있다고 했다. 정산의 날까지 혈서 한 줄만 남아 있다면.' },
    ],
  },
  {
    id: 'u_war_council',
    stage: 'midlife',
    when: { rankMin: 11 },
    weight: 18,
    text: '아르벤과의 전쟁을 결정하는 의회가 열렸다. 개전하면 하층의 아이들이 선봉에 선다. 승리하면 의회의 자리가 재편된다.',
    choices: [
      { text: '개전을 주장한다', effects: { traits: { ambition: 6, cold: 3 }, flags: ['war_declared'] }, result: '표결은 한 표 차였다. 그 한 표가 {name}의 것이었다는 것을, 골목의 어머니들은 끝내 몰랐다.' },
      { text: '전쟁을 막아선다', hint: HINT, effects: { traits: { compassion: 5, ambition: -3 }, flags: ['council_enemy'] }, result: '전쟁은 막혔다. 그날 밤 {name}의 저택 앞에 검은 리본이 걸렸다. 의회식 경고였다.' },
      { text: '전쟁을 이용해 경쟁 가문을 무너뜨린다', effects: { traits: { cold: 6, compassion: -4 }, rank: 1 }, result: '경쟁 가문의 후계자가 선봉장으로 지명됐다. 그는 돌아오지 않았고, {family}의 의석은 하나 늘었다.' },
    ],
  },
  {
    id: 'u_succession',
    stage: ['midlife', 'elder'],
    when: { rankMin: 12, notFlags: ['abandoned'] },
    weight: 20,
    text: '왕이 쓰러졌다. 왕좌까지 남은 사람은 셋. 그중 하나가 {name}의 손을 잡으며 말했다. "당신의 계약체가 필요합니다."',
    choices: [
      { text: '정통 후계자를 지지한다', effects: { traits: { devotion: 5, ambition: -3 }, affinity: 3 }, result: '정통은 이겼다. 승자의 곁에 선 대가는, 승자를 영원히 지켜야 한다는 것이었다.' },
      { text: '서자에게 줄을 선다', effects: { traits: { ambition: 5, suspicion: 3 }, rank: 1, toll: 5 }, result: '서자는 왕이 되었다. 그리고 첫 칙령으로, 자신을 도운 자들의 명단을 불태웠다. {name}의 이름만 빼고.' },
      { text: '스스로 왕좌를 노린다', hint: HINT, effects: { traits: { ambition: 8, impulse: 3 }, toll: 8, flags: ['throne_claim'] }, result: '세 사람이 둘이 되었다. 회랑의 모든 계약체가 {name}의 그림자를 쳐다보기 시작했다.' },
    ],
  },
  {
    id: 'u_forgery_exposed',
    stage: ['youngAdult', 'midlife'],
    when: { flags: ['forged_grade'] },
    weight: 30,
    text: '익명의 편지가 왔다. 감정 기록을 고친 사실을 안다고. 의회 표결 전날까지 은화 삼백 닢, 아니면 장부의 원본이 공개된다.',
    choices: [
      { text: '돈을 준다', effects: { traits: { ambition: -3, impulse: -3 }, toll: 6 }, result: '편지는 다음 해에도 왔다. 그다음 해에도.' },
      { text: '먼저 고백한다', hint: HINT, effects: { grade: -1, traits: { compassion: 3, devotion: 3 }, rank: -2, unflags: ['forged_grade'] }, result: '회랑은 고백을 용서하지 않는다. 다만 비밀보다 오래 기억하지도 않는다.' },
      { text: '편지를 보낸 자를 찾아낸다', effects: { traits: { impulse: 5, cold: 5 }, flags: ['blood_on_hands'] }, result: '감정관이었다. 장부의 원본은 그 사람과 함께 우물에 가라앉았다.' },
    ],
  },

  // ── 계층 이동
  {
    id: 'mv_vanguard',
    stage: 'youngAdult',
    when: { flags: ['royal_recruit'] },
    weight: 40,
    text: '아르벤 국경에서 전쟁이 터졌다. 왕실은 규격 외의 계약자를 선봉에 세웠다. 골목에서 올라온 아이가, 귀족 자제들 앞에서 깃발을 들었다.',
    choices: [
      { text: '맨 앞에서 돌격한다', effects: { traits: { impulse: 5, ambition: 5 }, rank: 1, toll: 8, flags: ['vanguard'] }, result: '국경의 언덕을 하루 만에 넘었다. 그날 이후 병사들은 {name}의 그림자를 깃발이라고 불렀다.' },
      { text: '부하들을 먼저 살린다', hint: HINT, effects: { traits: { compassion: 5, devotion: 3 }, flags: ['vanguard', 'beloved_commander'] }, result: '승리는 늦었다. 대신 돌아온 병사의 수가 가장 많은 부대가 {name}의 부대였다.' },
      { text: '후방에서 계약체만 내보낸다', effects: { traits: { cold: 5, devotion: -3 }, affinity: 5 }, result: '{contractor:은} 전장을 즐겼다. 돌아왔을 때 그것은 조금 더 커져 있었다.' },
    ],
  },
  {
    id: 'mv_knighted',
    stage: ['midlife', 'elder'],
    when: { flags: ['vanguard'] },
    weight: 40,
    text: '전쟁이 끝났다. 왕이 {name:을} 불렀다. 우물과 골목의 냄새가 아직 다 빠지지 않은 사람에게, 회랑이 작위를 내리겠다고 했다.',
    choices: [
      { text: '작위를 받는다', effects: { traits: { ambition: 4 }, rank: 1 }, result: '새 문장이 새겨진 반지는 무거웠다. 회랑의 귀족들은 {name}에게 정중했다. 등 뒤에서는 아니었지만.' },
      { text: '작위 대신 고향 골목의 그림자세 폐지를 청한다', hint: HINT, effects: { traits: { compassion: 6 }, flags: ['hometown_hero'] }, result: '왕은 한참 웃더니 허락했다. 골목에는 {name}의 이름을 딴 계단이 생겼다.' },
      { text: '아무것도 받지 않는다', effects: { traits: { ambition: -6 } }, result: '빚지지 않는 것이 회랑에서 살아남는 법이라는 것을, {name:은} 이미 알고 있었다.' },
    ],
  },
  {
    id: 'mv_smuggler',
    stage: ['youngAdult', 'midlife'],
    when: { rankMin: 3, rankMax: 5 },
    weight: 12,
    text: '밀수로 모은 돈이 상자 세 개를 채웠다. 계약소 뒷문에서는 그 돈으로 "등급 인증서"와 "가문 족보"를 판다고 했다. 사는 순간, 계단 몇 칸을 건너뛸 수 있다.',
    choices: [
      { text: '족보를 산다', effects: { traits: { ambition: 6 }, rank: 2, toll: 5, flags: ['bought_rank'] }, result: '새 이름으로 계단을 올랐다. 아무도 묻지 않았다. 모두 같은 방법으로 올라왔으니까.' },
      { text: '골목에 돌려준다', hint: HINT, effects: { traits: { compassion: 5, ambition: -4 } }, result: '그해 겨울, 재의 골목에서는 아무도 얼어 죽지 않았다.' },
      { text: '더 큰 판을 벌인다', effects: { traits: { impulse: 5, ambition: 4 }, flags: ['crime_lord', 'faction_predators'] }, result: '포식자 길드가 손을 내밀었다. 골목의 밤은 이제 {name}의 것이었다.' },
    ],
  },
  {
    id: 'mv_hidden_found',
    stage: ['youngAdult', 'midlife'],
    when: { flags: ['hidden_talent'] },
    weight: 40,
    text: '숨겨 온 재능이 들켰다. 왕실의 징병관과 포식자 길드의 중개인이 같은 날, 같은 골목에 나타났다.',
    choices: [
      { text: '이번에는 왕실을 따라간다', effects: { traits: { ambition: 5 }, rankAtLeast: 10, flags: ['royal_recruit'] }, result: '늦게 올라온 자에게 회랑은 더 차가웠다. 그래도 계단은 계단이었다.' },
      { text: '길드와 손잡는다', effects: { traits: { cold: 4, impulse: 3 }, rank: 1, flags: ['faction_predators'] }, result: '중개인은 {contractor}의 크기를 재고는 휘파람을 불었다.' },
      { text: '끝까지 숨는다', hint: HINT, effects: { traits: { suspicion: 4, ambition: -4 }, toll: 4 }, result: '{name:은} 우물 아래로 더 내려갔다. 재능은 쓰지 않으면 썩는다고, {contractor:이} 투덜거렸다.' },
    ],
  },
  {
    id: 'mv_fall',
    stage: ['midlife', 'elder'],
    when: { rankMin: 10, any: [{ flags: ['council_enemy'] }, { flags: ['dishonor'] }, { flags: ['family_rift'] }, { flags: ['throne_claim'] }] },
    weight: 30,
    text: '의회가 {name}의 이름을 장부에서 지우기로 했다. 죄목은 적혀 있지 않았다. 회랑에서는 죄목이 필요 없다.',
    choices: [
      { text: '회랑을 떠난다', hint: HINT, effects: { traits: { ambition: -5, cold: -3 }, rank: -4 }, result: '계단을 내려가는 데는 반나절이면 충분했다. 올라오는 데는 평생이 걸렸는데.' },
      { text: '남은 재산으로 버틴다', effects: { traits: { ambition: 4 }, toll: 8, rank: -1 }, result: '저택의 방이 하나씩 비어 갔다. 마지막에는 {name:과} {contractor}만 남았다.' },
      { text: '옛 동지를 팔아 자리를 지킨다', effects: { traits: { cold: 5, devotion: -5 }, affinity: 4 }, result: '의회는 만족했다. 동지의 이름이 대신 지워졌다. 그날 밤 {contractor:은} 오래 웃었다.' },
    ],
  },
  {
    id: 'mv_beggar_to_registry',
    stage: ['youngAdult', 'midlife'],
    when: { rankMax: 2, tierMin: { ambition: 2 } },
    weight: 14,
    text: '계약소가 하급 서기를 뽑는다는 공고를 붙였다. 조건은 글을 읽을 줄 알 것. 우물에서 글을 아는 사람은 열 명 중 하나였고, {name:은} 그 하나였다.',
    choices: [
      { text: '지원한다', effects: { traits: { ambition: 5 }, rankAtLeast: 6 }, result: '면접관은 {name}의 손톱 밑 흙을 오래 쳐다봤다. 그래도 합격 도장은 찍혔다.' },
      { text: '우물 아이들에게 글을 가르친다', hint: HINT, effects: { traits: { compassion: 5, ambition: -3 } }, result: '이듬해 공고에는 우물 출신 지원자가 일곱 명이었다.' },
    ],
  },
];
