// 삶의 결: 유년기·소년기. 계약체보다 사람이 앞에 서는 장면들 — 배고픔, 학교, 일, 가족, 첫 도박.
// 한 번의 선택으로 계층이 크게 움직이는 갈림길(입양, 위조 서류, 판돈)을 섞는다.
// 유년기 사건은 감정식(13세) 전이므로 등급을 말하지 않는다. 본문에는 되도록 계약체를 세우지 않는다(떠난 생에서도 나오도록).
import type { EventDef } from '../../engine/types';

const HINT = '이 선택은 마음에 흔적을 남긴다';
const WIT = [{ tierMin: { suspicion: 2 } }, { tierMin: { ambition: 2 } }, { tierMin: { cold: 2 } }] as const;

export const journey: EventDef[] = [
  // ── 유년기 (0~12)
  {
    id: 'jc_bread',
    stage: 'childhood',
    when: { rankMax: 5, ageMin: 6 },
    text: '사흘째 아무것도 먹지 못했다. 잿물 시장의 빵 가게 앞, 주인이 잠깐 등을 돌렸다. 진열대 맨 끝의 빵 한 덩이가 손에 닿을 거리였다.',
    choices: [
      { text: '빵을 집어 달린다', effects: { traits: { impulse: 5, cold: 2 } }, result: '골목 셋을 지나서야 멈췄다. 빵은 아직 따뜻했다. 다음 날부터 가게 주인은 {name:을} 알아보았다.' },
      { text: '빵을 집어, 더 어린 아이와 나눈다', hint: HINT, effects: { traits: { impulse: 3, compassion: 5 } }, result: '반쪽은 금방 사라졌다. 아이는 이름을 말해 주지 않았지만, 그 뒤로 시장에서 마주치면 손을 흔들었다.' },
      { text: '주인에게 일을 시켜 달라고 한다', effects: { traits: { devotion: 4, ambition: 2 } }, result: '하루 종일 밀가루 포대를 날랐다. 저녁에 받은 것은 타서 팔지 못하는 빵 두 개였다. 처음으로 번 음식이었다.' },
      { text: '참고 돌아선다', effects: { traits: { cold: 4, devotion: 2 } }, result: '배는 계속 고팠다. 대신 그날 밤, 배고픔을 견디는 법을 하나 배웠다.' },
    ],
  },
  {
    id: 'jc_fever',
    stage: 'childhood',
    when: { ageMin: 4 },
    text: '겨울 초입, {name:이} 열병에 걸렸다. 사흘 밤낮을 앓는 동안 부모는 약값을 구하러 집 안의 물건을 하나씩 내다 팔았다.',
    choices: [
      { text: '살아서 꼭 갚겠다고 다짐한다', effects: { traits: { devotion: 6, ambition: 2 } }, result: '열이 내린 아침, 집 안은 이상하게 넓어 보였다. 어머니의 은반지가 보이지 않았다. {name:은} 그 손가락을 오래 기억했다.' },
      { text: '앓는 동안 꾼 꿈을 붙든다', effects: { traits: { suspicion: 3, impulse: 3 } }, result: '꿈속에서 누군가 장부를 펼쳐 {name}의 이름을 찾고 있었다. 깨어나서도 그 펜 소리가 귀에 남았다.' },
      { text: '약을 거절하고 버틴다', effects: { traits: { cold: 4, impulse: 2 }, toll: 3 }, result: '열은 결국 내렸다. 다만 그해 겨울 이후로 {name:은} 추위를 잘 느끼지 못했다.' },
    ],
  },
  {
    id: 'jc_letters',
    stage: 'childhood',
    when: { rankMax: 9, ageMin: 5 },
    text: '계약소 뒷마당에 자선 학교가 열렸다. 하루 두 시간, 글자를 가르쳐 준다고 했다. 그 시간이면 굴뚝을 하나 더 쑤실 수 있었다.',
    choices: [
      { text: '학교에 간다', effects: { traits: { ambition: 4, devotion: 2 }, flags: ['can_read'] }, result: '첫날 배운 글자는 자기 이름이었다. 그날 밤 {name:은} 손가락으로 벽에 이름을 백 번 썼다.' },
      { text: '일을 한다', effects: { traits: { devotion: 4, cold: 2 } }, result: '굴뚝 하나만큼의 동전이 늘었다. 학교 창 너머로 들리는 아이들의 낭독 소리가 한동안 귀에 걸렸다.' },
      { text: '낮엔 일하고, 밤에 학교 아이에게 글자를 배운다', effects: { traits: { ambition: 6, impulse: -2 }, flags: ['can_read'], toll: 2 }, result: '잠이 줄었다. 대신 일 년 뒤에는 계약소 벽보를 혼자 읽을 수 있었다. 벽보에는 생각보다 거짓말이 많았다.' },
    ],
  },
  {
    id: 'jc_stairs_lost',
    stage: 'childhood',
    when: { rankMax: 7, ageMin: 5 },
    text: '축제 날 사람 물결에 떠밀려, {name:은} 대계단 꼭대기 근처까지 올라가 버렸다. 금빛 회랑의 문 앞이었다. 하인 하나가 {name:을} 내려다보았다.',
    choices: [
      { text: '울지 않고 길을 묻는다', effects: { traits: { devotion: 3, cold: 2 } }, result: '하인은 의외로 친절했다. 계단 중간까지 데려다주며, 회랑 아이들은 이 시간에 무엇을 먹는지 이야기해 주었다. {name:은} 그 이야기를 오래 곱씹었다.' },
      { text: '회랑 안을 몰래 들여다본다', effects: { traits: { ambition: 6, impulse: 3 } }, result: '천장까지 닿는 금빛 그림자들이 보였다. 경비에게 끌려 나오면서도 {name:은} 고개를 돌리지 않았다. 언젠가 저 안으로 들어가겠다고 생각했다.' },
      { text: '하인의 주머니에서 은수저 하나를 슬쩍한다', effects: { traits: { impulse: 5, suspicion: 3 } }, result: '은수저는 시장에서 한 달 치 빵값이 되었다. 회랑 사람들은 수저 하나가 없어진 것도 모를 것이다.' },
    ],
  },
  {
    id: 'jc_adoption',
    stage: 'childhood',
    when: { rankMax: 5, ageMin: 6 },
    weight: 6,
    text: '아이 없는 회랑의 기사 부부가 골목에 내려왔다. 그들은 아이들을 한 줄로 세워 손바닥을 들여다보더니, {name} 앞에서 오래 멈췄다. "이 아이로 하겠소. 부모에게는 넉넉히 치르리다."',
    choices: [
      { text: '따라간다', effects: { traits: { ambition: 6, cold: 4 }, rankAtLeast: 10, flags: ['adopted_up'], lose: '골목의 가족' }, result: '마차 창밖으로 어머니가 보였다. 손에 쥔 돈주머니를 내려다보며, 끝까지 고개를 들지 않았다. 그날 밤 {name:은} 비단 이불 속에서 처음으로 소리 없이 울었다.' },
      { text: '어머니의 치맛자락을 붙든다', hint: HINT, effects: { traits: { devotion: 6, compassion: 3 } }, result: '기사 부부는 어깨를 으쓱하고 옆집 아이를 데려갔다. 그 집은 그해 겨울 처음으로 장작을 넉넉히 샀다. {name}의 집은 아니었다.' },
      { text: '"동생을 데려가세요. 걔가 더 똑똑해요."', effects: { traits: { compassion: 5, cold: 3 } }, result: '동생은 마차에 오르며 한 번 뒤돌아보았다. 몇 년 뒤 동생의 편지가 왔다. 글씨가 아주 반듯했다.' },
    ],
  },
  {
    id: 'jc_fire',
    stage: ['childhood', 'youth'],
    when: { rankMax: 6, ageMin: 5 },
    text: '한밤중에 골목에 불이 났다. 재의 골목의 불은 빠르다. 연기 속에서 옆집 노인의 기침 소리가 들렸다.',
    choices: [
      { text: '연기 속으로 들어간다', hint: HINT, effects: { traits: { compassion: 6, impulse: 4 }, toll: 4, flags: ['alley_hero'] }, result: '노인을 업고 나왔을 때 {name}의 머리카락 절반이 타 있었다. 다음 날 골목 사람들이 문 앞에 빵과 소금을 놓고 갔다.' },
      { text: '어른들을 부르러 달린다', effects: { traits: { devotion: 3, cold: 2 } }, result: '어른들이 물통을 들고 왔을 때 노인은 이미 기어 나와 있었다. 아무도 {name:을} 탓하지 않았다. {name:은} 스스로를 조금 탓했다.' },
      { text: '불길이 번지기 전에 우리 집 물건부터 챙긴다', effects: { traits: { cold: 5, devotion: 2 } }, result: '이불 두 채와 냄비 하나를 건졌다. 노인은 살았지만, 그 뒤로 {name:과} 눈을 마주치지 않았다.' },
      { text: '불난 집에서 쓸 만한 것을 줍는다', effects: { traits: { impulse: 4, cold: 4 }, rank: 1 }, result: '타다 남은 상자 안에 은화 주머니가 있었다. 그 돈으로 이듬해 한 칸 위 골목으로 이사했다. 아무도 묻지 않았다.' },
    ],
  },
  {
    id: 'jc_well_dare',
    stage: 'childhood',
    when: { district: ['well', 'ash'], ageMin: 7 },
    text: '골목 아이들이 내기를 했다. 우물 둘째 사다리까지 내려갔다 오는 아이가 대장이다. 아무도 먼저 나서지 않았다.',
    choices: [
      { text: '먼저 내려간다', effects: { traits: { impulse: 6, ambition: 3 } }, result: '둘째 사다리 아래에서 누군가 {name}의 발목을 잡았다. 차가운 손이었다. 비명을 지르며 올라왔지만, 그날부터 대장은 {name:이었}다.' },
      { text: '아무도 안 내려간다는 쪽에 돈을 건다', effects: { traits: { suspicion: 4, ambition: 4 } }, result: '모두가 누군가는 내려간다는 쪽에 걸었고, {name:은} 아무도 안 내려간다는 쪽에 걸었다. 결국 아무도 내려가지 않았고, 판돈은 {name}의 주머니로 들어갔다.' },
      { text: '"그만둬. 거긴 진짜로 사람이 죽어."', hint: HINT, effects: { traits: { compassion: 4, suspicion: 2 } }, result: '아이들이 겁쟁이라고 놀렸다. 일주일 뒤, 옆 골목 아이 하나가 그 사다리에서 돌아오지 않았다.' },
    ],
  },
  {
    id: 'jc_debt_men',
    stage: 'childhood',
    when: { rankMax: 8, ageMin: 4 },
    text: '징수관 둘이 문을 두드렸다. 아버지가 계약소에 진 빚이 석 달 밀렸다고 했다. 어머니는 {name:을} 등 뒤로 숨겼다.',
    choices: [
      { text: '징수관의 장부를 훔쳐본다', effects: { traits: { suspicion: 5, ambition: 3 }, flags: ['can_read'] }, result: '숫자가 이상했다. 이자가 두 번 붙어 있었다. 어머니에게 말했더니, 어머니는 그 줄을 짚으며 오래 울었다. 빚은 절반으로 줄었다.' },
      { text: '어머니 앞을 막아선다', hint: HINT, effects: { traits: { devotion: 5, impulse: 4 } }, result: '징수관은 웃으며 {name}의 머리를 쓰다듬었다. 그리고 부엌의 솥을 들고 나갔다. 그 웃음이 맞는 것보다 더 아팠다.' },
      { text: '숨어서 지켜만 본다', effects: { traits: { cold: 4, suspicion: 3 } }, result: '그들이 무엇을 가져가는지, 무슨 말로 겁을 주는지 하나도 빠짐없이 외웠다. 언젠가 쓸 데가 있을 것 같았다.' },
    ],
  },
  {
    id: 'jc_sibling',
    stage: 'childhood',
    when: { ageMin: 4 },
    text: '동생이 태어났다. 집은 더 좁아졌고, 밥은 더 묽어졌다. 어머니는 {name}에게 동생을 맡기고 새벽 일을 나갔다.',
    choices: [
      { text: '동생을 업고 다닌다', hint: HINT, effects: { traits: { devotion: 6, compassion: 3 }, flags: ['raised_sibling'] }, result: '동생은 엄마보다 {name:을} 먼저 불렀다. 등이 늘 무거웠고, 이상하게 그게 싫지 않았다.' },
      { text: '동생을 옆집에 맡기고 일을 나간다', effects: { traits: { ambition: 4, cold: 3 } }, result: '하루 동전 몇 닢이 늘었다. 저녁에 데리러 가면 동생은 늘 울다 지쳐 잠들어 있었다.' },
      { text: '동생이 미워서 몰래 꼬집는다', effects: { traits: { impulse: 4, cold: 2 } }, result: '동생이 울 때마다 어머니가 달려왔다. 그게 좋았다. 몇 년 뒤 그 기억이 떠오를 때마다 얼굴이 뜨거워졌다.' },
    ],
  },
  {
    id: 'jc_apprentice',
    stage: 'childhood',
    when: { ageMin: 9, rankMax: 8 },
    text: '열 살이 되자 골목의 장인들이 일손을 찾으러 왔다. 대장장이, 장부 제본공, 잿물 염색공. 셋 다 {name:을} 받아 주겠다고 했다.',
    choices: [
      { text: '대장장이 밑으로 간다', effects: { traits: { devotion: 4, impulse: 2 }, flags: ['craft_smith'] }, result: '첫 해에 손바닥이 세 번 벗겨졌다. 셋째 해에 처음으로 혼자 못 하나를 만들었다. 삐뚤었지만, 박혔다.' },
      { text: '장부 제본공 밑으로 간다', effects: { traits: { suspicion: 3, ambition: 3 }, flags: ['craft_binder', 'can_read'] }, result: '남의 계약서를 엮으며 글을 익혔다. 어떤 계약서는 엮는 손이 떨릴 만큼 끔찍했다. 제본공은 읽지 말라고 했지만, {name:은} 다 읽었다.' },
      { text: '아무 데도 안 가고 시장에서 심부름을 한다', effects: { traits: { impulse: 4, ambition: 3 }, flags: ['market_runner'] }, result: '매일 일이 달랐고, 매일 사람이 달랐다. 일 년이면 시장의 누가 누구에게 빚졌는지 다 알게 되었다.' },
    ],
  },
  {
    id: 'jc_noble_toy',
    stage: 'childhood',
    when: { rankMax: 9, ageMin: 5 },
    text: '회랑 아이가 마차에서 떨어뜨린 태엽 새가 {name}의 발치로 굴러왔다. 금으로 된 날개가 아직 파닥이고 있었다.',
    choices: [
      { text: '쫓아가서 돌려준다', effects: { traits: { devotion: 4, compassion: 2 } }, result: '마차가 멈췄다. 회랑 아이는 고맙다는 말 대신 동전 한 닢을 던졌다. 동전은 진흙에 박혔다. {name:은} 그걸 주웠다.' },
      { text: '가진다', effects: { traits: { impulse: 4, ambition: 3 } }, result: '밤마다 이불 속에서 태엽을 감았다. 금 날개가 파닥이는 동안만은 {name}도 회랑 아이였다.' },
      { text: '팔아서 가족의 겨울 장작을 산다', effects: { traits: { cold: 3, devotion: 4 } }, result: '태엽 새 하나가 장작 한 수레가 되었다. 그해 겨울 집 안은 따뜻했다. 회랑 아이는 아마 새 것을 샀을 것이다.' },
    ],
  },
  {
    id: 'jc_essay',
    stage: 'childhood',
    when: { flags: ['can_read'], rankMax: 9, ageMin: 9 },
    weight: 16,
    text: '계약소가 글짓기 대회를 열었다. 주제는 "하이델의 계단은 왜 공정한가". 일등에게는 계약소 학당 장학금이 주어진다.',
    choices: [
      { text: '시키는 대로 계단을 찬양한다', effects: { traits: { ambition: 6, cold: 3 }, rank: 1, flags: ['registry_scholar'] }, result: '일등이었다. 심사관이 {name}의 손을 잡고 흔들었다. 집에 오는 길에 원고를 다시 읽어 보았다. 한 줄도 믿지 않는 글이었다.' },
      { text: '계단이 왜 불공정한지 쓴다', hint: HINT, effects: { traits: { impulse: 5, compassion: 3 }, flags: ['marked_writer'] }, result: '상은 받지 못했다. 대신 며칠 뒤 낯선 어른이 찾아와 그 글을 베껴 가도 되겠냐고 물었다. 손목에 실을 감은 사람이었다.' },
      { text: '아무 주제나 아름답게 써서 내 본다', effects: { traits: { devotion: 3, impulse: 2 } }, result: '심사관은 원고를 끝까지 읽고 한숨을 쉬었다. "글은 좋은데 주제가 틀렸다." 그 말이 칭찬인지 아닌지 {name:은} 몇 년이 지나서야 알았다.' },
    ],
  },
  {
    id: 'jc_runaway',
    stage: 'childhood',
    when: { ageMin: 8 },
    text: '아버지가 또 술을 마시고 들어왔다. 오늘은 그릇이 아니라 {name:을} 향해 손이 올라갔다.',
    choices: [
      { text: '그날 밤 집을 나간다', effects: { traits: { impulse: 6, cold: 4 }, rank: -1, flags: ['ran_away'] }, result: '첫날 밤은 다리 밑에서 잤다. 둘째 날 밤에는 다리 밑에 사는 아이들이 자리를 내주었다. 집보다 춥고, 집보다 조용했다.' },
      { text: '맞고, 동생을 지킨다', hint: HINT, effects: { traits: { devotion: 6, cold: 3 }, toll: 2 }, result: '아침에 아버지는 아무것도 기억하지 못했다. {name:은} 모든 것을 기억했다.' },
      { text: '아버지의 술병을 모두 우물에 던진다', effects: { traits: { impulse: 5, devotion: 3 } }, result: '아버지는 사흘을 떨다가, 나흘째 되던 날 처음으로 맨정신으로 {name}의 이름을 불렀다. 오래가지는 않았다.' },
    ],
  },
  {
    id: 'jc_plague',
    stage: ['childhood', 'youth'],
    when: { ageMin: 5 },
    text: '역병이 돌았다. 계약소는 우물과 골목 사이의 계단을 막았다. 위로 올라가는 길은 막혔고, 아래에서는 매일 수레가 나갔다.',
    choices: [
      { text: '시체 수레를 끄는 일을 한다', effects: { traits: { cold: 6, devotion: 2 }, toll: 4, rank: 1 }, result: '하루에 은화 한 닢. 역병이 끝났을 때 {name:은} 골목에서 가장 돈 많은 아이였고, 가장 말이 없는 아이였다.' },
      { text: '아픈 이웃에게 물을 나른다', hint: HINT, effects: { traits: { compassion: 6, devotion: 3 }, toll: 6 }, result: '물을 받아 마신 사람 중 절반이 살았다. 살아남은 사람들은 평생 {name:을} 축제 때 상석에 앉혔다.' },
      { text: '막힌 계단을 몰래 넘어 위로 도망친다', effects: { traits: { impulse: 5, suspicion: 4 }, rank: 1, flags: ['crossed_stair'] }, result: '경비의 등 뒤로 기어올랐다. 위 골목은 깨끗했고, 아무도 기침하지 않았다. 아무도 {name:을} 반기지도 않았다.' },
    ],
  },

  // ── 소년기 (13~19)
  {
    id: 'jy_exam',
    stage: 'youth',
    when: { rankMax: 9 },
    text: '계약소 하급 서기 시험이 열렸다. 등급은 보지 않는 유일한 시험이라고 했다. 합격자 열 명 중 아홉은 서기 집안 아이들이었다.',
    choices: [
      { text: '석 달 동안 잠을 줄여 공부한다', effects: { traits: { ambition: 6, devotion: 3 }, toll: 3, rankAtLeast: 6, flags: ['clerk_exam'] }, result: '합격자 명단 맨 끝에 {name}의 이름이 있었다. 서기 집안 아이들이 그 이름을 손가락으로 짚으며 웃었다. {name:은} 웃지 않았다. 명단에 있는 것은 사실이었으니까.' },
      { text: '시험지를 미리 빼돌린다', when: { any: [...WIT] }, effects: { traits: { suspicion: 5, cold: 4 }, rankAtLeast: 6, flags: ['clerk_exam', 'cheated_exam'] }, result: '만점이었다. 너무 완벽해서 감독관이 한 번 더 {name:을} 쳐다보았다. 그 눈빛을 오래 잊지 못할 것 같았다.' },
      { text: '포기한다. 서기 집안의 시험이다', effects: { traits: { cold: 3, ambition: -4 } }, result: '시험 날 {name:은} 시장에서 일했다. 저녁에 합격자들이 축하주를 마시는 소리가 골목까지 들렸다.' },
    ],
  },
  {
    id: 'jy_gang',
    stage: 'youth',
    when: { rankMax: 5 },
    text: '골목 패거리의 우두머리가 {name:을} 불렀다. "너 눈치가 빠르더라. 우리랑 일하자. 계단 위 놈들 주머니는 생각보다 두꺼워."',
    choices: [
      { text: '패거리에 든다', effects: { traits: { impulse: 5, cold: 3 }, flags: ['gang_member'] }, result: '첫 일은 망보기였다. 둘째 일은 칼을 쥐는 것이었다. 셋째 일부터는 세지 않았다.' },
      { text: '거절하고, 그 뒤로 길을 돌아 다닌다', effects: { traits: { suspicion: 4, devotion: 2 } }, result: '우두머리는 웃으며 보내 주었다. 다음 날 {name}의 집 창문이 깨져 있었다. 경고였다.' },
      { text: '들어가는 척하고 계약소에 밀고한다', effects: { traits: { cold: 5, ambition: 4 }, rank: 1, flags: ['informer'] }, result: '패거리는 한 달 만에 흩어졌다. 계약소는 {name}에게 은화 열 닢과 새 신발을 주었다. 그 신발을 신고 골목을 걸을 수는 없었다.' },
    ],
  },
  {
    id: 'jy_page',
    stage: 'youth',
    when: { rankMin: 3, rankMax: 9 },
    text: '회랑의 대가문이 시동을 뽑는다는 공고가 붙었다. 얼굴이 반반하고 입이 무거운 아이. 시동은 주인의 연회에 따라 들어간다.',
    choices: [
      { text: '지원한다', effects: { traits: { ambition: 5, devotion: 3 }, rankAtLeast: 9, flags: ['noble_page'] }, result: '뽑혔다. 첫날 주인의 신발을 닦았고, 셋째 날 주인의 비밀 하나를 들었다. 시동의 진짜 일은 듣고도 못 들은 척하는 것이었다.' },
      { text: '지원서에 집안을 속여 쓴다', when: { any: [...WIT] }, effects: { traits: { suspicion: 4, ambition: 5 }, rankAtLeast: 10, flags: ['noble_page', 'forged_papers'] }, result: '감정관 가문의 막내라고 적었다. 아무도 확인하지 않았다. 회랑의 문은 생각보다 쉽게 열렸다. 닫힐 때는 어떨지 모를 일이었다.' },
      { text: '"남의 신발은 안 닦는다."', effects: { traits: { impulse: 4, cold: 2 } }, result: '공고문을 지나치며 침을 뱉었다. 몇 년 뒤, 그때 뽑힌 아이가 의원의 서기가 되었다는 소식을 들었다.' },
    ],
  },
  {
    id: 'jy_low_grade_bully',
    stage: 'youth',
    when: { gradeMax: 2, flags: ['appraised'] },
    weight: 14,
    text: '감정식 이후, 같은 줄에 섰던 아이들이 {name:을} 다르게 불렀다. "최하." "찌꺼기." 오늘은 그들이 {name}의 신발을 우물에 던졌다.',
    choices: [
      { text: '주먹으로 갚는다', effects: { traits: { impulse: 6, cold: 2 }, toll: 2 }, result: '셋을 상대로 졌다. 그래도 넷째 날부터는 아무도 그 이름으로 부르지 않았다. 등급으로 못 이기면, 맞는 걸로라도 이긴다.' },
      { text: '그들의 약점을 하나씩 모은다', when: { any: [...WIT] }, effects: { traits: { suspicion: 6, cold: 4 }, flags: ['holds_secrets'] }, result: '우두머리 아이의 아버지는 징수관 돈을 빼돌리고 있었다. {name:은} 그 사실을 아이의 귀에만 속삭였다. 다음 날 신발이 돌아왔다. 새 신발이었다.' },
      { text: '맨발로 집에 가서, 그날부터 남들보다 두 배로 일한다', hint: HINT, effects: { traits: { devotion: 6, ambition: 4 } }, result: '등급은 바뀌지 않았다. 그러나 이 년 뒤, {name:을} 놀리던 아이들 중 누구보다 먼저 자기 방을 얻었다.' },
      { text: '모든 걸 계약체 탓으로 돌린다', effects: { traits: { cold: 4, impulse: 3 }, affinity: -6 }, result: '그날 밤 그림자를 노려보며 잠들었다. 그림자도 {name:을} 노려보았다.' },
    ],
  },
  {
    id: 'jy_high_grade_crowd',
    stage: 'youth',
    when: { gradeMin: 5, flags: ['appraised'] },
    weight: 14,
    text: '감정식 이후 {name}의 집 앞에는 매일 손님이 왔다. 중매쟁이, 길드 중개인, 회랑 가문의 집사, 모르는 친척들. 모두 선물을 들고 있었다.',
    choices: [
      { text: '가장 높은 값을 부르는 쪽을 고른다', effects: { traits: { ambition: 6, cold: 4 }, rank: 2, flags: ['sold_talent'] }, result: '회랑 가문의 후원을 받았다. 집은 두 계단 위로 이사했다. 계약서 맨 아래에는 작은 글씨로 "그 등급의 사용권은 후원 가문에 있다"고 적혀 있었다.' },
      { text: '모두 돌려보내고 스스로 길을 찾는다', hint: HINT, effects: { traits: { devotion: 4, suspicion: 4 } }, result: '선물은 하나도 받지 않았다. 다음 날부터 손님이 줄었다. 일 년 뒤에는 아무도 오지 않았다. 대신 {name}의 계약서에는 다른 이름이 적히지 않았다.' },
      { text: '선물만 받고 대답은 미룬다', effects: { traits: { suspicion: 5, impulse: 2 } }, result: '세 집안이 서로를 견제하는 동안 선물은 계속 쌓였다. 그 선물로 가족은 처음으로 고기를 먹었다. 언젠가는 대답해야 할 것이다.' },
    ],
  },
  {
    id: 'jy_gamble',
    stage: ['youth', 'youngAdult'],
    when: { rankMax: 9 },
    text: '잿물 시장 뒤편의 판에서 그림자 내기가 벌어졌다. 두 계약체 중 어느 쪽이 먼저 움직이는지에 거는 단순한 놀이. 한 판에 일 년 치 품삯이 오갔다.',
    choices: [
      { text: '가진 것을 전부 건다', effects: { traits: { impulse: 7, ambition: 3 }, flags: ['big_gamble'] }, result: '주사위 대신 그림자가 굴렀다.', next: 'jy_gamble_roll' },
      { text: '판을 깔아 주고 수수료를 챙긴다', when: { any: [...WIT] }, effects: { traits: { cold: 5, suspicion: 3 }, rank: 1, flags: ['ran_a_table'] }, result: '이기는 사람도 지는 사람도 판값은 냈다. 한 해 만에 {name:은} 판 셋을 굴리는 사람이 되었다.' },
      { text: '구경만 한다', effects: { traits: { suspicion: 3, cold: 2 } }, result: '한 남자가 집문서를 걸고 졌다. 그는 판 밖으로 걸어 나가 다시 돌아오지 않았다. {name:은} 그 얼굴을 기억해 두었다.' },
    ],
  },
  {
    id: 'jy_gamble_roll',
    stage: [],
    hold: true, // 결과는 하나로 정해져 있지만, 눈을 뜨는 건 플레이어가 한다
    text: '판 위의 두 그림자가 동시에 꿈틀거렸다. 숨을 죽인 사람들 사이에서, 한쪽이 아주 조금 먼저 움직였다.',
    choices: [
      { text: '눈을 뜬다', when: { any: [{ tierMin: { impulse: 2 }, tierMax: { suspicion: 1 } }, { gradeMin: 4 }] }, effects: { rank: 2, traits: { ambition: 4 } }, result: '이겼다. 판돈이 {name}의 무릎 위에 쏟아졌다. 그날 밤 두 계단 위의 셋방 열쇠를 샀다. 인생은 이렇게 한순간에 뒤집히기도 했다.' },
      { text: '눈을 뜬다', when: { any: [{ tierMin: { suspicion: 2 } }, { tierMax: { impulse: 1 } }], gradeMax: 3 }, effects: { rank: -2, toll: 4, traits: { cold: 4 }, lose: '모아 둔 모든 것' }, result: '졌다. 일 년 치가 아니라 삼 년 치였다. 판을 나서며 {name:은} 아까 집문서를 잃은 남자의 얼굴을 떠올렸다. 이제 같은 얼굴이었다.' },
    ],
  },
  {
    id: 'jy_temple',
    stage: 'youth',
    text: '신전에서 견습 사제를 모집했다. 먹고 자는 것은 공짜. 대신 열 해 동안 신전 밖으로 나갈 수 없다.',
    choices: [
      { text: '신전에 들어간다', effects: { traits: { devotion: 7, impulse: -4 }, flags: ['temple_novice'], rankAtLeast: 6 }, result: '처음으로 배불리 먹었다. 처음으로 기도라는 것을 했다. 대답은 없었지만, 조용한 방은 있었다.' },
      { text: '신전의 창고 열쇠를 노린다', effects: { traits: { impulse: 4, suspicion: 4 } }, result: '견습 사흘 만에 창고에 들어갔다. 성물이라는 것들은 대부분 평범한 뼈와 녹슨 쇠였다. {name:은} 아무것도 훔치지 않고 나왔다. 그게 더 무서웠다.' },
      { text: '"신이 있었다면 우물은 없었겠지."', effects: { traits: { cold: 4, suspicion: 3 } }, result: '모집관 사제가 고개를 끄덕였다. "맞는 말이다. 그래서 우리가 있는 거지." {name:은} 그 말을 한참 생각했다.' },
    ],
  },
  {
    id: 'jy_watch',
    stage: ['youth', 'youngAdult'],
    when: { rankMax: 9 },
    text: '계약소 경비대가 신병을 모았다. 창 한 자루와 회색 망토. 열 해를 채우면 골목에서 계약소 거리로 이름을 옮겨 준다.',
    choices: [
      { text: '경비대에 들어간다', effects: { traits: { devotion: 5, cold: 3 }, rankAtLeast: 6, flags: ['city_watch'] }, result: '첫 근무지는 우물로 내려가는 계단이었다. 올라오려는 사람을 막는 것이 일이었다. 그중 하나는 {name}의 옛 이웃이었다.' },
      { text: '들어가서 계단 통행증을 몰래 판다', when: { any: [...WIT] }, effects: { traits: { cold: 5, ambition: 5 }, rank: 2, flags: ['city_watch', 'sold_passes'] }, result: '한 장에 은화 세 닢. 일 년 만에 {name:은} 경비대 누구보다 부자가 되었다. 누군가 장부를 들여다보기 전까지는.' },
      { text: '들어가지 않는다', effects: { traits: { impulse: 3, compassion: 2 } }, result: '회색 망토를 입은 친구들이 골목을 지날 때마다 사람들이 고개를 숙였다. {name:은} 고개를 숙이지 않았다.' },
    ],
  },
  {
    id: 'jy_parent_sick',
    stage: ['youth', 'youngAdult'],
    text: '어머니가 쓰러졌다. 의사는 회랑에서만 파는 약이 있다고 했다. 약값은 {name:이} 삼 년 동안 벌 돈이었다.',
    choices: [
      { text: '빚을 낸다', effects: { traits: { devotion: 6, cold: -2 }, flags: ['debt_owed'], rank: -1 }, result: '어머니는 살았다. 빚쟁이의 장부에 {name}의 이름이 올라갔다. 이자는 매달 붙었고, 어머니는 매일 미안해했다.' },
      { text: '계약체에게 힘을 빌린다', effects: { traits: { ambition: 3, devotion: 4 }, toll: 8, affinity: 4 }, result: '약은 손에 들어왔다. 어떻게 들어왔는지는 묻지 않기로 했다. 그날 이후 {name}의 그림자가 조금 더 짙어졌다.' },
      { text: '어머니의 뜻대로 약을 포기한다', hint: HINT, effects: { traits: { cold: 4, compassion: 3 }, lose: '어머니' }, result: '어머니는 마지막으로 {name}의 손을 잡고 "잘 살아라"라고 했다. 장례에는 골목 사람 전부가 왔다. {name:은} 울지 않았다. 그게 어머니의 마지막 부탁이었다.' },
    ],
  },
  {
    id: 'jy_forger',
    stage: ['youth', 'youngAdult'],
    when: { rankMax: 7 },
    weight: 8,
    text: '시장 뒷골목의 노인이 속삭였다. "계약소 등록 서류, 한 계단 위로 고쳐 줄 수 있지. 두 계단도 된다. 값만 맞으면."',
    choices: [
      { text: '두 계단을 산다', effects: { traits: { ambition: 6, suspicion: 3 }, rank: 2, flags: ['forged_papers'] }, result: '종이 한 장이 바뀌었을 뿐인데, 다음 날부터 사람들의 말투가 달라졌다. 서류 맨 아래의 인장이 아주 조금 번져 있었다.' },
      { text: '한 계단만 산다. 들킬 위험이 적다', effects: { traits: { ambition: 4, suspicion: 4 }, rank: 1, flags: ['forged_papers'] }, result: '조심스러운 거짓말이었다. 그래도 거짓말은 거짓말이었다. 밤마다 그 서류가 서랍 안에서 숨 쉬는 것 같았다.' },
      { text: '노인을 경비대에 넘긴다', effects: { traits: { cold: 5, devotion: 2 }, flags: ['informer'] }, result: '노인의 작업실에서 위조 서류 수백 장이 나왔다. 그날 하이델에서 수백 명이 한꺼번에 계단 아래로 굴러떨어졌다.' },
      { text: '못 들은 척한다', effects: { traits: { suspicion: 2 } }, result: '노인은 어깨를 으쓱했다. 다음 사람에게 똑같은 말을 속삭였다.' },
    ],
  },
  {
    id: 'jy_leave_home',
    stage: 'youth',
    when: { ageMin: 16, ageMax: 17, rankMax: 7 },
    text: '열여섯이 되자 아버지가 말했다. "이제 네 밥은 네가 벌어라." 집에는 더 어린 입들이 있었다.',
    choices: [
      { text: '계단 위로 일자리를 찾아 떠난다', effects: { traits: { ambition: 5, impulse: 3 }, rank: 1 }, result: '짐은 보따리 하나였다. 위 동네의 첫 일은 남의 집 마당 쓸기였다. 그래도 위 동네였다.' },
      { text: '남아서 가족의 일을 잇는다', hint: HINT, effects: { traits: { devotion: 6, ambition: -3 } }, result: '아버지의 연장을 물려받았다. 연장의 손잡이는 아버지 손 모양으로 닳아 있었다. 몇 해가 지나자 {name}의 손 모양이 되었다.' },
      { text: '골목 아이들을 모아 자기 일을 벌인다', effects: { traits: { ambition: 5, cold: 3 }, flags: ['ran_crew'] }, result: '굴뚝 청소 조를 셋 꾸렸다. 아이들은 {name:을} "대장"이라고 불렀다. 대장은 아이들보다 먼저 일어나고 늦게 잤다.' },
    ],
  },
  {
    id: 'jy_wit_blackmail',
    stage: ['youth', 'youngAdult', 'midlife'],
    when: { flags: ['bribed_servant'] },
    weight: 20,
    text: '경주 전날 밤 매수했던 그 하인이 찾아왔다. 옷이 좋아져 있었다. "그때 일 기억하시죠? 회랑 사람들이 알면 재미있어할 것 같은데."',
    choices: [
      { text: '돈을 준다', effects: { traits: { cold: 3, suspicion: 4 }, rank: -1, flags: ['paying_blackmail'] }, result: '하인은 매해 봄마다 왔다. 매해 금액이 조금씩 올랐다. 이긴 경기 한 판의 값은 생각보다 비쌌다.' },
      { text: '더 큰 약점으로 되받는다', when: { any: [...WIT] }, effects: { traits: { suspicion: 6, cold: 5 } }, result: '하인이 주인의 금고에서 무엇을 빼돌렸는지 {name:은} 이미 알고 있었다. 짧은 대화였다. 하인은 다시 오지 않았다.' },
      { text: '먼저 스스로 밝힌다', hint: HINT, effects: { traits: { devotion: 5, impulse: 4 }, rank: -2, unflags: ['bribed_servant'] }, result: '회랑은 등급이 낮은 자가 꾀로 이긴 것을 용서하지 않았다. 가문 이름에서 {name}의 줄이 지워졌다. 그날 밤 처음으로 아무도 두렵지 않았다.' },
    ],
  },
];
