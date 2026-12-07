// 삶의 결: 청년기·장년기·노년기. 일과 돈, 혼인, 빚, 전쟁, 폭동, 몰락과 재기, 늙음.
// 한 번의 선택으로 두세 계단이 오르내리는 갈림길을 곳곳에 둔다. 앞선 선택(위조 서류, 밀고, 판돈)이 뒤에서 돌아온다.
// 본문에는 되도록 계약체를 세우지 않는다(떠난 생에서도 나오도록). 계약체는 결과 문장에서만 고개를 든다.
import type { EventDef } from '../../engine/types';

const HINT = '이 선택은 마음에 흔적을 남긴다';
const WIT = [{ tierMin: { suspicion: 2 } }, { tierMin: { ambition: 2 } }, { tierMin: { cold: 2 } }] as const;

export const journey2: EventDef[] = [
  // ── 청년기 (20~34)
  {
    id: 'ja_marriage_up',
    stage: 'youngAdult',
    when: { rankMax: 11 },
    text: '중매쟁이가 혼처 둘을 들고 왔다. 하나는 두 계단 위 집안의 병약한 막내. 지참금 대신 집안의 이름을 준다. 다른 하나는 같은 골목에서 자란, 손이 거칠고 웃음이 큰 사람.',
    choices: [
      { text: '두 계단 위 집안과 혼인한다', effects: { traits: { ambition: 6, cold: 4 }, rank: 2, flags: ['married_up', 'partner'] }, result: '혼례는 회랑식으로 치러졌다. 신랑 쪽 하객 누구도 {name}의 가족에게 말을 걸지 않았다. 첫날밤, 배우자는 기침을 하며 "미안해요"라고 했다. 무엇이 미안한지는 둘 다 알았다.' },
      { text: '같은 골목의 그 사람과 혼인한다', hint: HINT, effects: { traits: { compassion: 5, devotion: 5 }, flags: ['married_love', 'partner'] }, result: '혼례 음식은 골목 사람들이 한 그릇씩 들고 왔다. 집은 여전히 좁았다. 밤이면 옆에서 큰 웃음소리가 났다.' },
      { text: '둘 다 거절한다', effects: { traits: { impulse: 4, suspicion: 3 } }, result: '중매쟁이는 혀를 차며 돌아갔다. "그 나이에 고르는 건 사치야." {name:은} 사치를 조금 더 누리기로 했다.' },
    ],
  },
  {
    id: 'ja_shop',
    stage: ['youngAdult', 'midlife'],
    when: { rankMin: 2, rankMax: 9 },
    text: '잿물 시장 모퉁이 가게가 매물로 나왔다. 그동안 모은 돈에 빚을 조금 보태면 살 수 있었다. 가게 하나면 골목 사람이 상인이 된다.',
    choices: [
      { text: '빚을 내서 가게를 산다', effects: { traits: { ambition: 6, devotion: 2 }, rankAtLeast: 5, flags: ['shop_owner', 'debt_owed'] }, result: '간판에 {name}의 이름을 새겼다. 첫 달은 적자였고, 셋째 달에 본전을 찾았다. 이름이 간판에 걸리니, 골목 사람들이 {name:을} "주인"이라고 불렀다.' },
      { text: '빚 없이, 노점부터 시작한다', effects: { traits: { suspicion: 4, devotion: 3 }, flags: ['stall_owner'] }, result: '천막 한 장과 좌판 하나. 비가 오면 장사를 접었다. 느렸지만 빚쟁이가 문을 두드리는 일은 없었다.' },
      { text: '가게 주인을 속여 값을 반으로 깎는다', when: { any: [...WIT] }, effects: { traits: { cold: 5, suspicion: 4 }, rankAtLeast: 5, flags: ['shop_owner'] }, result: '주인은 가게 밑으로 우물 물이 샌다는 소문을 믿었다. 소문을 퍼뜨린 사람이 누군지는 몰랐다. 반값에 산 가게는 멀쩡했다.' },
    ],
  },
  {
    id: 'ja_loan_shark',
    stage: ['youngAdult', 'midlife'],
    when: { flags: ['debt_owed'] },
    weight: 18,
    text: '빚쟁이가 사람을 바꿨다. 새로 온 수금원은 이자 장부를 펼치더니 손가락으로 {name}의 이름을 두드렸다. "원금은 그대로인데 이자가 원금보다 많네. 이번 달까지야."',
    choices: [
      { text: '가진 것을 다 팔아 갚는다', effects: { traits: { devotion: 4, cold: 3 }, rank: -2, unflags: ['debt_owed'], lose: '집과 살림' }, result: '빚은 끝났다. 집도 끝났다. 짐을 들고 두 계단 아래 셋방으로 내려가는 길, 이상하게 걸음이 가벼웠다.' },
      { text: '수금원을 매수해 장부를 고친다', when: { any: [...WIT] }, effects: { traits: { suspicion: 5, cold: 4 }, unflags: ['debt_owed'], flags: ['bribed_collector'] }, result: '장부의 숫자 하나가 바뀌었다. 수금원은 다음 달부터 {name}의 집을 지나쳤다. 그 대신 이제 그 수금원이 {name}의 비밀을 쥐었다.' },
      { text: '도망친다', effects: { traits: { impulse: 6, suspicion: 4 }, rank: -1, flags: ['fled_debt'] }, result: '한밤중에 짐을 쌌다. 다른 골목, 다른 이름. 빚은 장부에 남았고, {name}의 옛 이름도 장부에 남았다.' },
      { text: '계약의 힘으로 빚을 지운다', effects: { traits: { ambition: 3 }, toll: 10, unflags: ['debt_owed'] }, result: '다음 날 수금원이 장부를 펼쳤을 때 {name}의 줄은 비어 있었다. 수금원은 그 빈칸을 한참 쳐다보다 장부를 덮었다. {name:은} 그날 무언가가 몸에서 빠져나간 것을 느꼈다.' },
    ],
  },
  {
    id: 'ja_war',
    stage: ['youngAdult', 'midlife'],
    text: '회랑이 이웃 도시와 전쟁을 시작했다. 징병관이 골목마다 명단을 붙였다. 계약자는 전장에서 쓸모가 있다. 돌아오면 공을 세운 만큼 계단을 올려 준다고 했다.',
    choices: [
      { text: '자원해서 나간다', when: { gradeMin: 4 }, effects: { traits: { impulse: 5, ambition: 5 }, toll: 6, rank: 2, flags: ['war_veteran'] }, result: '세 번의 전투에서 {name}의 그림자가 적의 진형을 찢었다. 귀환 행진에서 {name}의 이름이 불렸다. 훈장은 무거웠고, 꿈은 더 무거웠다.' },
      { text: '자원해서 나간다', when: { gradeMax: 3 }, effects: { traits: { impulse: 5, devotion: 4 }, toll: 12, flags: ['war_veteran'], lose: '왼쪽 귀의 소리' }, result: '등급 낮은 계약자들은 맨 앞줄에 섰다. 방패 대신이었다. {name:은} 살아 돌아온 열 명 중 하나였다. 훈장은 없었다. 왼쪽 귀가 더는 들리지 않았다.' },
      { text: '보급 장부를 맡아 뒤에서 이득을 챙긴다', when: { any: [...WIT] }, effects: { traits: { cold: 6, ambition: 4 }, rank: 2, flags: ['war_profiteer'] }, result: '전선에는 썩은 빵이 갔고, 좋은 빵은 시장에 갔다. 전쟁이 끝났을 때 {name:은} 두 계단 위에 집을 샀다. 그 집의 창문으로는 귀환병들의 행렬이 보였다.' },
      { text: '숨는다', effects: { traits: { suspicion: 5, cold: 3 }, rank: -1, flags: ['draft_dodger'] }, result: '징병이 끝날 때까지 우물 셋째 사다리 아래에서 한 철을 숨어 지냈다. 올라왔을 때 명단에서 {name}의 이름 옆에 붉은 줄이 그어져 있었다.' },
    ],
  },
  {
    id: 'ja_forged_exposed',
    stage: ['youngAdult', 'midlife', 'elder'],
    when: { flags: ['forged_papers'] },
    weight: 22,
    text: '계약소 감찰관이 등록 서류를 일제히 재조사한다는 공고가 붙었다. 인장 하나하나를 돋보기로 본다고 했다. 서랍 속의 그 서류가 다시 숨 쉬기 시작했다.',
    choices: [
      { text: '감찰관에게 뇌물을 쓴다', effects: { traits: { suspicion: 5, cold: 3 }, toll: 4, rank: -1 }, result: '뇌물은 받아들여졌다. 서류는 통과했지만 값이 컸다. 모아 둔 것의 절반이 감찰관의 주머니로 갔다.' },
      { text: '기다린다. 설마 내 차례까지 오겠어', effects: { traits: { impulse: 4 }, rank: -3, unflags: ['forged_papers'], flags: ['exposed_forger'] }, result: '세 번째 달에 왔다. 감찰관은 인장의 번진 자리를 손톱으로 긁었다. 그날 {name:은} 세 계단을 한꺼번에 굴러떨어졌다. 거짓으로 오른 계단은 내려올 때 더 길었다.' },
      { text: '먼저 자수하고, 위조범들의 명단을 넘긴다', effects: { traits: { cold: 6, ambition: 3 }, rank: -1, unflags: ['forged_papers'], flags: ['informer'] }, result: '감찰관은 명단을 받고 {name}의 처벌을 한 계단으로 줄여 주었다. 명단 속 사람들은 그렇지 못했다.' },
    ],
  },
  {
    id: 'ja_patron',
    stage: ['youngAdult', 'midlife'],
    when: { rankMin: 4, rankMax: 11 },
    text: '회랑의 한 의원이 {name:을} 연회에 불렀다. 술잔을 건네며 그가 말했다. "자네 같은 사람이 필요하네. 내 일을 해 주면, 계단은 내가 놓아 주지."',
    choices: [
      { text: '의원의 사람이 된다', effects: { traits: { ambition: 6, devotion: 3 }, rank: 2, flags: ['patron_bound'] }, result: '다음 달 {name}의 이름이 두 계단 위 명부로 옮겨졌다. 그 뒤로 의원은 가끔 밤늦게 사람을 보내 일을 시켰다. 묻지 않는 것이 일의 일부였다.' },
      { text: '의원의 약점부터 캐고 대답한다', when: { any: [...WIT] }, effects: { traits: { suspicion: 6, cold: 4 }, rank: 1, flags: ['holds_secrets'] }, result: '의원은 우물 쪽에 사생아가 있었다. {name:은} 대답 대신 그 아이의 이름을 말했다. 의원은 한참 웃더니 조건을 바꿨다. 이제는 서로가 서로를 쥐고 있었다.' },
      { text: '정중히 거절한다', hint: HINT, effects: { traits: { devotion: 4, suspicion: 3 } }, result: '의원은 어깨를 으쓱했다. 그날 연회장을 나서며, {name:은} 자기 자리를 대신 차지할 사람이 벌써 의원 옆에 서 있는 것을 보았다.' },
    ],
  },
  {
    id: 'ja_bridge',
    stage: ['youngAdult', 'midlife'],
    text: '대계단 중턱의 오래된 다리가 무너졌다. 사람들이 난간에 매달려 있었다. 경비대는 회랑 쪽 사람부터 끌어올렸다.',
    choices: [
      { text: '아래쪽 사람들부터 끌어올린다', hint: HINT, effects: { traits: { compassion: 6, impulse: 4 }, toll: 4, rank: 1, flags: ['bridge_hero'] }, result: '일곱 명을 끌어올렸다. 그중 하나가 신문 기자였다. 다음 날 하이델 전체가 {name}의 이름을 알았다. 계약소는 마지못해 표창장을 주었다.' },
      { text: '회랑 사람을 구하고 사례를 받는다', effects: { traits: { ambition: 5, cold: 4 }, rank: 2 }, result: '구한 사람은 대가문의 셋째 부인이었다. 사례는 넉넉했고, 그 집안의 추천장은 더 넉넉했다. 다리 아래로 떨어진 사람들의 이름은 끝내 기록되지 않았다.' },
      { text: '구경꾼들의 주머니를 턴다', effects: { traits: { cold: 6, impulse: 3 } }, result: '모두가 다리를 보고 있었다. 아무도 자기 주머니를 보지 않았다. 그날 저녁 {name:은} 혼자 오래 술을 마셨다.' },
    ],
  },
  {
    id: 'ja_trial',
    stage: ['youngAdult', 'midlife'],
    text: '이웃의 창고에서 불이 났고, 누군가 {name:을} 방화범으로 지목했다. 계약소 법정은 증거보다 신분을 먼저 본다.',
    choices: [
      { text: '진범을 직접 찾아낸다', when: { any: [{ tierMin: { suspicion: 2 } }, { tierMin: { devotion: 2 } }] }, effects: { traits: { suspicion: 5, devotion: 3 } }, result: '창고 주인이 보험금을 노리고 직접 불을 질렀다. {name:은} 기름 장수의 장부에서 그 이름을 찾아냈다. 법정은 사과하지 않았다. 대신 판결문의 이름만 바꿨다.' },
      { text: '돈으로 증인을 산다', effects: { traits: { cold: 5, ambition: 2 }, rank: -1 }, result: '증인들은 갑자기 {name:을} 그날 밤 술집에서 보았다고 기억해 냈다. 무죄였다. 모은 돈의 대부분과 함께.' },
      { text: '억울하지만 판결을 받아들인다', effects: { traits: { devotion: 4, cold: 4 }, rank: -2, toll: 4, flags: ['convicted'] }, result: '두 해의 노역. 돌을 나르는 동안 {name:은} 진범이 누군지 알게 되었다. 아무에게도 말하지 않았다. 말해도 소용없다는 걸 배웠으니까.' },
    ],
  },
  {
    id: 'ja_strike',
    stage: ['youngAdult', 'midlife'],
    when: { rankMax: 8 },
    text: '재의 골목의 염색공들이 일손을 놓았다. 하루 열여섯 시간, 잿물에 손이 녹는데 품삯은 십 년째 그대로였다. 길드는 파업에 끼는 자는 다시 일을 못 하게 하겠다고 했다.',
    choices: [
      { text: '앞장선다', hint: HINT, effects: { traits: { impulse: 5, compassion: 5 }, flags: ['strike_leader'] }, result: '열하루 만에 길드가 품삯을 올렸다. 열이틀째 되던 날, {name:은} 길드의 명단에서 이름이 지워졌다. 사람들은 {name:을} 위해 돈을 걷었다.' },
      { text: '길드 편에 서서 파업을 깬다', effects: { traits: { cold: 5, ambition: 5 }, rank: 1, flags: ['strikebreaker'] }, result: '빈 자리를 채울 사람들을 데려왔다. 길드는 {name:을} 감독으로 올렸다. 골목 사람들은 감독에게 인사하지 않았다.' },
      { text: '양쪽을 오가며 협상을 붙인다', when: { any: [{ tierMin: { suspicion: 2 } }, { tierMin: { devotion: 2 } }] }, effects: { traits: { suspicion: 4, devotion: 4 }, rank: 1 }, result: '품삯은 반만 올랐고, 아무도 잘리지 않았다. 아무도 완전히 만족하지 않았다. 그게 좋은 협상이라는 걸 {name:은} 그때 배웠다.' },
    ],
  },
  {
    id: 'ja_auction',
    stage: ['youngAdult', 'midlife'],
    when: { rankMin: 5 },
    text: '계약소 지하에서 비밀 경매가 열렸다. 주인이 죽은 계약서들. 운이 좋으면 남이 쌓아 둔 것을 싸게 넘겨받는다. 운이 나쁘면 남의 빚까지 넘겨받는다.',
    choices: [
      { text: '가장 두꺼운 계약서에 전부 건다', effects: { traits: { ambition: 6, impulse: 5 } }, result: '봉인이 뜯겼다.', next: 'ja_auction_open' },
      { text: '죽은 이의 가족에게 계약서를 돌려준다', hint: HINT, effects: { traits: { compassion: 6, devotion: 3 } }, result: '경매값의 두 배를 치르고 사서, 우물 아래 한 노파에게 갖다주었다. 노파는 그것을 불에 넣고 처음으로 편히 잠들었다.' },
      { text: '구경만 하고, 누가 무엇을 샀는지 적는다', effects: { traits: { suspicion: 5, cold: 2 }, flags: ['holds_secrets'] }, result: '회랑의 의원 셋, 신전의 사제 하나, 감찰관 둘. 그날 {name}의 수첩은 어떤 계약서보다 비싸졌다.' },
    ],
  },
  {
    id: 'ja_auction_open',
    stage: [],
    text: '두꺼운 계약서의 봉인을 뜯자, 안에서 오래된 이름들이 줄줄이 흘러나왔다. 누군가 평생 쌓아 올린 것이었다.',
    choices: [
      { text: '첫 장을 읽는다', when: { any: [{ tierMin: { suspicion: 2 } }, { gradeMin: 4 }] }, effects: { rank: 3, toll: 4 }, result: '죽은 상인이 쌓은 거래망이었다. 하룻밤 사이에 시장 상인 셋이 {name}에게 빚진 사람이 되었다. 계단 세 칸이 한 번에 발밑으로 들어왔다.' },
      { text: '첫 장을 읽는다', when: { tierMax: { suspicion: 1 }, gradeMax: 3 }, effects: { rank: -2, toll: 8, lose: '모은 재산', flags: ['debt_owed'] }, result: '빚이었다. 죽은 자가 남긴, 이자가 이자를 낳은 빚. 계약서는 이제 {name}의 이름으로 다시 적혔다.' },
    ],
  },
  {
    id: 'ja_spy',
    stage: ['youngAdult', 'midlife'],
    when: { notFlags: ['faction_inspectors'], rankMax: 9 },
    text: '감찰관 하나가 술집에서 {name}의 옆자리에 앉았다. "자네 골목에서 무슨 말들이 오가는지 알려 주면, 자네 이름은 장부에서 늘 깨끗할 걸세."',
    choices: [
      { text: '정보원이 된다', effects: { traits: { cold: 5, suspicion: 4 }, rank: 1, flags: ['informer'] }, result: '한 달에 한 번, 이름 몇 개를 적어 냈다. 그 이름들이 하나씩 골목에서 사라졌다. {name}의 이름은 늘 깨끗했다.' },
      { text: '거짓 정보를 흘려 감찰관을 이용한다', when: { any: [...WIT] }, effects: { traits: { suspicion: 6, ambition: 4 }, rank: 1, flags: ['double_agent'] }, result: '감찰관이 쫓은 것은 {name}의 경쟁자들이었다. 일 년 만에 시장의 자리 셋이 비었고, {name:이} 그 자리를 채웠다.' },
      { text: '술을 엎고 자리를 뜬다', effects: { traits: { impulse: 5, devotion: 3 } }, result: '감찰관은 웃으며 젖은 소매를 털었다. 그날 이후 {name}의 집에는 한 달에 한 번 세무관이 왔다.' },
    ],
  },
  {
    id: 'ja_windfall',
    stage: ['youngAdult', 'midlife'],
    weight: 6,
    text: '이름도 처음 듣는 먼 친척이 죽었다. 계약소에서 편지가 왔다. 유산을 받으려면 친척의 남은 대가도 함께 받아야 한다고 했다.',
    choices: [
      { text: '둘 다 받는다', effects: { traits: { ambition: 5 }, rank: 2, toll: 10 }, result: '집 한 채와 가게 둘이 생겼다. 그날 밤 {name}의 그림자 옆에 낯선 그림자 하나가 잠깐 서 있다가 사라졌다.' },
      { text: '거절한다', effects: { traits: { suspicion: 5, cold: 2 } }, result: '유산은 다음 친척에게 넘어갔다. 그 친척은 일 년 뒤 부자가 되었고, 이 년 뒤 죽었다.' },
      { text: '유산만 받고 대가는 떼어 낼 방법을 찾는다', when: { any: [...WIT] }, effects: { traits: { suspicion: 5, ambition: 5 }, rank: 1, toll: 4 }, result: '계약소 서기 하나가 방법을 알았다. 유산의 절반이 서기의 몫이 되었고, 대가의 절반이 장부에서 지워졌다. 나머지 절반은 어디로 갔는지 아무도 몰랐다.' },
    ],
  },
  {
    id: 'ja_tavern',
    stage: ['youngAdult', 'midlife'],
    when: { rankMax: 9 },
    text: '술집에서 회랑의 젊은 기사 둘이 시중드는 아이를 괴롭히고 있었다. 아이의 손목이 꺾여 있었다. 다른 손님들은 모두 잔만 내려다보았다.',
    choices: [
      { text: '끼어든다', hint: HINT, effects: { traits: { impulse: 6, compassion: 5 }, toll: 4, rank: -1 }, result: '기사 하나의 코를 부러뜨렸다. 다음 날 경비대가 {name:을} 데려갔다. 회랑 사람에게 손을 댄 값은 비쌌다. 아이는 그 뒤로 매일 감옥 창문 밑에 와서 서 있었다.' },
      { text: '기사들에게 술을 사며 말을 돌린다', effects: { traits: { suspicion: 3, devotion: 3 } }, result: '기사들은 금세 아이를 잊고 {name}의 이야기에 웃었다. 아이는 그 틈에 빠져나갔다. 공짜는 아니었다. 그날 술값은 {name}의 한 달 치였다.' },
      { text: '잔만 내려다본다', effects: { traits: { cold: 5 } }, result: '기사들이 떠난 뒤 아이가 바닥의 깨진 잔을 치웠다. {name}의 발치에서 한 번 멈췄다가, 아무 말 없이 지나갔다.' },
    ],
  },
  {
    id: 'ja_well_collapse',
    stage: ['youngAdult', 'midlife'],
    when: { district: ['well', 'ash'] },
    text: '우물 둘째 층이 무너졌다. 사다리 셋이 한꺼번에 끊어지고, 아래에서 사람 소리가 났다. 계약소는 구조대를 보내지 않았다. "그 층은 장부에 없다"고 했다.',
    choices: [
      { text: '밧줄을 들고 내려간다', hint: HINT, effects: { traits: { compassion: 6, devotion: 4 }, toll: 6, flags: ['well_hero'] }, result: '사흘 동안 열한 명을 끌어올렸다. 그중 아홉은 장부에 이름이 없는 사람들이었다. 그들은 {name:을} "사다리"라고 불렀다.' },
      { text: '구조를 돕는 대신 사다리 값을 받는다', effects: { traits: { cold: 6, ambition: 4 }, rank: 1 }, result: '한 사람 끌어올리는 데 은화 한 닢. 돈이 있는 사람부터 올라왔다. 그 돈으로 {name:은} 골목에 방을 얻었다.' },
      { text: '계약소에 몰려가 구조대를 요구한다', effects: { traits: { impulse: 6, compassion: 3 }, flags: ['marked_agitator'] }, result: '백 명이 계약소 앞에 모였다. 구조대는 끝내 오지 않았지만, 다음 해 우물 사다리 예산이 처음으로 장부에 올랐다. {name}의 이름도 감찰관 장부에 올랐다.' },
    ],
  },
  {
    id: 'ja_stair_tax',
    stage: ['youngAdult', 'midlife'],
    when: { rankMax: 8 },
    text: '계단 통행세가 두 배로 올랐다. 위로 일하러 가는 사람은 하루 품삯의 절반을 계단에 내야 했다. 골목 사람들이 지하 수로로 몰래 오르내리기 시작했다.',
    choices: [
      { text: '수로 길잡이가 된다', effects: { traits: { impulse: 4, compassion: 3 }, flags: ['smuggler'] }, result: '한 사람당 동전 한 닢. 통행세의 십분의 일이었다. 사람들은 {name:을} 축복했고, 경비대는 {name:을} 찾았다.' },
      { text: '수로를 경비대에 알리고 포상을 받는다', effects: { traits: { cold: 6, ambition: 4 }, rank: 1, flags: ['informer'] }, result: '수로 입구에 쇠창살이 박혔다. 그날 수로 안에 있던 사람들이 어떻게 되었는지는 아무도 말하지 않았다.' },
      { text: '꼬박꼬박 낸다', effects: { traits: { devotion: 4, cold: 2 } }, result: '하루의 절반을 계단에 바쳤다. 일 년이 지나자 계단의 돌이 {name}의 발 모양으로 닳은 것 같았다.' },
    ],
  },
  {
    id: 'ja_house_fire',
    stage: ['youngAdult', 'midlife'],
    when: { any: [{ flags: ['shop_owner'] }, { flags: ['stall_owner'] }] },
    text: '새벽에 {name}의 가게에 불이 났다. 잿더미 앞에 서 있는데, 경쟁 가게 주인이 위로하러 왔다. 그의 소매에서 기름 냄새가 났다.',
    choices: [
      { text: '복수한다', effects: { traits: { impulse: 6, cold: 5 }, toll: 4 }, result: '한 달 뒤 경쟁 가게도 불탔다. 사람이 하나 다쳤다. {name}의 손에서도 한동안 기름 냄새가 빠지지 않았다.' },
      { text: '처음부터 다시 쌓는다', hint: HINT, effects: { traits: { devotion: 6, ambition: 3 }, rank: -1 }, result: '천막 한 장부터 다시 시작했다. 단골들이 하나둘 천막으로 찾아왔다. 경쟁 가게 주인은 그 천막 앞을 지날 때마다 걸음을 서둘렀다.' },
      { text: '증거를 모아 길드에 넘긴다', when: { any: [{ tierMin: { suspicion: 2 } }, { tierMin: { devotion: 2 } }] }, effects: { traits: { suspicion: 5, devotion: 3 }, rank: 1 }, result: '기름 장수의 장부, 야경꾼의 증언, 타다 남은 성냥. 길드는 경쟁 가게를 {name}에게 넘기라고 판결했다. 잿더미는 두 배가 되어 돌아왔다.' },
    ],
  },

  // ── 장년기 (35~54)
  {
    id: 'jm_council',
    stage: 'midlife',
    when: { rankMin: 7, rankMax: 12 },
    text: '의회에 빈자리가 났다. 표는 열세 장. 일곱 장이면 의원이 된다. 의원이 되면 계단은 더 이상 오르는 것이 아니라, 놓는 것이 된다.',
    choices: [
      { text: '표를 산다', effects: { traits: { ambition: 6, cold: 5 }, rank: 2, flags: ['council_seat', 'bought_votes'] }, result: '일곱 장이 정확히 일곱 개의 금화 주머니였다. 취임식에서 {name:은} 정직과 계단의 공정함에 대해 연설했다. 박수가 길었다.' },
      { text: '표 대신 약점을 모은다', when: { any: [...WIT] }, effects: { traits: { suspicion: 6, cold: 4 }, rank: 2, flags: ['council_seat', 'holds_secrets'] }, result: '돈은 한 푼도 쓰지 않았다. 일곱 명은 모두 {name:을} 찍었다. 회의장에서 그들은 {name}의 눈을 피했다.' },
      { text: '정직하게 연설로 겨룬다', hint: HINT, effects: { traits: { devotion: 5, compassion: 3 } }, result: '네 표를 얻었다. 졌다. 그러나 표를 준 넷은 평생 {name}의 편이었고, 회랑에서 그만한 사람을 넷 가진 이는 드물었다.' },
      { text: '빈자리를 탐내는 자들끼리 싸우게 둔다', effects: { traits: { cold: 4, suspicion: 4 } }, result: '후보 둘이 서로의 비리를 폭로하다 함께 몰락했다. 셋째 후보가 의원이 되었다. 그는 {name}에게 고맙다는 편지를 보냈다.' },
    ],
  },
  {
    id: 'jm_crash',
    stage: 'midlife',
    when: { rankMin: 4 },
    text: '잿물 시장의 큰 상회 하나가 하룻밤 사이에 무너졌다. 상회에 돈을 맡긴 사람들이 문 앞에 줄을 섰다. {name}의 돈도 그 상회에 있었다.',
    choices: [
      { text: '남들보다 먼저 줄 맨 앞에 선다', when: { any: [{ tierMin: { suspicion: 2 } }, { tierMin: { impulse: 2 } }] }, effects: { traits: { impulse: 4, cold: 4 } }, result: '새벽 세 시에 갔다. 맨 앞에서 열 번째. 돈의 대부분을 건졌다. 뒤에 선 수백 명은 그렇지 못했다.' },
      { text: '버틴다. 상회는 다시 일어설 것이다', effects: { traits: { devotion: 5, impulse: -3 }, rank: -2, lose: '맡긴 재산' }, result: '상회는 일어서지 않았다. 일 년 뒤 계약소가 남은 돈을 나눠 주었다. 맡긴 것의 열에 하나였다.' },
      { text: '무너진 상회의 빚 문서를 헐값에 산다', when: { any: [...WIT] }, effects: { traits: { cold: 6, ambition: 5 }, rank: 2 }, result: '모두가 휴지라고 했다. 삼 년 뒤 상회의 지하 금고에서 회랑의 금괴가 나왔다. 빚 문서는 금이 되었다.' },
    ],
  },
  {
    id: 'jm_revolt',
    stage: 'midlife',
    text: '골목에서 폭동이 일어났다. 사람들이 계약소 창고를 부수고 장부를 태웠다. 경비대가 대계단을 막았다. 오늘 밤, 하이델의 계단이 어느 쪽으로 기울지 아무도 몰랐다.',
    choices: [
      { text: '폭동에 가담한다', when: { rankMax: 7 }, hint: HINT, effects: { traits: { impulse: 6, compassion: 4 }, toll: 4 }, result: '불타는 장부 더미 앞에서 사람들이 {name}의 이름을 연호했다.', next: 'jm_revolt_end' },
      { text: '경비대를 도와 진압한다', effects: { traits: { cold: 6, devotion: 3 }, rank: 2, flags: ['crushed_revolt'] }, result: '새벽에 골목은 조용해졌다. 회랑은 {name:을} 두 계단 올려 주었다. 골목의 벽에는 {name}의 이름 위로 붉은 칠이 칠해졌다.' },
      { text: '불타는 계약소에서 장부 하나를 빼돌린다', when: { any: [...WIT] }, effects: { traits: { suspicion: 6, ambition: 5 }, rank: 1, flags: ['holds_secrets'] }, result: '불길 속에서 감찰관 원장의 한 권을 품에 넣었다. 회랑 가문 셋의 오래된 비밀이 적혀 있었다. 폭동이 누구 편으로 끝나든, {name:은} 이긴 쪽이었다.' },
      { text: '문을 잠그고 가족을 지킨다', effects: { traits: { devotion: 5, suspicion: 3 } }, result: '밤새 창문 너머로 불빛과 비명이 오갔다. 아침이 되자 계단은 그대로였다. 바뀐 것은 골목의 빈집 수였다.' },
    ],
  },
  {
    id: 'jm_revolt_end',
    stage: [],
    text: '사흘째 되는 밤, 회랑에서 협상단이 내려왔다. 폭도들은 대표를 원했다. 모두의 눈이 {name}에게 쏠렸다.',
    choices: [
      { text: '대표로 나선다', when: { any: [{ tierMin: { devotion: 2 } }, { tierMin: { ambition: 2 } }] }, effects: { traits: { devotion: 4, ambition: 4 }, rank: 3, flags: ['revolt_leader'] }, result: '통행세는 반으로 줄었고, 우물에 사다리 예산이 생겼다. 회랑은 {name:을} 골목의 대표로 의회 말석에 앉혔다. 세 계단을 단숨에 올랐다. 감시와 함께.' },
      { text: '대표를 미루고 뒤로 빠진다', effects: { traits: { suspicion: 5, cold: 3 } }, result: '대표로 나선 사람은 협상 사흘 뒤 강에서 발견되었다. {name:은} 그 이름을 가슴에 묻었다.' },
      { text: '대표로 나섰다가, 몰래 회랑과 거래한다', when: { any: [...WIT] }, effects: { traits: { cold: 6, ambition: 6 }, rank: 3, flags: ['sold_revolt'] }, result: '협상문에는 아무것도 바뀌지 않았다. 대신 {name}의 이름이 회랑 명부에 올랐다. 골목 사람들이 진실을 알기까지는 몇 년이 걸렸다.' },
    ],
  },
  {
    id: 'jm_scandal',
    stage: 'midlife',
    when: { rankMin: 9 },
    text: '회랑 신문에 {name}에 관한 기사가 실렸다. 사실과 거짓이 반씩 섞여 있었다. 내일 의회가 열리면 누군가 그 신문을 흔들 것이다.',
    choices: [
      { text: '신문사를 사들인다', effects: { traits: { ambition: 5, cold: 5 }, toll: 4 }, result: '다음 날 신문은 정정 기사를 냈다. 그 다음 날부터는 {name}의 경쟁자에 관한 기사가 실렸다.' },
      { text: '사실인 절반을 스스로 인정한다', hint: HINT, effects: { traits: { devotion: 5, impulse: 3 }, rank: -1 }, result: '의회는 술렁였다. 한 계단 내려갔다. 그러나 거짓인 절반을 퍼뜨린 자가 누군지 모두가 알게 되었고, 그자는 세 계단 내려갔다.' },
      { text: '더 큰 추문을 터뜨려 덮는다', when: { flags: ['holds_secrets'] }, effects: { traits: { cold: 6, suspicion: 4 } }, result: '이튿날 아침, 의장의 사생아 이야기가 모든 신문 일면을 덮었다. {name}의 기사는 셋째 면 구석으로 밀렸다. 의장은 {name:을} 오래 쳐다보았다.' },
      { text: '버틴다', effects: { traits: { cold: 4 }, rank: -2 }, result: '의회는 {name}의 명부를 두 계단 아래로 옮기는 안건을 통과시켰다. 표결은 십 분도 걸리지 않았다.' },
    ],
  },
  {
    id: 'jm_apprentice',
    stage: 'midlife',
    text: '우물에서 올라온 아이 하나가 {name}의 문 앞에 매일 앉아 있었다. 일을 가르쳐 달라고 했다. 눈빛이 젊은 날의 {name:과} 닮아 있었다.',
    choices: [
      { text: '제자로 받는다', hint: HINT, effects: { traits: { compassion: 5, devotion: 5 }, flags: ['took_apprentice'] }, result: '아이는 빨리 배웠다. 너무 빨라서 가끔 무서웠다. 십 년 뒤 그 아이가 {name}의 이름을 간판 맨 위에 새겼다.' },
      { text: '심부름꾼으로만 부린다', effects: { traits: { cold: 4, ambition: 3 } }, result: '아이는 불평 없이 일했다. 어느 날 사라졌다. 몇 년 뒤 경쟁 가게의 주인이 되어 있었다. {name}의 단골 장부를 외워서.' },
      { text: '돈을 쥐여 주고 돌려보낸다', effects: { traits: { compassion: 3, suspicion: 3 } }, result: '아이는 돈을 받지 않았다. 다음 날도 문 앞에 앉아 있었다. 그다음 날은 없었다.' },
    ],
  },
  {
    id: 'jm_famine',
    stage: ['midlife', 'youngAdult'],
    text: '흉년이 들었다. 회랑은 곡물 창고를 잠갔다. 골목에서는 빵 한 덩이 값이 하루 품삯을 넘었다. {name}의 창고에는 겨울을 날 만큼의 곡식이 있었다.',
    choices: [
      { text: '곡식을 비싸게 판다', effects: { traits: { cold: 6, ambition: 5 }, rank: 2, flags: ['famine_profiteer'] }, result: '겨울 동안 {name}의 금고는 두 배가 되었다. 봄이 오자 골목의 아이 수가 줄어 있었다.' },
      { text: '곡식을 나눈다', hint: HINT, effects: { traits: { compassion: 7, devotion: 3 }, rank: -1, flags: ['fed_alley'] }, result: '창고는 한 달 만에 비었다. {name}의 가족도 봄까지 죽을 먹었다. 그해 겨울 골목에서 굶어 죽은 사람은 없었다.' },
      { text: '회랑의 곡물 창고를 턴다', when: { tierMin: { impulse: 2 } }, effects: { traits: { impulse: 6, compassion: 4 }, toll: 6, flags: ['marked_agitator'] }, result: '수레 셋 분량이었다. 골목 사람들은 아무것도 묻지 않고 곡식을 받았다. 경비대는 범인을 끝내 찾지 못했다. 찾지 않은 것인지도 몰랐다.' },
    ],
  },
  {
    id: 'jm_hometown',
    stage: 'midlife',
    when: { district: ['well', 'ash', 'registry'] }, // 회랑 태생은 '내려갈' 골목이 없다
    text: '오랜만에 태어난 골목에 내려갔다. 살던 집에는 모르는 가족이 살고 있었다. 문 앞에서 아이 하나가 {name:을} 빤히 쳐다보았다.',
    choices: [
      { text: '아이에게 돈을 쥐여 준다', effects: { traits: { compassion: 4, devotion: 2 } }, result: '아이는 돈을 받아 들고 집 안으로 뛰어 들어갔다. 안에서 어머니의 목소리가 들렸다. "누가 줬니?" 아이가 대답했다. "모르는 사람."' },
      { text: '골목에 학교를 세우기로 한다', when: { rankMin: 7 }, hint: HINT, effects: { traits: { compassion: 5, devotion: 4 }, flags: ['built_school'] }, result: '이듬해 봄, 옛 집 자리 옆에 작은 학당이 섰다. 첫날 수업은 자기 이름 쓰기였다. 아이들은 벽에 손가락으로 이름을 썼다.' },
      { text: '아무 말 없이 돌아선다', effects: { traits: { cold: 4 } }, result: '계단을 올라가며 한 번도 뒤돌아보지 않았다. 다 올라가서야, 손이 떨리고 있다는 걸 알았다.' },
    ],
  },
  {
    id: 'jm_illness',
    stage: ['midlife', 'elder'],
    text: '기침이 멈추지 않았다. 의사는 고개를 저었다. 회랑의 치유사라면 고칠 수 있지만, 값은 {name:이} 가진 것의 절반이라고 했다.',
    choices: [
      { text: '절반을 낸다', effects: { traits: { devotion: 2 }, rank: -1 }, result: '기침이 멈췄다. 가진 것의 절반과 함께. 치유사는 금화를 세는 동안 한 번도 고개를 들지 않았다.' },
      { text: '버틴다', effects: { traits: { cold: 4, devotion: 3 }, toll: 8 }, result: '두 해 동안 기침을 달고 살았다. 기침은 결국 멈췄다. 몸 안 어딘가가 조금 비어 있었다.' },
      { text: '계약의 힘으로 숨을 빌린다', effects: { traits: { ambition: 3 }, toll: 6 }, result: '아침에 일어나니 숨이 깊었다. 다만 숨을 쉴 때마다 차가운 바람이 폐 속을 한 바퀴 돌았다.' },
    ],
  },
  {
    id: 'jm_partner_betrayal',
    stage: 'midlife',
    when: { any: [{ flags: ['shop_owner'] }, { rankMin: 6 }] },
    text: '이십 년 동업자가 장부를 들고 사라졌다. 남은 것은 빈 금고와, 동업자가 {name}의 이름으로 진 빚 문서였다.',
    choices: [
      { text: '쫓는다', when: { any: [{ tierMin: { suspicion: 2 } }, { tierMin: { impulse: 2 } }] }, effects: { traits: { impulse: 5, cold: 5 }, toll: 4 }, result: '석 달 만에 항구 도시의 여관에서 찾았다. 동업자는 울면서 장부를 내밀었다. 돈은 절반만 남아 있었다. 우정은 하나도 남아 있지 않았다.' },
      { text: '빚을 갚고 처음부터 다시 한다', hint: HINT, effects: { traits: { devotion: 6, cold: 2 }, rank: -2 }, result: '두 계단 아래에서 다시 시작했다. 사람들은 {name:을} 바보라고 했다. 십 년 뒤, 그 사람들이 {name}에게 돈을 맡기러 왔다. 바보는 도망치지 않는다는 걸 알았으니까.' },
      { text: '빚 문서의 서명이 위조임을 증명한다', when: { flags: ['can_read'] }, effects: { traits: { suspicion: 5, ambition: 3 } }, result: '{name}의 서명은 획 하나가 달랐다. 어릴 적 벽에 백 번 써 본 이름이었다. 계약소는 빚을 동업자의 이름으로 돌렸다.' },
    ],
  },
  {
    id: 'jm_royal_favor',
    stage: 'midlife',
    when: { rankMin: 10 },
    weight: 8,
    text: '왕가의 방계가 {name:을} 사냥에 초대했다. 사냥터에서 그가 넌지시 말했다. "의장 자리가 곧 빈다네. 의장이 사고를 당하면 말일세."',
    choices: [
      { text: '음모에 가담한다', effects: { traits: { ambition: 7, cold: 6 } }, result: '사냥철이 끝나기 전에 의장이 탄 말이 절벽에서 미끄러졌다.', next: 'jm_royal_outcome' },
      { text: '의장에게 몰래 알린다', effects: { traits: { devotion: 5, suspicion: 4 }, rank: 1, flags: ['saved_speaker'] }, result: '의장은 살았다. 방계는 다음 해 북쪽 영지로 쫓겨났다. 의장은 {name}에게 아무것도 묻지 않고 한 계단을 놓아 주었다.' },
      { text: '못 들은 척한다', effects: { traits: { cold: 4 } }, result: '의장은 그해 겨울 사냥터에서 죽었다. 사고라고 했다. 장례식에서 방계가 {name}의 어깨를 두드렸다. 그 손이 무거웠다.' },
    ],
  },
  {
    id: 'jm_royal_outcome',
    stage: [],
    text: '의장의 장례가 끝나고, 감찰관들이 사냥터의 말발굽 자국을 조사하기 시작했다.',
    choices: [
      { text: '증거를 지운다', when: { any: [...WIT] }, effects: { rank: 3, traits: { cold: 4 }, flags: ['kingmaker_blood'] }, result: '감찰관의 보고서는 사고로 끝났다. 방계는 의장이 되었고, {name:은} 그 오른쪽에 앉았다. 세 계단을 단숨에 올랐다. 계단 하나하나가 붉었다.' },
      { text: '방계를 믿고 기다린다', effects: { rank: -4, toll: 10, flags: ['scapegoat'] }, result: '방계는 감찰관에게 이름 하나를 넘겼다. {name}의 이름이었다. 회랑에서 우물 바로 위까지, 네 계단을 하룻밤에 떨어졌다.' },
    ],
  },
  {
    id: 'jm_tax_reform',
    stage: 'midlife',
    when: { flags: ['council_seat'] },
    text: '의회에 계단세 개혁안이 올라왔다. 통과되면 아래의 세금이 줄고 위의 세금이 는다. {name}의 표가 마지막 한 표였다.',
    choices: [
      { text: '찬성한다', hint: HINT, effects: { traits: { compassion: 6, devotion: 3 }, rank: -1 }, result: '개혁안은 한 표 차로 통과되었다. 그날 밤 회랑의 연회 초대장이 셋 취소되었다. 골목에서는 누군가 {name}의 이름으로 노래를 지었다.' },
      { text: '반대하고 회랑의 지지를 얻는다', effects: { traits: { ambition: 6, cold: 5 }, rank: 1 }, result: '개혁안은 한 표 차로 부결되었다. 대가문 셋이 {name}에게 감사 편지를 보냈다. 골목에는 아무 일도 일어나지 않았다. 늘 그랬듯이.' },
      { text: '표를 팔아 개혁안을 반쪽짜리로 만든다', when: { any: [...WIT] }, effects: { traits: { suspicion: 5, ambition: 4 }, rank: 1 }, result: '세금은 아래에서 조금 줄고, 위에서는 거의 늘지 않았다. 양쪽 모두 {name}에게 빚을 졌다고 생각했다.' },
    ],
  },
  {
    id: 'jm_last_bet',
    stage: ['midlife', 'elder'],
    when: { any: [{ flags: ['big_gamble'] }, { flags: ['ran_a_table'] }] },
    text: '젊은 날 그 판의 주인이 늙은 얼굴로 찾아왔다. "마지막 판을 열려고. 판돈 상한 없이. 자네 같은 사람이 와야 판이 살지."',
    choices: [
      { text: '모든 것을 건다', effects: { traits: { impulse: 7 } }, result: '판 위의 그림자들이 다시 꿈틀거렸다.', next: 'jy_gamble_roll' },
      { text: '"그 시절은 끝났소."', hint: HINT, effects: { traits: { devotion: 4, impulse: -5 } }, result: '판 주인은 씁쓸하게 웃었다. "다들 그러더군." 그 판에서 하룻밤에 회랑 가문 하나가 사라졌다는 소문이 들려왔다.' },
      { text: '판을 열 돈을 대고 몫을 받는다', when: { any: [...WIT] }, effects: { traits: { cold: 5, suspicion: 3 }, rank: 1 }, result: '판은 사흘 밤낮 이어졌다. 이긴 사람도 진 사람도 판값은 냈다. {name:은} 한 번도 주사위를 만지지 않고 부자가 되었다.' },
    ],
  },

  // ── 노년기 (55~80)
  {
    id: 'je_memoir',
    stage: 'elder',
    text: '젊은 서기 하나가 {name}의 삶을 책으로 쓰고 싶다고 찾아왔다. "하이델에서 당신만큼 계단을 많이 오르내린 사람은 없습니다."',
    choices: [
      { text: '모든 것을 털어놓는다', hint: HINT, effects: { traits: { devotion: 4, impulse: 3 }, flags: ['told_truth'] }, result: '석 달 동안 이야기했다. 서기는 가끔 펜을 멈추고 창밖을 보았다. 책이 나오자 회랑에서 금서가 되었다. 골목에서는 손에서 손으로 돌았다.' },
      { text: '아름다운 부분만 이야기한다', effects: { traits: { cold: 3, ambition: 3 } }, result: '책은 잘 팔렸다. 표지 속 얼굴은 늘 웃고 있었다. 밤에 그 책을 펼치면 모르는 사람의 이야기 같았다.' },
      { text: '거절한다', effects: { traits: { suspicion: 4 } }, result: '서기는 돌아갔다. 몇 년 뒤 다른 사람의 이름으로 비슷한 책이 나왔다. 반은 틀렸고, 반은 {name}만 아는 이야기였다.' },
    ],
  },
  {
    id: 'je_stairs',
    stage: 'elder',
    text: '대계단을 오르다 중간에서 멈췄다. 숨이 찼다. 젊을 때는 단숨에 오르던 계단이었다. 지나가던 아이가 손을 내밀었다.',
    choices: [
      { text: '손을 잡는다', effects: { traits: { compassion: 4, cold: -3 } }, result: '아이의 손은 작고 뜨거웠다. 꼭대기까지 함께 올랐다. 아이는 고맙다는 말도 받지 않고 다시 뛰어 내려갔다.' },
      { text: '혼자 오른다', effects: { traits: { devotion: 3, impulse: 2 }, toll: 2 }, result: '열 걸음마다 쉬었다. 꼭대기에 닿았을 때 해가 져 있었다. 그래도 혼자 올랐다.' },
      { text: '계단에 앉아 아래를 내려다본다', effects: { traits: { cold: -2, suspicion: -2 } }, result: '아래로 우물과 골목과 계약소 거리가 겹겹이 보였다. 저 어딘가에서 시작했다. 이렇게 보니 생각보다 가까웠다.' },
    ],
  },
  {
    id: 'je_heirs_fight',
    stage: 'elder',
    when: { rankMin: 5 },
    text: '친척들이 {name}의 재산을 두고 다투기 시작했다. 아직 살아 있는데도. 오늘은 조카 둘이 문 앞에서 주먹다짐을 했다.',
    choices: [
      { text: '재산을 전부 학당과 구휼소에 기부한다', hint: HINT, effects: { traits: { compassion: 6, cold: 3 }, rank: -2, flags: ['gave_away'] }, result: '유언장이 공개되자 친척들은 하나둘 발길을 끊었다. 대신 구휼소 아이들이 매주 찾아와 마당을 쓸었다.' },
      { text: '가장 성실한 한 명에게 몰아준다', effects: { traits: { devotion: 4, suspicion: 3 } }, result: '나머지는 저주를 퍼부으며 떠났다. 남은 한 명은 매일 아침 약을 달여 왔다. 그게 재산 때문인지 아닌지 {name:은} 묻지 않기로 했다.' },
      { text: '모두를 불러 서로의 약점을 공개한다', when: { any: [...WIT] }, effects: { traits: { cold: 5, suspicion: 4 } }, result: '그날 식탁에서 오간 말들로 친척 셋이 서로 고발했다. 재산은 그대로 {name}의 것으로 남았다. 식탁은 그 뒤로 늘 조용했다.' },
    ],
  },
  {
    id: 'je_young_petitioner',
    stage: 'elder',
    text: '우물에서 올라온 젊은이가 찾아왔다. {name}의 옛 이야기를 들었다고 했다. "그 많은 계단을 어떻게 지나왔는지 알려 주세요. 저는 아직 첫 계단 앞이에요."',
    choices: [
      { text: '정직하게 이야기한다', hint: HINT, effects: { traits: { devotion: 4, compassion: 4 } }, result: '좋은 이야기만은 아니었다. 젊은이는 다 듣고 오래 말이 없다가, "그래도 가 볼게요"라고 했다. {name:은} 그 등에 대고 행운을 빌었다.' },
      { text: '추천장을 써 준다', when: { rankMin: 6 }, effects: { traits: { compassion: 5, ambition: -2 } }, result: '추천장 한 장으로 젊은이는 계약소 서기가 되었다. 계단 셋을 한 장의 종이가 대신 올라 주었다. {name}의 젊은 날에는 아무도 써 주지 않던 종이였다.' },
      { text: '"올라오지 마라. 위도 다르지 않다."', effects: { traits: { cold: 4, suspicion: 3 } }, result: '젊은이는 실망한 얼굴로 돌아갔다. 몇 년 뒤 그 젊은이가 의회 말석에 앉아 있다는 소식을 들었다. 말을 듣지 않아 다행이었다.' },
    ],
  },
  {
    id: 'je_old_enemy',
    stage: 'elder',
    text: '평생 {name}의 앞길을 막던 사람이 병석에서 사람을 보냈다. 마지막으로 한 번 보고 싶다고 했다.',
    choices: [
      { text: '찾아간다', hint: HINT, effects: { traits: { compassion: 5, cold: -4 } }, result: '그는 많이 작아져 있었다. 둘은 젊은 날의 일을 한참 이야기했다. 웃음이 나왔다. 왜 그렇게까지 싸웠는지, 둘 다 기억나지 않았다.' },
      { text: '가지 않는다', effects: { traits: { cold: 5 } }, result: '사흘 뒤 부고가 왔다. {name:은} 그날 저녁 혼자 술잔 두 개를 놓고 한 잔만 마셨다.' },
      { text: '가서, 그의 가문 몫을 사들인다', when: { any: [...WIT] }, effects: { traits: { cold: 6, ambition: 4 }, rank: 1 }, result: '그는 마지막까지 서명을 망설였다. 결국 했다. 장례식에서 {name:은} 맨 앞줄에 섰다. 그의 가문이 아니라 {name}의 가문으로서.' },
    ],
  },
  {
    id: 'je_last_scheme',
    stage: 'elder',
    when: { rankMin: 4 },
    text: '늘그막에 마지막 기회가 왔다. 회랑의 한 가문이 몰락하며 의회 자리를 내놓았다. 지금 움직이면 생의 마지막을 한 계단 위에서 맞을 수 있었다.',
    choices: [
      { text: '마지막 힘을 다해 움직인다', when: { any: [...WIT] }, effects: { traits: { ambition: 5, cold: 4 }, rank: 2, toll: 6 }, result: '석 달 동안 잠을 거의 자지 않았다. 마침내 명부에 {name}의 이름이 올랐다. 취임식 날, 지팡이를 짚고 연단에 섰다. 젊은 의원들이 {name:을} 신기하게 쳐다보았다.' },
      { text: '서둘러 판에 뛰어든다', when: { tierMin: { impulse: 2 } }, effects: { traits: { impulse: 4 }, rank: -2, toll: 4 }, result: '몰락한 가문의 빚까지 함께 떠안았다. 생의 끝에서 두 계단을 내려갔다. 늙은 몸으로 셋방 계단을 오르며, 젊은 날의 판돈을 떠올렸다.' },
      { text: '"이제 됐다."', hint: HINT, effects: { traits: { devotion: 3, ambition: -6 } }, result: '자리는 다른 사람에게 갔다. {name:은} 그날 오후 마당에 앉아 해가 지는 것을 끝까지 보았다. 젊을 때는 한 번도 해 본 적 없는 일이었다.' },
    ],
  },
  {
    id: 'je_city_change',
    stage: 'elder',
    text: '하이델이 변했다. 계단 하나가 새로 놓였고, 우물 하나가 메워졌다. 젊은이들은 {name:이} 젊을 때의 하이델을 믿지 않았다.',
    choices: [
      { text: '옛 이야기를 들려준다', effects: { traits: { devotion: 3, compassion: 3 } }, result: '아이들은 처음엔 웃었고, 나중엔 조용해졌다. 그중 하나가 다음 날 다시 와서 "그 다음은요?" 하고 물었다.' },
      { text: '새 하이델을 걸어 본다', effects: { traits: { impulse: 3, suspicion: -3 } }, result: '새 계단은 넓고 밝았다. 계단 끝에는 여전히 통행세를 받는 사람이 서 있었다. 얼굴만 바뀌었을 뿐이었다.' },
      { text: '"아무것도 변하지 않았다."', effects: { traits: { cold: 4, suspicion: 3 } }, result: '젊은이들은 고개를 저었다. {name:은} 설명하지 않았다. 그들도 언젠가 계단 중간에서 숨이 찰 것이다.' },
    ],
  },
  {
    id: 'je_fall',
    stage: 'elder',
    when: { ageMin: 65 },
    text: '겨울 아침, 집 앞 계단에서 미끄러졌다. 일어설 수가 없었다. 지나가는 사람들이 한 명씩 {name:을} 쳐다보고 지나갔다.',
    choices: [
      { text: '도움을 청한다', effects: { traits: { compassion: 3, cold: -4 } }, result: '빵 가게 아이가 달려와 부축했다. 그날 이후 아이는 매일 아침 {name}의 집 앞을 지나며 창문을 두드렸다. 살아 있는지 확인하는 신호였다.' },
      { text: '혼자 일어선다', effects: { traits: { devotion: 3, impulse: 2 }, toll: 4 }, result: '한 시간이 걸렸다. 무릎이 다시는 예전처럼 굽혀지지 않았다. 그래도 혼자 일어섰다.' },
      { text: '누운 채로 하늘을 본다', effects: { traits: { suspicion: -3, cold: -2 } }, result: '하늘이 높았다. 평생 계단만 보고 살았다는 생각이 들었다. 누군가 부축해 일으킬 때까지, {name:은} 구름 하나가 흘러가는 것을 끝까지 보았다.' },
    ],
  },
];
