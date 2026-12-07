// 계약체마다 조금씩 다른 하루. 큰일은 아니지만, 그 계약체와 사는 삶이 어떤지 보여 주는 장면들.
import type { EventDef } from '../../engine/types';

const HINT = '이 선택은 마음에 흔적을 남긴다';

export const everyday: EventDef[] = [
  {
    id: 'ev_demon_haggle',
    stage: ['youth', 'youngAdult', 'midlife'],
    when: { kind: ['demon'] },
    weight: 16,
    text: '시장에서 생선 한 마리 값을 깎으려던 참이었다. {contractor:이} 귓가에 속삭였다. "저 상인, 오늘 아침 딸의 혼수 값을 못 구해 울었다. 지금 밀면 반값에 판다."',
    choices: [
      { text: '반값에 산다', effects: { traits: { cold: 4, ambition: 2 }, affinity: 5 }, result: '상인은 반값에 생선을 내주며 웃었다. 우는 것보다 웃는 게 더 아파 보였다. {contractor:은} 만족했다.' },
      { text: '제값을 다 낸다', hint: HINT, effects: { traits: { compassion: 4 }, affinity: -4 }, result: '"손해 보는 장사로군." 악마가 투덜댔다. 상인은 생선 한 마리를 더 얹어 주었다.' },
      { text: '그 정보를 다른 상인에게 판다', effects: { traits: { ambition: 4, suspicion: 2 }, affinity: 7 }, result: '정보 한 줄이 생선 열 마리 값이 되었다. 악마가 처음으로 {name:을} 제자라고 불렀다.' },
    ],
  },
  {
    id: 'ev_wraith_grave',
    stage: ['youth', 'youngAdult', 'midlife'],
    when: { kind: ['wraith'] },
    weight: 16,
    text: '공동묘지 옆을 지날 때마다 {contractor:이} 걸음을 멈췄다. 오늘은 무덤 하나를 가리켰다. "저 사람이 부탁해. 자기 딸한테 말 좀 전해 달래. 숨겨 둔 돈이 아궁이 밑에 있다고."',
    choices: [
      { text: '말을 전하러 간다', hint: HINT, effects: { traits: { devotion: 4, compassion: 3 }, affinity: 6 }, result: '딸은 처음엔 문을 닫았다. 아궁이 밑에서 돈 꾸러미가 나오자, 그 자리에 주저앉아 울었다. 그날 밤 묘지가 조금 조용해졌다.' },
      { text: '돈만 슬쩍 챙긴다', effects: { traits: { cold: 5, ambition: 3 }, affinity: -6 }, result: '망령은 그날 하루 종일 {name:을} 노려보았다. 그 무덤 쪽에서는 한 달 내내 한숨 소리가 났다.' },
      { text: '"죽은 사람 부탁은 안 들어."', effects: { traits: { suspicion: 3 }, affinity: -3 }, result: '"나도 죽은 사람인데." 망령이 작게 말했다. 그 말이 오래 남았다.' },
    ],
  },
  {
    id: 'ev_spirit_kite',
    stage: ['childhood', 'youth', 'youngAdult'],
    when: { kind: ['spirit'] },
    weight: 16,
    text: '골목 아이들이 연을 날리려다 번번이 실패하고 있었다. 바람 한 점 없는 날이었다. {contractor:이} 근질근질한 듯 {name}의 소매를 잡아당겼다.',
    choices: [
      { text: '바람을 빌려준다', hint: HINT, effects: { traits: { compassion: 4, impulse: 2 }, affinity: 6 }, result: '연 열두 개가 한꺼번에 하늘로 솟았다. 아이들은 비명을 지르며 뛰어다녔다. 그날 하이델의 하늘은 처음으로 알록달록했다.' },
      { text: '연을 끊어 날려 버린다', effects: { traits: { impulse: 5, compassion: -2 }, affinity: 4 }, result: '연들이 성벽 너머로 날아갔다. 아이들은 울었고, 정령은 깔깔 웃었다. 그 연들은 아르벤 어딘가에 떨어졌을 것이다.' },
      { text: '그냥 지나친다', effects: { traits: { cold: 3 }, affinity: -4 }, result: '정령은 하루 종일 바람을 한 줄기도 불어 주지 않았다. 그날 밤은 유난히 더웠다.' },
    ],
  },
  {
    id: 'ev_god_beggar',
    stage: ['youth', 'youngAdult', 'midlife'],
    when: { kind: ['godRemnant'] },
    weight: 16,
    text: '신전 계단에 앉은 거지가 {name}의 옷자락을 붙잡았다. "그림자가 밝은 분이시군요. 축복 한 마디만 해 주십시오. 그거면 오늘 하루를 버팁니다."',
    choices: [
      { text: '진심으로 축복해 준다', hint: HINT, effects: { traits: { compassion: 4, devotion: 3 }, affinity: 6 }, result: '{contractor:이} 아주 조금 빛을 나누어 주었다. 거지의 얼굴에 핏기가 돌았다. 그날 신전 계단에는 축복을 청하는 사람이 줄을 섰다.' },
      { text: '축복 값을 받는다', effects: { traits: { ambition: 4, cold: 3 }, affinity: -6 }, result: '"신의 이름으로 장사를 하는군." 신의 잔재의 목소리가 처음으로 차가웠다.' },
      { text: '빵을 사 준다', effects: { traits: { compassion: 3, devotion: -2 }, affinity: 2 }, result: '거지는 축복보다 빵을 더 반겼다. {contractor:은} 그 모습을 오래 바라보았다. "…그래. 그것도 기도의 응답이겠지."' },
    ],
  },
  {
    id: 'ev_hungry_feast',
    stage: ['childhood', 'youth', 'youngAdult'],
    when: { kind: ['hungry'] },
    weight: 16,
    text: '이웃집 잔칫날이었다. 상 위의 음식이 하나둘 사라지기 시작했다. 사람들은 쥐 탓을 했다. {name}의 그림자에서 아주 작게 쩝쩝거리는 소리가 났다.',
    choices: [
      { text: '아귀를 혼낸다', effects: { traits: { devotion: 3 }, affinity: -5, dominance: 6 }, result: '아귀는 토라졌다. 하지만 그날 밤 이후로 남의 상에는 손대지 않았다. 대신 {name}의 밥을 두 배로 먹었다.' },
      { text: '모른 척한다', effects: { traits: { cold: 3, suspicion: 2 }, affinity: 5 }, result: '잔치는 반쯤 굶은 채로 끝났다. 아귀는 그날 처음으로 {name}의 발치에서 배를 깔고 잤다.' },
      { text: '잔칫집 일을 거들고 남은 음식을 얻는다', hint: HINT, effects: { traits: { compassion: 3, devotion: 2 }, affinity: 3 }, result: '설거지를 다 하고 나니 주인이 남은 떡을 한 보따리 싸 주었다. 아귀는 처음으로 훔치지 않은 음식을 먹었다. 맛이 다르다고 했다.' },
    ],
  },
  {
    id: 'ev_mirror_debt',
    stage: ['youth', 'youngAdult', 'midlife'],
    when: { kind: ['mirror'] },
    weight: 16,
    text: '빚쟁이가 문을 두드렸다. 갚을 돈은 없었다. {contractor:이} 속삭였다. "옆집 사람 얼굴로 나가 볼까? 빚쟁이가 찾는 건 네 얼굴이지, 그 얼굴이 아니잖아."',
    choices: [
      { text: '옆집 사람 얼굴로 문을 연다', effects: { traits: { suspicion: 4, cold: 3 }, affinity: 6 }, result: '빚쟁이는 머리를 긁적이며 돌아갔다. 그날 밤 옆집 사람이 길에서 영문도 모른 채 멱살을 잡혔다는 소문이 돌았다.' },
      { text: '내 얼굴로 나가서 사정한다', hint: HINT, effects: { traits: { devotion: 3, suspicion: -2 }, affinity: -4 }, result: '빚쟁이는 한 달을 더 주었다. 도플갱어는 {name}의 정직한 얼굴을 흉내 내며 하루 종일 놀렸다.' },
      { text: '빚쟁이의 얼굴을 빌려 그의 집에 간다', effects: { traits: { impulse: 4, ambition: 3 }, affinity: 8, toll: 3 }, result: '빚쟁이의 아내가 문을 열어 주었다. 장부는 서랍 두 번째 칸에 있었다. 다음 날 아침, {name}의 이름이 적힌 줄만 깨끗이 지워져 있었다.' },
    ],
  },
  {
    id: 'ev_ledger_neighbor',
    stage: ['youth', 'youngAdult', 'midlife'],
    when: { kind: ['ledger'] },
    weight: 16,
    text: '이웃 노인이 세금 고지서를 들고 한숨을 쉬고 있었다. {contractor:이} 고지서를 흘끗 보더니 말했다. "계산이 틀렸다. 저 노인은 석 달 치를 더 냈다. 징수관이 일부러 틀린 거다."',
    choices: [
      { text: '노인과 함께 징수소에 간다', hint: HINT, effects: { traits: { compassion: 4, suspicion: 2 }, affinity: 5 }, result: '징수관은 얼굴이 붉어지며 돈을 돌려주었다. 노인은 {name}에게 절을 했다. 아누비스가 중얼거렸다. "기록이 바로잡혔군. 좋다."' },
      { text: '징수관에게 말없이 눈짓만 한다', effects: { traits: { cold: 4, ambition: 4 }, affinity: 4 }, result: '징수관은 그날 저녁 {name}의 집에 술 한 병을 들고 찾아왔다. 입막음 값이었다. 노인의 고지서는 그대로였다.' },
      { text: '내 일이 아니다', effects: { traits: { cold: 3 }, affinity: -3 }, result: '"오류를 보고도 고치지 않는 자는 처음이군." 아누비스는 그 일을 장부 한쪽에 적어 두었다.' },
    ],
  },
  {
    id: 'ev_beast_dogs',
    stage: ['childhood', 'youth', 'youngAdult'],
    when: { kind: ['beast'] },
    weight: 16,
    text: '언제부턴가 골목의 떠돌이 개들이 {name}의 뒤를 따라다녔다. 하나, 둘, 이제는 열둘. 개들은 {name}의 그림자 앞에서는 꼬리를 내리고 배를 보였다.',
    choices: [
      { text: '개들을 거둬 먹인다', hint: HINT, effects: { traits: { compassion: 4, devotion: 2 }, affinity: 6 }, result: '그 뒤로 {name}의 집에는 도둑이 들지 않았다. 짐승은 무리가 생겨 흡족한 듯 그르렁거렸다.' },
      { text: '개들을 데리고 포식자들의 소굴을 뒤진다', effects: { traits: { impulse: 5, ambition: 2 }, affinity: 7, toll: 3 }, result: '열두 마리 개와 하나의 그림자가 우물 아래를 휩쓸었다. 포식자 길드는 그 골목에 다시는 사냥꾼을 보내지 않았다.' },
      { text: '쫓아 버린다', effects: { traits: { cold: 4 }, affinity: -5 }, result: '개들은 흩어졌다. 짐승은 며칠 동안 잠결에 낑낑거렸다.' },
    ],
  },
  {
    id: 'ev_singer_funeral',
    stage: ['youth', 'youngAdult', 'midlife'],
    when: { kind: ['singer'] },
    weight: 16,
    text: '골목 끝 집에서 장례가 열렸다. 곡하는 사람을 살 돈조차 없는 집이었다. 상주가 {name:을} 보고 조심스럽게 말했다. "세이렌과 계약하셨다고 들었습니다. 한 곡만…"',
    choices: [
      { text: '진심을 담아 부른다', hint: HINT, effects: { traits: { compassion: 5, devotion: 2 }, affinity: 6 }, result: '노래가 시작되자 골목 사람들이 하나둘 모여들었다. 아무도 모르는 사람의 장례식에서, 골목 전체가 울었다. 세이렌은 그 눈물로 한 달을 배불렀다.' },
      { text: '돈을 받고 부른다', effects: { traits: { ambition: 4, cold: 3 }, affinity: -4 }, result: '노래는 아름다웠다. 그런데 아무도 울지 않았다. 세이렌이 속삭였다. "진심이 없으면 소리만 남아."' },
      { text: '상주와 함께 조용히 곁에 앉는다', effects: { traits: { devotion: 4 }, affinity: 2 }, result: '노래 대신 침묵을 나눴다. 세이렌은 처음으로 노래하지 않는 법을 배웠다고 했다.' },
    ],
  },
];
