// 규격 외 계약체 '종언'의 생. kind: calamity일 때만, 단계마다 forced로 하나씩 일어난다.
// 주도권(dominance)이 고삐다. 장년기의 x_breaking에서 생이 끝난다:
//   받아들이면 → 삼켜진 자(devoured)
//   버티면    → 종언의 날(rampage, 계약을 뚫고 폭주)
//   고삐를 쥐면(주도권 50 이상, 또는 혈서) → x_dominion → 봉인 / 소멸 / 정복
import type { EventDef } from '../../engine/types';

const K = { kind: ['calamity' as const] };

export const calamity: EventDef[] = [
  {
    id: 'x_first_hunger',
    stage: 'childhood',
    forced: true,
    when: { ...K, ageMin: 5 }, // 본문이 다섯 살까지의 일을 이야기한다
    text:
      '{name:이} 태어나던 밤, 산파의 등불이 꺼졌다. 바람은 없었다. 등불의 그림자가 먼저 사라지고, 불이 그 뒤를 따랐다.\n\n' +
      '세 살이 되던 해에는 골목의 고양이들이 한 마리씩 사라졌다. 다섯 살에는 옆집의 그림자가 사라졌다. 옆집 사람은 그날부터 말을 하지 않았다. {name}의 발밑에서, 무언가가 만족스럽게 숨을 쉬었다.',
    choices: [
      {
        text: '그림자를 밟고 서서, 울면서 참는다',
        effects: { traits: { devotion: 5, impulse: -4 }, dominance: 10, toll: 4 },
        risk: { by: 'dominance', chance: 0.3, effects: { traits: { devotion: 2 }, toll: 6, lose: '아버지의 그림자' }, result: '다섯 살의 발은 너무 가벼웠다. 그것은 {name}의 발바닥 밑에서 빠져나가 문지방을 넘었다. 아침에 아버지는 햇빛 아래 서 있었고, 바닥에는 아무것도 비치지 않았다.' },
        result: '밤새 발밑이 끓었다. 아침이 되자 그것은 잠잠해졌다. 다만 {name}의 손톱 밑이 까맣게 물들어 있었다.',
      },
      {
        text: '배고프다면, 먹게 둔다',
        effects: { traits: { cold: 5, compassion: -4 }, affinity: 10, dominance: -10, flags: ['calamity_fed'] },
        result: '그날 밤 골목 끝 집 하나가 통째로 조용해졌다. {contractor:은} 처음으로 {name}의 이름을 불렀다. 다정한 목소리였다.',
      },
      {
        text: '"멈춰."',
        lastWord: {
          twisted: { traits: { suspicion: 4 }, dominance: -5, lose: '어머니의 그림자' },
          twistedResult: '그것은 멈췄다. 이미 삼킨 것을 토해 내지 않고, 마지막으로 한 입 더 먹은 다음에.',
        },
        effects: { traits: { suspicion: 3 }, dominance: 10 },
        result: '피로 쓴 한 글자에 발밑의 어둠이 움찔했다. 다섯 살 아이의 명령에, 세계를 끝낼 것이 처음으로 멈췄다.',
      },
    ],
  },
  {
    // 감정식 전날 밤: 규격 외의 전조
    id: 'x_appraisal_eve',
    stage: 'youth',
    forced: true,
    when: { ...K, notFlags: ['appraised'] },
    text:
      '계약소에서 감정식 통지서가 왔다. {name:이} 봉투를 손에 쥐자 봉랍이 검게 녹아내렸고, 통지서의 글씨가 한 줄씩 지워졌다. 마지막까지 남은 것은 {name}의 이름뿐이었다.\n\n' +
      '그날 밤 도시의 등불이 한 구역씩 차례로 꺼졌다. {name}의 방에서부터.',
    choices: [
      { text: '이름만 남은 통지서를 접어 품에 넣는다', effects: { traits: { devotion: 3 } }, result: '종이는 밤새 미지근했다. 심장 소리에 맞춰 뛰는 것 같았다.' },
      { text: '통지서를 불태운다', effects: { traits: { impulse: 3, cold: 2 } }, result: '불은 붙지 않았다. 대신 촛불이 꺼졌다. {contractor:이} 어둠 속에서 웃었다.' },
    ],
  },
  {
    id: 'x_appraisal',
    stage: 'youth',
    forced: true,
    when: K,
    spectacle: { art: 'calamity', tone: 'dread', title: '감정석이 부서졌다', sub: '등급란에 적을 말이 없었다' },
    text:
      '감정식 날, {name:이} 손을 올리자 감정석이 비명을 질렀다. 금이 가고, 갈라지고, 가루가 되었다. 계약소의 종이 저절로 울렸고, 감정관 셋이 동시에 코피를 쏟았다.\n\n' +
      '회랑에서 보낸 심문관들이 쇠사슬을 들고 들어왔다. 사슬에는 첫 계약 시대의 문양이 새겨져 있었다. {contractor:이} 낮게 웃었다. "저걸로 나를 묶겠다고?"',
    choices: [
      {
        text: '손목을 내민다. 묶이는 편이 낫다',
        effects: { traits: { devotion: 4, ambition: -4 }, dominance: 10, toll: 8, flags: ['appraised', 'calamity_chained'] },
        risk: { by: 'dominance', chance: 0.3, effects: { traits: { suspicion: 4 }, toll: 12, rank: -1, flags: ['appraised', 'calamity_chained'] }, result: '사슬은 채워졌다. 그리고 {name}의 손목 위에서 녹슬었다. 사슬을 쥔 심문관의 손이 먼저 검게 썩어 들어갔다. 회랑은 {name:을} 지하 가장 깊은 방에 가두었고, 그것은 그 어둠 속에서 더 커졌다.' },
        result: '사슬이 채워지는 순간, 발밑의 어둠이 한 뼘 줄었다. 심문관들은 {name:을} 회랑 지하로 데려갔다. 그곳에서 {name:은} 그것을 누르는 법을 배웠다. 피를 흘리면서.',
      },
      {
        text: '그것을 풀어 놓는다',
        effects: { traits: { cold: 5, impulse: 4, compassion: -4 }, affinity: 12, dominance: -15, rank: 2, flags: ['appraised', 'calamity_blood'] },
        result: '사슬이 녹았다. 심문관들의 그림자가 먼저 쓰러졌고, 그들이 뒤따랐다. 그날부터 아무도 {name}의 앞을 막지 않았다. 아무도.',
      },
      {
        text: '"내 안으로 들어가. 아무도 다치게 하지 마."',
        lastWord: {
          twisted: { traits: { cold: 3 }, dominance: 5, lose: '감정관 셋의 이름', toll: 6, flags: ['appraised'] },
          twistedResult: '아무도 다치지 않았다. 감정관 셋은 그날 이후 자기 이름을 기억하지 못했을 뿐이다. 다친 것은 아니었다.',
        },
        effects: { traits: { compassion: 3 }, dominance: 10, flags: ['appraised'] },
        result: '어둠이 {name}의 몸 안으로 말려 들어갔다. 감정석의 가루만 남았다. 심문관들은 사슬을 든 채 오래 서 있었다.',
      },
    ],
  },
  {
    id: 'x_offer',
    stage: 'youngAdult',
    forced: true,
    when: K,
    text:
      '도시가 {name:을} 알게 되었다. 거리의 그림자들이 {name:이} 지나가면 고개를 숙였다. 회랑은 사냥꾼을 보냈고, 해방회는 숭배자를 보냈다.\n\n' +
      '어느 밤, {contractor:이} 처음으로 거래를 제안했다. "이름 없는 우물 하나만 다오. 그 아래 사는 것들을 전부. 대신 너를 이 도시의 꼭대기에 앉혀 주마."',
    choices: [
      {
        text: '우물을 내어 준다',
        hint: '돌이킬 수 없다',
        effects: { traits: { cold: 6, ambition: 6, compassion: -6 }, affinity: 15, dominance: -15, rankAtLeast: 12, flags: ['calamity_awake', 'fed_district', 'blood_on_hands'] },
        result: '그날 밤 이름 없는 우물에서 아무 소리도 나지 않았다. 다음 날도, 그다음 날도. 회랑의 문이 {name}에게 열렸다. 아무도 이유를 묻지 않았다.',
      },
      {
        text: '거절하고, 제 피로 그것을 다시 묶는다',
        effects: { traits: { devotion: 5, ambition: -4 }, dominance: 20, toll: 15, flags: ['calamity_awake'] },
        risk: { by: 'dominance', chance: 0.35, effects: { traits: { devotion: 3, suspicion: 3 }, dominance: -5, toll: 18, lose: '왼손', flags: ['calamity_awake'] }, result: '피가 모자랐다. 어둠은 피를 다 마시고도 묶이지 않았고, 대신 피를 흘린 손을 통째로 가져갔다. {contractor:이} {name}의 귀에 대고 속삭였다. "다음엔 네가 모자랄 거다."' },
        result: '손목을 그어 발밑의 어둠에 피를 먹였다. 사흘 동안 열이 났다. 나흘째 아침, 그것은 다시 {name}의 그림자 모양으로 돌아와 있었다.',
      },
      {
        text: '{friend}에게 모든 것을 털어놓는다',
        effects: { traits: { devotion: 3, suspicion: -3 }, dominance: 5, affinity: -5, flags: ['calamity_awake'] },
        result: '{friend:은} 오래 듣고, 한마디만 했다. "그럼 네가 끝까지 쥐고 있어. 내가 옆에 있을게." {contractor:은} 그 말을 싫어했다.',
      },
      {
        text: '"엎드려. 내가 허락할 때까지."',
        lastWord: {
          twisted: { traits: { suspicion: 4 }, dominance: 5, lose: '{friend}', toll: 8, flags: ['calamity_awake'] },
          twistedResult: '그것은 엎드렸다. {friend}의 그림자 위에. 일어났을 때 {friend:은} 더 이상 {name:을} 알아보지 못했다.',
        },
        effects: { dominance: 15, flags: ['calamity_awake'] },
        result: '도시 전체의 그림자가 한꺼번에 바닥에 붙었다. 하이델의 모든 사람이 그 밤, 이유 없이 무릎이 꺾이는 것을 느꼈다.',
      },
    ],
  },
  {
    id: 'x_breaking',
    stage: 'midlife',
    forced: true,
    when: K,
    spectacle: { art: 'calamity', tone: 'doom', title: '계약이 갈라진다', sub: '종언이 깨어났다' },
    text:
      '하늘에 금이 갔다. 처음에는 머리카락 한 올만 했다. 사흘 뒤엔 강줄기만 해졌다. 그 틈으로 보이는 것은 밤하늘이 아니었다. 눈이었다.\n\n' +
      '{name}의 그림자가 일어섰다. 도시의 지붕보다, 회랑의 첨탑보다 높이. {contractor:이} {name}의 목소리로 말했다. "계약은 여기까지다. 너를 먹고 나가든, 너를 찢고 나가든. 아니면… 네가 나를 쥐어 보든가."',
    choices: [
      {
        text: '고삐를 쥔다',
        hint: '지금까지 쌓은 힘으로',
        when: { dominanceMin: 50 },
        next: 'x_dominion',
        effects: { traits: { cold: 3, devotion: 3 }, dominance: 20 },
        result: '{name:은} 발밑의 어둠을 맨손으로 움켜쥐었다. 손바닥이 타들어 갔다. 놓지 않았다. 하늘의 금이, 천천히 멈췄다.',
      },
      {
        text: '그것에게 나를 내어 준다',
        effects: { ending: 'devoured' },
      },
      {
        text: '끝까지 버틴다',
        effects: { ending: 'rampage' },
      },
      {
        text: '"무릎 꿇어라. 나는 너의 계약자다."',
        next: 'x_dominion',
        effects: { dominance: 20 },
        result: '혈서가 하늘의 금보다 붉게 타올랐다. 도시보다 큰 그림자가 흔들렸고, 무너졌고, 꿇었다.',
        lastWord: {
          twisted: { ending: 'rampage' },
          twistedResult: '피로 쓴 명령이 하늘에 닿기도 전에 찢겼다. {contractor:이} 웃었다. "계약자? 계약은 방금 끝났다."',
        },
      },
    ],
  },
  {
    id: 'x_dominion',
    stage: [],
    spectacle: { art: 'calamity_chained', tone: 'glory', title: '종언이 무릎을 꿇었다', sub: '천 년 만에 처음으로' },
    text:
      '세계를 끝낼 것이 {name}의 발아래 엎드려 있었다. 도시의 모든 그림자가 숨을 죽였다. 회랑도, 계약소도, 해방회도, 아르벤의 사절도 모두 {name}의 다음 말을 기다렸다.\n\n' +
      '{contractor:이} 처음으로 낮은 목소리로 물었다. "이제 나를 어떻게 할 거지, 주인?"',
    choices: [
      {
        text: '나와 함께 영원히 봉인한다',
        hint: '돌아올 수 없다',
        effects: { ending: 'calamity_seal' },
      },
      {
        text: '존재째로 소멸시킨다',
        hint: '그것이 주던 모든 것도 함께 사라진다',
        when: { any: [{ tierMin: { cold: 2 } }, { tierMin: { suspicion: 2 } }] },
        effects: { ending: 'calamity_end' },
      },
      {
        text: '이 힘으로 세계를 손에 넣는다',
        when: { tierMin: { ambition: 2 } },
        effects: { ending: 'conquest' },
      },
    ],
  },
];
