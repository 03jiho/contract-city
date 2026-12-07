// 천 년 전: 비밀 이름 '하이델'로 태어난 생 (engine/life.ts ANCIENT_NAME).
// 도시는 아직 칼데온이라 불렸고, 신은 온전했고, 사람의 그림자는 하나였다. 그림자가 둘인 첫 아이가 태어난다. 그 그림자가 종언이다.
// era: 'ancient' 사건만 이 생에 나오고, 지금의 하이델 사건은 하나도 나오지 않는다 (engine/select.ts eraOk).
// 유년기 → 소년기 → 청년기 서른한 살, 멸망의 날(an_last_day)에서 생이 끝난다. 결말 셋:
//   첫 계약(ancient_first)  : 신과 거래하는 것이 쓴 계약서(pact_drafted)에 서명한다 → 지금의 하이델이 시작된다
//   우물 바닥의 눈(ancient_well): 고삐를 쥐었거나(주도권) 땅 밑의 꿈(well_dream)을 꾸었다면, 그것을 끌어안고 내려간다
//   칼데온의 마지막 날(ancient_ruin): 언제나. 대가가 수명을 앞질러도 여기서 끝난다
import type { EventDef, FillerDef } from '../../engine/types';

const A = 'ancient' as const;

export const ancient: EventDef[] = [
  // ── 유년기 ───────────────────────────────────────────────
  {
    id: 'an_birth',
    era: A,
    stage: 'childhood',
    forced: true,
    text:
      '천 년 전. 이 도시는 아직 하이델이라 불리지 않았다. 칼데온, 신이 온전하던 도시. 사람의 그림자는 모두 하나였다.\n\n' +
      '그해 겨울 성벽 아래 오두막에서 아이 하나가 태어났다. 산파가 등불을 들자 아이의 그림자가 둘로 갈라졌다. 산파는 등불을 떨어뜨렸다. 그런 그림자는 누구도 본 적이 없었다. 같은 시각, 신전의 종이 한꺼번에 멈추었다.',
  },
  {
    id: 'an_treasure',
    era: A,
    stage: 'childhood',
    forced: true,
    when: { ageMin: 4 },
    text:
      '칼데온의 아이들은 계약이라는 말을 몰랐다. 그림자가 무언가를 가져간다는 말도. 그런 일은 아직 한 번도 없었으니까.\n\n' +
      '그래도 {name:은} 알고 있었다. 밤마다 발밑의 것이 무엇을 보고 있는지. 그래서 하나를 꼭 쥐고 놓지 않았다.',
    choices: [
      { text: '어머니의 온기', effects: { treasure: 'family', traits: { devotion: 3 } } },
      { text: '단 하나의 친구', effects: { treasure: 'friend', traits: { compassion: 3 } } },
      { text: '잊고 싶지 않은 기억', effects: { treasure: 'memory', traits: { suspicion: 3 } } },
      { text: '세상의 맛과 소리', effects: { treasure: 'senses', traits: { impulse: 3 } } },
      { text: '누구에게도 묶이지 않는 자유', effects: { treasure: 'freedom', traits: { ambition: 3 } } },
      { text: '자신의 이름', effects: { treasure: 'name', traits: { cold: 3 } } },
    ],
  },
  {
    id: 'an_birds',
    era: A,
    stage: 'childhood',
    text: '{name:이} 지나간 자리마다 새들이 떨어졌다. 상처는 없었다. 그림자만 없었다. 지붕 위에서, 우물가에서, 작은 몸들이 차례로 식어 갔다.',
    choices: [
      { text: '한 마리씩 묻어 준다', effects: { traits: { compassion: 6, cold: -3 }, dominance: 4 }, result: '손톱 밑이 흙으로 까매질 때까지 묻었다. 발밑의 것은 그날 밤 내내 시무룩했다.' },
      { text: '그림자가 먹는 것을 끝까지 본다', effects: { traits: { cold: 6, compassion: -3 }, affinity: 6 }, result: '새의 그림자가 실처럼 풀려 {name}의 발밑으로 빨려 들어갔다. 발밑의 것이 처음으로 기뻐했다. 그 기쁨이 {name}에게도 조금 옮아 왔다.' },
      { text: '방에 숨어 창을 닫는다', effects: { traits: { suspicion: 5, impulse: -3 } }, result: '창밖에서 날갯짓 소리가 하나씩 그쳤다. 마지막 소리가 그칠 때까지 귀를 막지 못했다.' },
    ],
  },
  {
    id: 'an_mother',
    era: A,
    stage: 'childhood',
    text:
      '어머니는 등불을 늘 {name}의 바로 위에 걸었다. 빛이 머리 위에서 내리쬐면 그림자는 발밑에 작게 뭉친다. 둘인지 하나인지 아무도 셀 수 없게.\n\n' +
      '어느 날 신전의 사제가 문을 두드렸다. "이 집에서 종이 멈췄다고 들었소."',
    choices: [
      { text: '어머니 치마폭 뒤에 숨는다', effects: { traits: { devotion: 6 }, flags: ['an_hidden'] }, result: '어머니는 사제에게 차를 내고 웃으며 거짓말을 했다. 사제가 돌아간 뒤 어머니의 손은 한참 동안 떨렸다.' },
      {
        text: '등불 밖으로 걸어 나가 사제 앞에 선다',
        effects: { traits: { ambition: 5, impulse: 3 }, dominance: 6, flags: ['an_seen_by_temple'] },
        result: '사제는 바닥의 그림자 둘을 오래 내려다보았다. 그리고 무릎을 꿇었다. 두려워서인지 경배해서인지, 그 자신도 모르는 얼굴이었다.',
        risk: { by: 'dominance', chance: 0.3, effects: { traits: { suspicion: 4 }, toll: 6, flags: ['an_seen_by_temple'], lose: '사제의 그림자' }, result: '사제가 몸을 숙이는 순간 발밑의 것이 먼저 움직였다. 사제는 그림자 없이 돌아갔다. 다음 날 신전은 그 사제가 병으로 누웠다고 알렸다.' },
      },
    ],
  },
  {
    id: 'an_first_word',
    era: A,
    stage: 'childhood',
    text: '{name:이} 일곱 살 되던 밤, 발밑의 것이 처음으로 말을 했다. 목소리는 바닥보다 깊은 데서 올라왔다. "끝."\n\n그것이 아는 말은 그 하나뿐인 것 같았다.',
    choices: [
      { text: '따라 말한다. "끝."', effects: { traits: { impulse: 4, cold: 3 }, affinity: 8, dominance: -6 }, result: '방 안의 촛불이 꺼졌다. 발밑의 것이 웃었다. 처음 듣는 웃음이었고, 한 번 들으면 잊을 수 없는 웃음이었다.' },
      { text: '"아니. 시작."', effects: { traits: { devotion: 4, ambition: 3 }, dominance: 8 }, result: '발밑의 것은 한참 말이 없었다. 그러다 그 낯선 말을 천천히 되뇌었다. "시작." 맛을 보는 것처럼.' },
      { text: '"너는 이름이 뭐야?"', effects: { traits: { suspicion: 3, compassion: 3 }, flags: ['an_asked_name'] }, result: '그것은 대답하지 않았다. 이름을 물은 것은 {name:이} 처음이었다. 그날 밤 그것은 오래도록 {name}의 발치에서 웅크리고 있었다.' },
    ],
  },
  {
    id: 'an_friend',
    era: A,
    stage: 'childhood',
    text: '골목의 아이들은 {name:을} 피했다. {friend}만은 달랐다. 그림자가 둘인 걸 보고도 손을 내밀었다. "하나는 내가 들어 줄게."',
    choices: [
      { text: '그 손을 잡는다', effects: { traits: { compassion: 6 }, flags: ['an_friend'] }, result: '두 아이는 해가 질 때까지 성벽 위를 뛰어다녔다. {friend}의 그림자는 끝까지 무사했다. 발밑의 것이 꾹 참았기 때문이라는 것을, {name:은} 나중에야 알았다.' },
      { text: '손을 쳐낸다. "가까이 오면 죽어."', effects: { traits: { cold: 5, suspicion: 3 }, affinity: 4 }, result: '{friend:은} 울면서 돌아갔다. 살아서 돌아갔다. 그것이 {name}에게는 더 중요했다.' },
    ],
  },
  {
    id: 'an_temple',
    era: A,
    stage: 'childhood',
    when: { ageMin: 8 },
    text: '신전 축일, 어머니는 {name:을} 데리고 가지 않으려 했다. 그러나 사람의 물결이 둘을 신전 안까지 밀어 넣었다. 제단 위 온전한 신의 석상이, {name:이} 들어서자 눈물을 흘렸다.',
    choices: [
      { text: '석상 앞에 무릎을 꿇는다', effects: { traits: { devotion: 6 }, dominance: 4 }, result: '석상의 눈물이 멎었다. 사람들은 기적이라 했다. 사제 한 명만은 {name}의 발밑에서 무언가가 움츠러드는 것을 보았다.' },
      {
        text: '다가가 석상의 눈물을 만진다',
        effects: { traits: { impulse: 5, ambition: 3 }, flags: ['an_god_touched'] },
        result: '차가운 눈물이 손끝에서 따뜻해졌다. 석상 안쪽 깊은 데서 목소리가 들렸다. "너구나." 신이 아이에게 말을 건 것은 백 년 만이었다.',
        risk: { by: 'dominance', chance: 0.3, effects: { traits: { impulse: 3 }, toll: 8, flags: ['an_god_touched'] }, result: '손이 닿는 순간 석상의 얼굴에 금이 갔다. 발밑의 것이 신의 눈물을 핥은 것이다. 사람들의 비명 속에서 어머니가 {name:을} 안고 달렸다.' },
      },
      { text: '어머니 손을 놓고 밖으로 달아난다', effects: { traits: { suspicion: 5, impulse: 3 } }, result: '등 뒤에서 신전의 문이 저절로 닫혔다. 안에서 무슨 일이 있었는지 어머니는 끝내 말해 주지 않았다.' },
    ],
  },
  {
    id: 'an_crack',
    era: A,
    stage: 'childhood',
    when: { ageMin: 9 },
    text: '{name:이} 잠든 방바닥에 손가락 하나 들어갈 만한 금이 갔다. 아침마다 금은 조금씩 길어졌다. 귀를 대면 아주 깊은 데서 바람 소리가 났다. 따뜻한 바람이었다.',
    choices: [
      { text: '흙으로 메운다', effects: { traits: { devotion: 3, suspicion: 3 }, dominance: 4 }, result: '메운 자리는 사흘 만에 다시 갈라졌다. 그래도 {name:은} 사흘마다 흙을 메웠다.' },
      { text: '금 속을 들여다본다', effects: { traits: { impulse: 4, ambition: 3 }, flags: ['an_looked_down'] }, result: '끝이 보이지 않았다. 아주 아래, 불씨 같은 붉은 점 하나가 깜빡였다. 그 점도 {name:을} 보고 있었다.' },
    ],
  },

  // ── 소년기 ───────────────────────────────────────────────
  {
    id: 'an_first_oath',
    era: A,
    stage: 'youth',
    forced: true,
    text:
      '열세 살 생일 밤, 손바닥이 타는 듯이 아팠다. 발밑의 것이 손톱으로 {name}의 손바닥에 세 줄을 긋고 있었다.\n\n' +
      '"너와 나 사이의 장부다. 세 번까지는 네 말이 내 배고픔보다 무겁다. 피로 쓴 명령이면 나는 거역하지 못한다. 다만 쓸 때마다 네 피를 받아 가겠다." 세상에 처음 새겨진 혈서였다.',
    choices: [
      { text: '"왜 나한테 고삐를 주지?"', effects: { traits: { suspicion: 5 }, dominance: 5 }, result: '그것은 오래 망설였다. "나도 내가 무섭다." 세계를 끝낼 것이 처음 털어놓은 말이었다.' },
      { text: '말없이 주먹을 쥔다', effects: { traits: { cold: 4, devotion: 3 } }, result: '피가 손가락 사이로 배어 나왔다. 그 붉은 줄은 평생 지워지지 않았다. 천 년 뒤 하이델의 모든 아이 손바닥에도.' },
    ],
  },
  {
    id: 'an_wanderers',
    era: A,
    stage: 'youth',
    text:
      '그해 봄부터 칼데온에 이상한 것들이 떠돌았다. 운하에서 노래하는 목소리, 시장 저울에 내려앉는 그림자, 굶주린 듯 빵 냄새를 맡는 형체 없는 것. 그것들은 {name:을} 보면 걸음을 멈추고 고개를 숙였다. {name}의 발밑에 있는 것에게.',
    choices: [
      { text: '그것들에게 말을 건다', effects: { traits: { compassion: 4, impulse: 3 }, flags: ['an_wanderers_met'] }, result: '노래하는 목소리가 대답했다. "우리는 깃들 곳을 찾아 왔어. 끝이 깨어나면, 기댈 데 없는 건 모두 먹히니까." 그것들은 사람의 그림자를 부러운 눈으로 보았다.' },
      { text: '발로 바닥을 굴러 쫓아낸다', effects: { traits: { cold: 4, ambition: 3 }, dominance: 6 }, result: '그것들이 흩어졌다. 발밑의 것이 낮게 웃었다. "벌써 왕 노릇이냐."' },
      { text: '몰래 뒤를 밟는다', effects: { traits: { suspicion: 5 }, flags: ['an_wanderers_met'] }, result: '그것들은 밤마다 성 밖 들판에 모여 하늘을 보았다. 하늘 한가운데 머리카락 같은 금이 하나 그어져 있었다.' },
    ],
  },
  {
    id: 'an_dealer',
    era: A,
    stage: 'youth',
    when: { ageMin: 14 },
    text:
      '시장 골목 끝, 촛불 하나 켜진 천막에서 무언가가 {name:을} 불렀다. 사람의 모습을 흉내 냈지만 웃는 입이 귀까지 찢어져 있었다. 훗날 사람들이 악마라 부를 것이었다.\n\n' +
      '"네 그림자의 배고픔은 혼자 감당할 크기가 아니다. 나눠 먹을 방법이 있지. 계약서 한 장이면 돼. 물론 공짜는 아니고."',
    choices: [
      { text: '조건을 끝까지 듣는다', effects: { traits: { ambition: 5, cold: 3 }, flags: ['an_dealer_heard'] }, result: '그것은 손가락을 하나씩 접으며 말했다. 서명할 사람, 쪼개질 것, 그리고 대대로 치를 값. 천막을 나설 때 {name}의 머릿속에는 도시 하나만 한 계약서가 펼쳐져 있었다.' },
      { text: '"그림자를 파는 놈하고는 말 안 해."', effects: { traits: { suspicion: 4, devotion: 3 }, dominance: 4 }, result: '"사는 쪽이야." 그것은 웃으며 촛불을 껐다. "생각이 바뀌면 불을 켜. 나는 늘 그 근처에 있다."' },
    ],
  },
  {
    id: 'an_rival',
    era: A,
    stage: 'youth',
    text: '외양간의 소들이 그림자 없이 쓰러진 아침, {rival:이} 광장 한가운데서 {name:을} 가리켰다. "저 애다! 저 애 그림자가 둘인 거 다들 봤잖아!" 사람들이 돌을 집어 들었다.',
    choices: [
      { text: '"그래, 나야." 앞으로 나선다', effects: { traits: { devotion: 4, impulse: 3 }, toll: 6, flags: ['an_confessed'] }, result: '첫 돌이 이마를 스쳤다. 두 번째 돌은 날아오지 않았다. 사람들이 {name}의 발밑을 보고 하나둘 돌을 내려놓았다. 그날부터 칼데온 사람들은 {name:을} 피해서 걸었다.' },
      {
        text: '눈 하나 깜짝 않고 부인한다',
        effects: { traits: { cold: 5, ambition: 3 } },
        result: '{name}의 목소리가 너무 차분해서 사람들이 먼저 머뭇거렸다. {rival:은} 혼자 광장에 남았다.',
        risk: { chance: 0.3, effects: { traits: { suspicion: 4 }, toll: 10 }, result: '그때 발밑의 것이 꿈틀거렸다. 모두가 보았다. 돌이 비처럼 쏟아졌고, {name:은} 어머니의 오두막까지 피를 흘리며 기어서 돌아갔다.' },
      },
      { text: '그림자가 몸을 일으키게 둔다', effects: { traits: { cold: 4, impulse: 4 }, affinity: 8, dominance: -8, toll: 10, flags: ['an_feared'] }, result: '광장의 모든 그림자가 한쪽으로 기울었다. 사람들은 돌을 떨어뜨리고 달아났다. {rival:은} 그 자리에 주저앉아 오줌을 지렸다. 발밑의 것이 아주 즐거워했다.' },
    ],
  },
  {
    id: 'an_love',
    era: A,
    stage: 'youth',
    when: { ageMin: 16 },
    text: '성벽 위 망루, {name:이} 혼자 노을을 보러 가는 곳에 낯선 사람이 먼저 앉아 있었다. {love}. 그림자가 둘인 걸 보고 놀라지도 않았다. "하나만 있는 것보다 덜 외롭겠네."',
    choices: [
      { text: '옆에 앉는다', effects: { traits: { compassion: 5, impulse: 3 }, flags: ['an_love'] }, result: '해가 다 질 때까지 아무 말도 하지 않았다. 내려갈 때 {love:이} 내일도 오느냐고 물었다. {name:은} 그렇다고 했다.' },
      { text: '"나랑 엮이면 다쳐."', effects: { traits: { cold: 4, devotion: 3 }, flags: ['an_love'] }, result: '{love:은} 어깨를 으쓱했다. "다치는 건 내가 정할게." 그리고 다음 날에도 망루에 와 있었다.' },
    ],
  },
  {
    id: 'an_chain',
    era: A,
    stage: 'youth',
    when: { ageMin: 15 },
    text: '신전 사제들이 밤중에 들이닥쳤다. 그들은 온전한 신의 문양이 새겨진 은사슬을 들고 있었다. "그 그림자를 묶어야 한다. 도시를 위해서다."',
    choices: [
      {
        text: '순순히 손목을 내민다',
        effects: { traits: { devotion: 5 }, dominance: 10, toll: 6 },
        result: '사슬이 감기자 발밑의 것이 비명을 질렀다. 한 달 동안 새들이 떨어지지 않았다. 한 달 뒤 사슬은 녹이 슬어 끊어졌다.',
        risk: { by: 'dominance', chance: 0.35, effects: { traits: { suspicion: 4 }, affinity: -6, toll: 18 }, result: '사슬이 감기자 발밑의 것이 사슬이 아니라 {name:을} 물었다. 묶이는 고통을 그대로 {name}에게 넘긴 것이다. 사흘 동안 열이 끓었고, 사슬은 그 사이에 녹아 버렸다.' },
      },
      { text: '사슬을 끊어 버린다', effects: { traits: { impulse: 5, ambition: 3 }, affinity: 8, dominance: -6, flags: ['an_broke_chain'] }, result: '은사슬이 종잇장처럼 찢어졌다. 사제들이 뒷걸음질 쳤다. 발밑의 것이 속삭였다. "봐라. 너를 지킬 수 있는 건 나뿐이다."' },
      { text: '"사슬로는 안 돼요. 다른 방법을 찾아요."', effects: { traits: { suspicion: 3, compassion: 4 }, flags: ['an_temple_ally'] }, result: '늙은 대사제가 사제들을 물렸다. "그럼 같이 찾자꾸나." 그날부터 {name:은} 신전 서고를 드나들게 되었다.' },
    ],
  },
  {
    id: 'an_hunger_night',
    era: A,
    stage: 'youth',
    when: { ageMin: 17 },
    text: '자다가 눈을 떴을 때, 오두막 밖 골목 하나가 통째로 조용했다. 개도 짖지 않았다. 창문마다 사람이 서 있었다. 그림자 없이. 발밑의 것이 배부른 소리를 냈다.',
    choices: [
      { text: '"토해 내."', effects: { traits: { devotion: 4 }, dominance: 6 }, lastWord: { twisted: { traits: { cold: 3 }, lose: '골목 사람들의 얼굴' }, twistedResult: '그것은 토해 냈다. 그림자들은 주인에게 돌아갔지만 모두 서로 다른 사람에게 붙었다. 골목 사람들은 그날부터 남의 얼굴로 살았다.' }, result: '골목의 그림자들이 하나씩 주인 발밑으로 돌아왔다. 사람들은 악몽을 꾼 줄 알았다. 발밑의 것은 사흘 동안 말을 하지 않았다.' },
      { text: '창가에 선 사람들을 한 명씩 부른다', effects: { traits: { compassion: 6 }, toll: 12 }, result: '이름을 부를 때마다 한 사람씩 쓰러졌다. 잠든 것처럼. 아침이 오기 전에 마지막 이름까지 불렀다. 그것이 {name:이} 할 수 있는 전부였다.' },
      { text: '문을 닫고 다시 눕는다', effects: { traits: { cold: 6, compassion: -4 }, affinity: 6 }, result: '눈을 감아도 창가의 사람들이 보였다. 발밑의 것이 {name}의 등을 쓸었다. 다정하게.' },
    ],
  },
  {
    id: 'an_famine',
    era: A,
    stage: 'youth',
    text: '칼데온 들판의 보리가 동그랗게 말라 갔다. 한가운데에는 늘 {name}의 오두막이 있었다. 원은 해마다 넓어졌다. 어머니는 아무 말 없이 짐을 싸기 시작했다.',
    choices: [
      { text: '어머니와 함께 성 밖으로 떠난다', effects: { traits: { devotion: 4, compassion: 3 }, flags: ['an_left_city'] }, result: '사흘을 걸었다. 나흘째 아침, 마른 원이 둘을 따라와 있었다. 둘은 말없이 칼데온으로 돌아왔다.' },
      { text: '남는다. 도망칠 수 있는 게 아니니까', effects: { traits: { cold: 3, ambition: 4 }, dominance: 4 }, result: '{name:은} 어머니의 짐을 다시 풀었다. 그날 밤 처음으로 발밑의 것에게 명령하듯 말했다. "들판은 건드리지 마." 그것은 대답하지 않았다.' },
    ],
  },

  // ── 청년기 ───────────────────────────────────────────────
  {
    id: 'an_lamp',
    era: A,
    stage: 'childhood',
    when: { ageMax: 3 },
    text: '어머니가 처음으로 등불을 {name}의 요람 바로 위에 걸었다. 빛이 머리 위에서 내리쬐자 두 그림자가 하나처럼 작게 뭉쳤다. 어머니는 그날부터 평생 그 등불을 끄지 않았다.',
    effects: { traits: { devotion: 2 } },
  },
  {
    id: 'an_first_steps',
    era: A,
    stage: 'childhood',
    when: { ageMax: 3 },
    text: '{name:이} 처음 걸음마를 떼던 날, 그림자 하나가 먼저 걸었다. 아이는 그 그림자를 따라 세 걸음을 걸었다. 어머니는 박수를 치다가 손을 멈추었다.',
    effects: { traits: { impulse: 2 } },
  },
  {
    id: 'an_lullaby',
    era: A,
    stage: 'childhood',
    when: { ageMax: 3 },
    text: '밤마다 어머니가 칼데온의 오래된 자장가를 불렀다. 어느 밤부터 바닥에서 낮은 목소리가 그 노래를 따라 흥얼거렸다. 음정이 조금씩 틀렸다.',
    effects: { traits: { compassion: 2 }, affinity: 2 },
  },
  {
    id: 'an_outcast',
    era: A,
    stage: 'youngAdult',
    when: { ageMax: 23 },
    text: '스무 살 되던 봄, 칼데온 원로회가 {name}의 오두막 앞에 말뚝을 박았다. 말뚝에는 붉은 천이 매여 있었다. 성 안에 들어오지 말라는 표시였다.',
    choices: [
      { text: '말뚝을 뽑아 원로회 문 앞에 꽂는다', effects: { traits: { ambition: 5, impulse: 4 }, dominance: 6, toll: 8 }, result: '다음 날 원로 한 명의 그림자가 사라졌다. {name:이} 시킨 일은 아니었다. 발밑의 것이 알아서 한 일이었다. 원로회는 다시는 말뚝을 박지 않았다.' },
      { text: '성벽 밖으로 오두막을 옮긴다', effects: { traits: { devotion: 4, compassion: 3 }, flags: ['an_outside'] }, result: '어머니와 둘이서 돌을 날랐다. 성벽 밖의 밤은 더 어두웠고, 그래서 그림자가 덜 보였다.' },
      { text: '붉은 천을 풀어 목에 두른다', effects: { traits: { cold: 4, suspicion: 3 } }, result: '그날부터 칼데온 사람들은 붉은 천만 보아도 길을 비켰다. {name:은} 그 천을 끝까지 풀지 않았다.' },
    ],
  },
  {
    id: 'an_feeding',
    era: A,
    stage: 'youngAdult',
    when: { ageMin: 20, ageMax: 24 },
    text: '발밑의 것이 사흘째 울었다. "배고프다. 이번엔 네가 골라라. 고르지 않으면 내가 고른다."',
    choices: [
      { text: '감옥의 사형수를 데려간다', effects: { traits: { cold: 6, ambition: 3 }, affinity: 8, toll: 8, flags: ['an_chose_meal'] }, result: '사형수는 그림자를 잃고도 웃었다. "어차피 내일이었소." 발밑의 것은 그날 밤 조용했다. {name:은} 잠들지 못했다.' },
      { text: '"내 걸 먹어."', effects: { traits: { devotion: 6, compassion: 3 }, dominance: 4, toll: 24, lose: '열 살 이전의 기억' }, result: '그것은 {name}의 어린 날을 먹었다. 새를 묻던 날도, 성벽 위를 뛰던 날도. 배가 불러서인지, 그것은 그 뒤로 한동안 순했다.' },
      {
        text: '"아무것도 안 줘." 버틴다',
        effects: { traits: { suspicion: 4, devotion: 3 }, dominance: 10, toll: 6 },
        result: '그것은 밤새 바닥을 긁었다. 새벽이 되자 지쳐서 잠잠해졌다. 고삐는 아직 {name}의 손에 있었다.',
        risk: { by: 'dominance', chance: 0.4, effects: { traits: { cold: 3 }, dominance: -10, toll: 28, lose: '이웃 골목 하나' }, result: '새벽에 눈을 떴을 때 이웃 골목 하나가 통째로 조용했다. 그것이 스스로 고른 것이다. 버틴 값은 {name:이} 아니라 남이 치렀다.' },
      },
    ],
  },
  {
    id: 'an_rival_mob',
    era: A,
    stage: 'youngAdult',
    when: { ageMin: 21, ageMax: 25 },
    text: '{rival:이} 횃불 든 사람들을 이끌고 왔다. 신전의 경비대장이 되어 있었다. "오늘 밤 그 오두막을 태운다. 그림자도 불에는 타겠지."',
    choices: [
      {
        text: '문 앞에 혼자 선다',
        effects: { traits: { devotion: 5, compassion: 3 }, dominance: 6 },
        result: '횃불이 {name}의 얼굴 앞에서 멈췄다. 아무도 먼저 던지지 못했다. 한참 뒤 {rival:이} 횃불을 땅에 내리꽂고 돌아섰다.',
        risk: { chance: 0.35, effects: { traits: { suspicion: 4 }, toll: 16, lose: '어머니의 오두막' }, result: '누군가 뒤에서 횃불을 던졌다. 오두막은 새벽까지 탔다. 어머니는 무사했지만, 등불은 재가 되었다.' },
      },
      { text: '발밑의 것을 풀어 횃불을 끈다', effects: { traits: { cold: 4, impulse: 4 }, affinity: 8, dominance: -8, toll: 16, flags: ['an_feared'] }, result: '횃불이 한꺼번에 꺼졌다. 들고 있던 사람들의 그림자도 함께. 아침에 {rival:은} 혼자 남아 있었다. 그림자가 있는 사람은 {rival} 하나뿐이었다.' },
      { text: '어머니를 데리고 밤길로 달아난다', effects: { traits: { suspicion: 4, devotion: 3 }, toll: 4 }, result: '등 뒤에서 오두막이 탔다. 둘은 신전 지하에 숨었다. 늙은 대사제가 아무것도 묻지 않고 문을 열어 주었다.' },
    ],
  },
  {
    id: 'an_king',
    era: A,
    stage: 'youngAdult',
    forced: true,
    when: { ageMin: 21 },
    text:
      '칼데온의 왕이 {name:을} 불렀다. 옥좌 아래 엎드린 신하들 사이로, 왕은 직접 계단을 내려왔다.\n\n' +
      '"아르벤의 군대가 국경을 넘었다. 네 그림자라면 그 군대를 하룻밤에 지울 수 있겠지. 칼데온을 지켜라. 원하는 건 무엇이든 주마."',
    choices: [
      { text: '왕의 칼이 되겠다고 맹세한다', effects: { traits: { ambition: 6, devotion: 3 }, flags: ['an_kings_blade'] }, result: '왕이 손수 {name}의 어깨에 망토를 걸쳤다. 망토는 무거웠다. 발밑의 것은 그보다 더 무거워졌다.' },
      {
        text: '"이건 무기가 아닙니다." 거절한다',
        effects: { traits: { compassion: 4, suspicion: 4 }, dominance: 6 },
        result: '왕은 오래 {name:을} 내려다보다 웃었다. "그럼 언젠가 그 그림자가 무엇인지 알려 다오." 왕은 {name:을} 놓아주었다.',
        risk: { chance: 0.3, effects: { traits: { suspicion: 5 }, toll: 10, flags: ['an_jailed'] }, result: '왕의 얼굴이 굳었다. {name:은} 그날 밤 탑 꼭대기 감옥에 갇혔다. 문이 저절로 열린 것은 석 달 뒤, 간수들의 그림자가 다 사라진 아침이었다.' },
      },
    ],
  },
  {
    id: 'an_war',
    era: A,
    stage: 'youngAdult',
    forced: true,
    when: { flags: ['an_kings_blade'], ageMin: 22 },
    spectacle: { art: 'calamity', tone: 'doom', title: '국경의 밤', sub: '아르벤의 군대가 그림자째 사라졌다' },
    text: '국경의 언덕, 아르벤의 횃불이 끝없이 늘어서 있었다. 왕의 장군들이 {name:을} 돌아보았다. 발밑의 것이 오래 기다린 듯 숨을 들이켰다.',
    choices: [
      { text: '놓아준다', effects: { traits: { cold: 6, ambition: 4 }, affinity: 10, dominance: -12, toll: 20, flags: ['an_war_fed'] }, result: '횃불이 하나씩 꺼졌다. 비명은 없었다. 아침이 되자 언덕 너머에는 갑옷과 창만 남아 있었다. 칼데온은 사흘 동안 축제를 열었다. {name:은} 축제 내내 발밑을 내려다보지 못했다.' },
      {
        text: '반만 먹이고 고삐를 당긴다',
        effects: { traits: { ambition: 4, devotion: 3 }, dominance: 8, toll: 4 },
        result: '선봉대의 횃불만 꺼졌다. 남은 군대는 겁에 질려 퇴각했다. 발밑의 것이 불만스럽게 으르렁거렸지만, 고삐는 {name}의 손에 있었다.',
        risk: { by: 'dominance', chance: 0.35, effects: { affinity: 4, dominance: -10, toll: 8, flags: ['an_war_fed'] }, result: '고삐를 당긴 손이 미끄러졌다. 발밑의 것은 선봉대에서 멈추지 않았다. 그날 밤 언덕 너머 아르벤의 마을 셋이 함께 조용해졌다.' },
      },
    ],
  },
  {
    id: 'an_god',
    era: A,
    stage: 'youngAdult',
    when: { ageMin: 23 },
    text:
      '신전의 석상이 다시 울었다. 이번에는 목소리도 함께였다. "아이야. 하늘의 금이 다 벌어지면 네 그림자는 깨어난다. 그러면 칼데온도, 아르벤도, 바다 건너도 끝이다."\n\n' +
      '"방법이 하나 있다. 내가 나를 쪼개면 된다. 수천 조각으로. 그 조각들을 이 땅의 모든 아이가 하나씩 품으면, 그것들이 네 그림자를 사방에서 붙들어 둘 것이다. 다만 그 아이들은 모두 값을 치르며 살아야 한다."',
    choices: [
      { text: '"신께서 사라지시는 겁니까?"', effects: { traits: { devotion: 6, compassion: 3 }, flags: ['an_god_plan'] }, result: '"사라지는 게 아니다. 흩어지는 거지. 언젠가 다시 모일 날이 올지도 모르고." 석상의 눈물이 멎었다. 신은 이미 마음을 정한 목소리였다.' },
      { text: '"모든 아이에게 값을 물리라고요?"', effects: { traits: { suspicion: 5, cold: 3 }, flags: ['an_god_plan'] }, result: '"한 도시가 통째로 끝나는 것보다는 싸다." 신의 목소리에 처음으로 피로가 묻어났다. "나도 이것이 좋은 거래인지 모른다."' },
    ],
  },
  {
    id: 'an_pact',
    era: A,
    stage: 'youngAdult',
    forced: true,
    when: { ageMin: 25, any: [{ flags: ['an_dealer_heard'] }, { flags: ['an_god_plan'] }] },
    text:
      '천막의 촛불이 저절로 켜졌다. 웃는 입의 그것이 양피지 한 장을 펼쳤다. 신의 조각들, 떠도는 것들, 그리고 그것들을 품을 사람들의 이름 없는 칸이 끝없이 이어져 있었다.\n\n' +
      '맨 위에 한 줄이 적혀 있었다. "이 땅에서 태어나는 모든 자는, 존재 하나와 계약한다." 그 아래 서명란은 하나였다. "첫 서명은 네가 해야 한다. 끝을 품은 자가 서명해야, 계약이 끝을 묶는다."',
    choices: [
      { text: '양피지를 받아 품에 넣는다', effects: { traits: { ambition: 5, devotion: 3 }, flags: ['pact_drafted'] }, result: '"서두를 것 없다. 멸망의 날까지는 아직 몇 해 남았으니까." 그것이 촛불을 껐다. 품 안의 양피지가 심장처럼 뛰었다.' },
      { text: '"남의 아이들한테 값을 떠넘기는 계약이잖아."', effects: { traits: { compassion: 5, suspicion: 3 }, flags: ['pact_drafted'], dominance: 4 }, result: '"그럼 네 그림자가 그 아이들을 먹게 둘 거냐?" 그것은 양피지를 {name}의 손에 억지로 쥐여 주었다. "둘 중 하나다. 너도 알잖아."' },
    ],
  },
  {
    id: 'an_love_flee',
    era: A,
    stage: 'youngAdult',
    when: { flags: ['an_love'], ageMin: 24 },
    text: '{love:이} 짐 두 개를 싸 들고 망루에 왔다. "바다 건너로 가자. 그림자가 따라오면 거기서 같이 맞으면 돼. 여기서 끝을 기다리는 것보다는 나아."',
    choices: [
      { text: '함께 떠난다', effects: { traits: { impulse: 5, compassion: 4 }, toll: 10, flags: ['an_fled_together'] }, result: '항구까지 사흘. 배에 오르기 직전, 하늘의 금이 한 뼘 넓어졌다. {love:이} 먼저 {name}의 손을 놓았다. "돌아가야 하는구나." 둘은 함께 돌아왔다. 짐은 항구에 두고.' },
      { text: '"나는 여기서 끝을 봐야 해."', effects: { traits: { devotion: 5, cold: 3 }, dominance: 4 }, result: '{love:은} 짐을 내려놓고 {name}의 옆에 앉았다. "그럼 나도 여기서 볼게." 둘은 노을이 질 때까지 하늘의 금을 올려다보았다.' },
    ],
  },
  {
    id: 'an_friend_eaten',
    era: A,
    stage: 'youngAdult',
    when: { flags: ['an_friend'], ageMin: 26 },
    text: '{friend:이} 문간에 쓰러져 있었다. 발밑에 그림자가 없었다. 발밑의 것이 변명처럼 중얼거렸다. "참았다. 이십 년을 참았어. 더는 못 참겠다."',
    choices: [
      { text: '"돌려줘. 내 걸 가져가."', effects: { traits: { compassion: 6 }, toll: 24, lose: '{friend}와의 어린 날의 기억' }, result: '{friend}의 그림자가 돌아왔다. 대신 {name:은} 성벽 위를 함께 뛰던 날들을 잃었다. {friend:이} 눈을 떴을 때, {name:은} 그 얼굴이 왜 이렇게 반가운지 알 수 없었다.' },
      { text: '{friend}의 손을 잡고 마지막까지 곁에 있는다', effects: { traits: { devotion: 5, compassion: 3 }, affinity: -6, flags: ['an_friend_lost'] }, result: '{friend:은} 새벽에 숨을 거두었다. 마지막 말은 이랬다. "하나는 내가 들어 준다고 했잖아. 미안해, 못 들어서." 발밑의 것은 그날 밤 처음으로 아무것도 먹지 않았다.' },
    ],
  },
  {
    id: 'an_sky',
    era: A,
    stage: 'youngAdult',
    when: { ageMin: 27 },
    spectacle: { art: 'eye', tone: 'dread', title: '하늘이 갈라졌다', sub: '금 사이로 눈 하나가 칼데온을 내려다보았다' },
    text: '한낮에 하늘이 어두워졌다. 머리카락 같던 금이 어느새 강처럼 넓어져 있었다. 그 틈 사이로 거대한 눈 하나가 칼데온을 내려다보았다. 같은 순간 {name}의 발밑에서도 똑같은 눈이 떠졌다.',
    choices: [
      {
        text: '하늘의 눈을 마주 본다',
        effects: { traits: { ambition: 4, cold: 3 }, dominance: 12, toll: 6 },
        result: '하늘의 눈이 먼저 감겼다. 발밑의 눈도 따라 감겼다. {name:은} 알았다. 저것과 이것은 같은 것이다. 그리고 그 고삐 한쪽 끝은 아직 자기 손에 있다.',
        risk: { by: 'dominance', chance: 0.4, effects: { traits: { suspicion: 4 }, dominance: -8, toll: 24, lose: '왼쪽 눈의 빛' }, result: '눈을 마주친 순간 왼쪽 눈이 타는 듯했다. 다시 떴을 때 그쪽은 아무것도 보이지 않았다. 대신 감은 눈 안쪽에 그것이 보는 것이 보였다.' },
      },
      { text: '눈을 피해 사람들을 지하로 피신시킨다', effects: { traits: { compassion: 5, devotion: 3 }, flags: ['an_sheltered'] }, result: '신전 지하, 술 창고, 성벽 밑 수로. {name:은} 하루 종일 사람들을 아래로 내려보냈다. 사람들은 처음으로 {name:을} 피하지 않고 따라왔다.' },
    ],
  },
  {
    id: 'an_well_dream',
    era: A,
    stage: 'youngAdult',
    when: { ageMin: 28, any: [{ flags: ['an_looked_down'] }, { flags: ['an_asked_name'] }, { dominanceMin: 20 }] },
    text: '꿈에서 {name:은} 방바닥의 그 금을 따라 한없이 내려갔다. 맨 아래, 붉은 불씨 옆에 발밑의 것이 웅크리고 있었다. 아이처럼 작았다. "여기는 조용하다. 여기서라면 배고프지 않아. 혼자만 아니면."',
    choices: [
      { text: '"그럼 내가 같이 있어 줄게."', effects: { traits: { devotion: 5, compassion: 4 }, affinity: 8, flags: ['well_dream'] }, result: '깨어 보니 방바닥의 금이 사람 하나 들어갈 만큼 벌어져 있었다. 아래에서 올라오는 바람은 따뜻했다. 꿈에서처럼.' },
      { text: '"거기 혼자 있어. 영원히."', effects: { traits: { cold: 5 }, dominance: 8, flags: ['well_dream'] }, result: '꿈속의 그것이 고개를 들었다. 슬픈 얼굴이었는지 웃는 얼굴이었는지, 깨어난 뒤에는 기억나지 않았다. 방바닥의 금이 한 뼘 더 벌어져 있었다.' },
    ],
  },
  {
    id: 'an_mother_last',
    era: A,
    stage: 'youngAdult',
    when: { ageMin: 29 },
    text: '어머니가 앓아누웠다. 머리맡의 등불은 여전히 {name}의 바로 위에 걸려 있었다. 어머니는 그 등불을 가리키며 웃었다. "다 큰 애를 아직도 숨기고 있네."',
    choices: [
      { text: '등불을 끄고 그림자 둘을 다 보여 드린다', effects: { traits: { compassion: 4, devotion: 4 }, affinity: 6 }, result: '어머니는 바닥의 두 그림자를 오래 보았다. "둘 다 내 새끼다." 발밑의 것이 그 말에 몸을 떨었다. 어머니는 그해 겨울을 넘기지 못했다.' },
      { text: '"그동안 숨겨 주셔서 고마워요."', effects: { traits: { devotion: 5 } }, result: '어머니는 {name}의 손을 쥐었다. 손바닥의 붉은 세 줄을 엄지로 쓸었다. "이건 숨겨 줄 수가 없었지." 어머니는 그해 겨울을 넘기지 못했다.' },
    ],
  },
  {
    id: 'an_eve',
    era: A,
    stage: 'youngAdult',
    forced: true,
    when: { ageMin: 30 },
    text: '멸망의 날 전야. 칼데온의 모든 그림자가 {name}의 발밑 쪽으로 기울었다. 떠도는 것들이 성벽 위에 줄지어 앉아 기다렸다. 손바닥의 세 줄이 뜨거웠다.\n\n발밑의 것이 물었다. "내일이다. 너는 어떻게 끝낼 거지?"',
    choices: [
      { text: '"끝내지 않아. 묶을 거야."', effects: { traits: { ambition: 4, devotion: 3 }, dominance: 6 }, result: '"묶는다." 그것이 그 말을 굴려 보았다. "시작, 그리고 묶는다. 너한테 배운 말이 늘어 가는군."' },
      { text: '"네가 원하는 건 뭐야?"', effects: { traits: { compassion: 4, suspicion: 3 }, affinity: 6 }, result: '긴 침묵. "배고프지 않은 것. 그리고… 혼자가 아닌 것." 세계를 끝낼 것의 대답치고는 너무 작았다.' },
      { text: '아무 말 없이 밤새 성벽 위에 앉아 있는다', effects: { traits: { cold: 3, devotion: 3 } }, result: '떠도는 것들과 함께 마지막 칼데온의 밤을 보았다. 별이 금 사이로 하나씩 빨려 들어갔다.' },
    ],
  },
  {
    id: 'an_last_day',
    era: A,
    stage: ['youngAdult', 'midlife'],
    forced: true,
    when: { ageMin: 31 },
    spectacle: { art: 'calamity', tone: 'doom', title: '멸망의 날', sub: '칼데온, 하이델력 이전의 마지막 해' },
    text:
      '하늘의 금이 다 벌어졌다. 칼데온의 첨탑들이 소리 없이 기울었다. 사람들의 그림자가 발밑에서 뜯겨 하늘로 빨려 올라갔다. 그리고 {name}의 발밑에서, 그것이 처음으로 온몸을 일으켰다.\n\n' +
      '세계를 끝낼 것이 {name:을} 내려다보았다. "마지막으로 묻는다. 어떻게 끝낼 거지?"',
    choices: [
      { text: '양피지를 펼치고, 손바닥의 피로 첫 서명을 한다', when: { flags: ['pact_drafted'] }, hint: '돌이킬 수 없다', effects: { ending: 'ancient_first' } },
      { text: '그것을 끌어안고, 땅 밑 가장 깊은 곳으로 함께 내려간다', when: { any: [{ flags: ['well_dream'] }, { dominanceMin: 30 }] }, hint: '돌이킬 수 없다', effects: { ending: 'ancient_well' } },
      {
        text: '피로 명령한다. "나와 함께 잠들어라."',
        hint: '돌이킬 수 없다',
        effects: { ending: 'ancient_well' },
        result: '손바닥의 세 줄 중 하나가 불타올랐다. 그것이 무릎을 꿇었다. 처음으로, 완전히.',
        lastWord: { twisted: { ending: 'ancient_ruin' }, twistedResult: '그것은 명령대로 잠들었다. 칼데온을 다 먹고 난 다음에. 잠드는 것과 먹는 것의 순서는 명령에 없었다.' },
      },
      { text: '눈을 감고, 그것이 먹게 둔다', hint: '돌이킬 수 없다', effects: { ending: 'ancient_ruin' } },
    ],
  },
];

export const ANCIENT_FILLERS: FillerDef[] = [
  { era: A, text: '발밑의 것이 오늘은 조용했다. 조용한 날이 더 무서웠다.' },
  { era: A, text: '칼데온의 종탑에서 정오의 종이 울렸다. {name}의 오두막 쪽 종만 소리가 나지 않았다.' },
  { era: A, text: '그림자가 한 박자 늦게 따라왔다. 아니, 한 박자 먼저 갔다.' },
  { era: A, stage: 'childhood', text: '어머니가 등불의 심지를 갈았다. 등불은 늘 {name}의 머리 바로 위에 걸려 있었다.' },
  { era: A, stage: 'childhood', text: '{name:은} 그림자와 숨바꼭질을 했다. 그림자가 술래가 되면 동네 개들이 숨었다.' },
  { era: A, stage: 'childhood', text: '신전 사제들이 집 앞을 지나며 걸음을 늦췄다.' },
  { era: A, stage: 'youth', text: '운하에서 노래하는 목소리가 또 들렸다. 가사는 없고, 기다림만 있었다.' },
  { era: A, stage: 'youth', text: '시장 사람들이 {name}의 그림자를 밟지 않으려고 길을 비켰다.' },
  { era: A, stage: 'youth', text: '밤하늘 한가운데 머리카락 같은 금이 하나 보였다. 어제보다 조금 길었다.' },
  { era: A, stage: ['youngAdult', 'midlife'], text: '하늘의 금 너머에서 바람이 불어왔다. 따뜻한 바람이었다.' },
  { era: A, stage: ['youngAdult', 'midlife'], text: '칼데온의 아이들이 {name}의 이름을 부르며 뒤를 따랐다. 무서워서인지 좋아서인지, 아이들도 몰랐다.' },
  { era: A, stage: ['youngAdult', 'midlife'], text: '왕궁 첨탑의 깃발이 바람도 없이 {name} 쪽으로 기울었다.' },
  { era: A, when: { flags: ['an_love'] }, text: '망루 위에서 {love:이} 노을을 보며 기다리고 있었다.' },
  { era: A, when: { flags: ['pact_drafted'] }, text: '품 안의 양피지가 밤마다 조금씩 무거워졌다.' },
  { era: A, when: { flags: ['an_friend'] }, text: '{friend:이} 성벽 위에서 손을 흔들었다. 그림자는 하나, 무사했다.' },
];
