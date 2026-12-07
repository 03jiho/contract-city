// 한 생을 꿰는 축들. 몰입을 위해 "반드시 돌아오는" 이야기만 모았다.
//   1) 계약체의 숨은 목적: 계약체마다 왜 하필 이 아이와 계약했는가. 소년기·청년기·장년기에 단서가 하나씩(pur_1~3),
//      노년기 문턱에서 진실이 드러난다. 종언은 봉인 이야기가 따로 있어 제외한다. 떠난 계약체의 생에서는 열리지 않는다(absentOk).
//   2) 돌아오는 선택: 어릴 때 남긴 표식(flags)이 몇 년 뒤 사람이 되어 찾아온다.
//   3) 끝맺음: 소꿉친구·맞수·마음이 가던 사람과의 마지막 장면.
import type { ContractorKind, EventDef } from '../../engine/types';

const HINT = '이 선택은 마음에 흔적을 남긴다';

/** 단서 세 줄과 진실 한 장면. 단서는 선택 없이 지나가고, 진실에서 고른다 */
function purpose(kind: Exclude<ContractorKind, 'calamity'>, clues: [string, string, string], reveal: Omit<EventDef, 'id' | 'stage'>): EventDef[] {
  const id = `pur_${kind}`;
  return [
    { id: `${id}_1`, stage: 'youth', forced: true, when: { kind: [kind], ageMin: 15 }, text: clues[0], effects: { flags: ['pur_1'] } },
    // 청년기·장년기는 다른 강제 사건으로 붐빈다: 자리가 없으면 다음 단계에서라도 이어지게 두 단계를 열어 둔다
    { id: `${id}_2`, stage: ['youngAdult', 'midlife'], forced: true, when: { kind: [kind], ageMin: 26, flags: ['pur_1'] }, text: clues[1], effects: { flags: ['pur_2'] } },
    { id: `${id}_3`, stage: ['midlife', 'elder'], forced: true, when: { kind: [kind], ageMin: 41, flags: ['pur_2'] }, text: clues[2], effects: { flags: ['pur_3'] } },
    { id: `${id}_truth`, stage: 'elder', forced: true, ...reveal, when: { kind: [kind], ageMin: 57, flags: ['pur_3'], ...reveal.when } },
  ];
}

export const depth: EventDef[] = [
  // ══ 1) 계약체의 숨은 목적 ══
  ...purpose(
    'demon',
    [
      '{contractor:은} 계약서를 다시 꺼내 읽고 있었다. 몇 번째인지 모른다. 손가락이 멈추는 곳은 언제나 같았다. {name}의 이름이 적힌 칸.',
      '술집에서 낯선 악마의 계약자가 {name}의 이름을 듣고 잔을 내려놓았다. "그 이름, 저쪽에서는 꽤 비싸게 불리던데." 그 이상은 말하지 않았다.',
      '꿈에 끝없는 회랑이 나왔다. 벽마다 이름이 걸려 있고, 이름 아래에 값이 적혀 있었다. 가장 높은 곳에 걸린 이름이 {name}의 것이었다.',
    ],
    {
      text: '{contractor:이} 처음으로 거짓 없이 말했다. "악마들은 영혼을 사지 않는다. 이름을 산다. 스스로 지켜 낸 이름일수록 저쪽 서열에서 값이 오른다. 나는 네 이름이 다 익기를 기다렸다. 이제 다 익었다."\n\n계약서에는 그 조항이 처음부터 있었다. 아무도 끝까지 읽지 않았을 뿐.',
      choices: [
        { text: '이름을 판다. 대신 남은 해를 넉넉히 받는다', effects: { traits: { ambition: 6, cold: 4 }, toll: -12, lose: '스스로 지켜 온 이름', flags: ['pur_sold'] }, result: '{contractor:은} 이름을 접어 품에 넣었다. 그날부터 사람들은 {name:을} 부를 때 잠깐씩 머뭇거렸다. 무엇이라 불러야 할지 생각나지 않는다는 듯이.' },
        { text: '"내 이름은 팔 물건이 아니다."', hint: HINT, effects: { traits: { devotion: 5, suspicion: 3 }, dominance: 10, flags: ['pur_kept'] }, result: '{contractor:은} 오래 웃었다. "그래서 비싼 거다." 계약서의 그 조항이 잉크째 흐려졌다.' },
        { text: '죽은 뒤에 가져가라고 한다', effects: { traits: { compassion: 3 }, affinity: 8, flags: ['pur_promised'] }, result: '"죽은 이름은 반값이다." 그래도 {contractor:은} 고개를 끄덕였다. 그날 밤 처음으로, 그것은 {name}의 이름을 소리 내어 불렀다.' },
      ],
    },
  ),
  ...purpose(
    'wraith',
    [
      '{contractor:이} 오래된 골목 이름을 중얼거렸다. 지금은 없는 이름이었다. 계약소 서고를 뒤지자 백 년 전 지도에서 그 골목이 나왔다.',
      '{name:은} 가 본 적 없는 집의 문고리 모양을 알고 있었다. 꿈속에서 매일 그 문을 열었으니까. 깨어 보면 손바닥에 녹 냄새가 남아 있었다.',
      '할머니의 유품에서 빛바랜 초상 하나가 나왔다. 처음 보는 얼굴인데 낯설지 않았다. 거울 속 {contractor}의 윤곽과 같았다.',
    ],
    {
      text: '{contractor:이} 털어놓았다. 그것은 {name}의 먼 조상이었다. 계약에 생을 다 빼앗기고 서른도 못 넘긴 사람. "내가 살지 못한 해를 네 곁에서 살았다. 네가 웃으면 나도 웃었다. 미안하다. 그리고 고맙다."\n\n그것이 조심스럽게 물었다. 마지막 몇 해는 자기 몫으로 살아 봐도 되겠느냐고.',
      choices: [
        { text: '마지막 몇 해를 그것에게 준다', hint: HINT, effects: { traits: { compassion: 6, devotion: 4 }, affinity: 12, dominance: -8, flags: ['pur_gave'] }, result: '그해 봄, {name:은} 한 번도 가 보지 않은 언덕에 올랐다. 발이 저절로 길을 알았다. 꼭대기에서 누군가 {name}의 입으로 오래 울었다.' },
        { text: '"이건 내 생이다."', effects: { traits: { ambition: 4, cold: 4 }, dominance: 10, affinity: -6, flags: ['pur_kept'] }, result: '{contractor:은} 고개를 숙였다. "그래, 그래야 한다." 그 뒤로 그것은 꿈에 나오지 않았다. 대신 가끔 등 뒤에서 아주 작게 웃는 소리가 났다.' },
        { text: '그 사람의 무덤을 찾아간다', effects: { traits: { devotion: 5 }, affinity: 6, flags: ['pur_grave'] }, result: '이름 없는 우물 옆, 돌 하나뿐인 무덤이었다. {name:은} 거기에 처음으로 이름을 새겨 주었다. 그림자 하나가 오래 무릎을 꿇고 있었다.' },
      ],
    },
  ),
  ...purpose(
    'spirit',
    [
      '{contractor:이} 처음으로 물었다. "단 게 어떤 거지?" {name}에게서 단맛을 가져간 것은 바로 그것이었다.',
      '비 오는 날, 웅덩이에 비친 {contractor}에게 얼굴이 있었다. 눈과 입, 그리고 {name:과} 같은 자리의 점 하나. 다음 날 비가 그치자 얼굴도 사라졌다.',
      '{contractor}의 손이 처음으로 따뜻했다. 그것이 놀라 손을 거두었다. 그 체온이 어디서 왔는지 {name:은} 알았다. 지난겨울부터 손끝이 차가웠으니까.',
    ],
    {
      text: '{contractor:이} 말했다. 감각을 하나씩 모아 왔다고. 맛, 냄새, 온기. 그것들을 다 모으면 바람도 사람이 될 수 있다는 오래된 소문을 믿었다고. "이제 하나 남았다. 보는 것."\n\n그것은 빼앗지 않았다. 처음으로 부탁했다.',
      choices: [
        { text: '눈을 준다', hint: HINT, effects: { traits: { compassion: 7 }, affinity: 15, lose: '두 눈의 빛', flags: ['pur_gave'] }, result: '어둠이 내렸다. 그리고 누군가 {name}의 손을 잡았다. 따뜻한, 사람의 손이었다. "보여. 네가 보던 게 이런 거였구나." 그 목소리가 울고 있었다.' },
        { text: '거절한다. 모은 감각도 돌려 달라고 한다', effects: { traits: { suspicion: 5, ambition: 3 }, dominance: 12, affinity: -8, regain: '꿀사과의 단맛', flags: ['pur_kept'] }, result: '{contractor:은} 아무 말 없이 감각들을 돌려주었다. 다시 바람이 되었다. 그날 먹은 사과는 놀랄 만큼 달았다. 그리고 놀랄 만큼 쓸쓸했다.' },
        { text: '"사람이 되면 뭘 하고 싶은데?"', effects: { traits: { devotion: 4 }, affinity: 8, flags: ['pur_asked'] }, result: '그것은 한참 생각했다. "너랑 같은 것을 먹어 보고 싶다." 그날 둘은 장터에서 꿀사과 하나를 나눠 먹었다. 맛을 아는 것은 그것뿐이었다.' },
      ],
    },
  ),
  ...purpose(
    'godRemnant',
    [
      '기도하는 {name}의 등 뒤에서 {contractor:이} 중얼거렸다. "조금만 덜 믿어도 된다." 신이 할 말이 아니었다.',
      '무너진 신전의 마지막 사제가 죽었다. 그날 밤 {contractor}의 빛이 반쯤 꺼졌다. 그것은 아파하지 않았다. 오히려 편안해 보였다.',
      '{name}의 꿈에서 {contractor:은} 신전 바닥에 누워 있었다. 천장에서 이름들이 하나씩 떨어져 내렸다. 그것을 믿던 사람들의 이름이었다. 마지막 한 줄만 남아 있었다. {name}.',
    ],
    {
      text: '{contractor:이} 처음으로 무릎을 꿇었다. 신이 무릎을 꿇는 것은 천 년 만이었다. "나는 너를 지키러 온 것이 아니다. 끝나러 왔다. 믿는 자가 하나도 남지 않으면 신은 비로소 죽을 수 있다. 너는 마지막 신자다."\n\n그것이 부탁했다. 기도를 멈춰 달라고.',
      choices: [
        { text: '마지막 기도를 하지 않는다', hint: HINT, effects: { traits: { compassion: 6, cold: 2 }, affinity: 10, flags: ['pur_gave'] }, result: '그날 밤 {name:은} 기도 대신 그것의 이름을 불러 주었다. 신으로서가 아니라. 새벽에 빛이 아주 조용히 꺼졌다. 그림자는 하나만 남았지만, 계약은 장부에 남았다.' },
        { text: '"나는 계속 믿겠다."', effects: { traits: { devotion: 7 }, dominance: 8, flags: ['pur_kept'] }, result: '{contractor:은} 오래 침묵했다. "잔인한 신자로구나." 그래도 그 빛은 그날부터 조금 더 따뜻해졌다.' },
        { text: '새 신전을 짓겠다고 한다', effects: { traits: { ambition: 6 }, dominance: -6, toll: 6, flags: ['pur_temple'] }, result: '{contractor:은} 웃지 않았다. 신전은 지어졌고, 사람들이 몰려왔다. 신은 다시 살아났다. 원하지 않았던 대로.' },
      ],
    },
  ),
  ...purpose(
    'hungry',
    [
      '{contractor:이} 처음으로 물었다. "내 이름이 뭐였지?" {name:은} 대답하지 못했다. 아귀에게도 이름이 있었다는 걸 그날 처음 알았다.',
      '계약소 서고 맨 아래 칸에서, {contractor:은} 오래된 장부 하나를 오래 핥았다. 먹지는 않았다. 냄새만 맡았다. 표지에 이름 하나가 긁혀 지워져 있었다.',
      '우물가 비석에 지워진 글자가 하나 있었다. {contractor:이} 그 앞에서 처음으로 배고프다는 말을 하지 않았다.',
    ],
    {
      text: '{contractor:이} 말했다. 사람이었을 때 자기 이름을 먹어 버렸다고. 굶주린 해였다. 그 뒤로 무엇을 먹어도 배가 차지 않았다. "이름이 비어 있으니까. 그 자리를 채울 것을 찾아 천 년을 먹었다."\n\n우물가 비석의 지워진 자리가 그 이름이었다. 장부의 지워진 표지도.',
      choices: [
        { text: '지워진 이름을 찾아 불러 준다', hint: HINT, effects: { traits: { compassion: 6, devotion: 3 }, affinity: 12, toll: 6, flags: ['pur_gave'] }, result: '서고를 석 달 뒤져 찾아낸 이름은 아주 평범했다. {name:이} 그 이름을 부르자 {contractor:은} 처음으로 먹기를 멈췄다. 배가 부르다고 했다. 천 년 만에.' },
        { text: '내 이름을 한 입 먹게 해 준다', effects: { traits: { devotion: 5 }, affinity: 8, lose: '이름의 첫 글자', flags: ['pur_shared'] }, result: '{contractor:은} 아주 조금만 먹었다. 그리고 울었다. 아귀가 우는 소리는 웃음소리와 같았다.' },
        { text: '모르는 척한다', effects: { traits: { cold: 5, suspicion: 3 }, dominance: 8, flags: ['pur_kept'] }, result: '{contractor:은} 다시 배고프다고 말했다. 그날 밤 이웃집 개가 짖지 않았다. 다음 날도.' },
      ],
    },
  ),
  ...purpose(
    'mirror',
    [
      '거울 속 {name:이} 왼손으로 컵을 들었다. {name:은} 오른손잡이였다. 다시 보니 똑같았다.',
      '{contractor:이} 가끔 {name:이} 가지 않은 길의 이야기를 했다. "그때 그 문을 열었으면 말이야." 마치 열어 본 것처럼.',
      '오래전 버린 편지가 거울 속 책상 위에 놓여 있었다. 거울 밖 책상은 비어 있었다.',
    ],
    {
      text: '{contractor:이} 거울을 활짝 열어 보였다. 그 안에 {name}의 다른 생이 있었다. 고르지 않은 선택들로만 이어진 삶. 거기서도 늙어 가고 있었다.\n\n"너를 흉내 낸 게 아니다. 네가 버린 쪽을 대신 살았다. 누군가는 그 길도 걸어야 하니까." 거울 속 {name:이} 손을 흔들었다.',
      choices: [
        { text: '오래 바라본다', hint: HINT, effects: { traits: { compassion: 5, devotion: 3 }, affinity: 10, flags: ['pur_gave'] }, result: '거울 속 삶은 더 행복하지도, 더 불행하지도 않았다. 그냥 달랐다. {name:은} 처음으로 자기가 고른 것들을 용서했다.' },
        { text: '거울을 깬다', effects: { traits: { impulse: 6, cold: 3 }, dominance: 12, affinity: -10, flags: ['pur_kept'] }, result: '파편마다 다른 {name:이} 비쳤다. 하나씩 사라졌다. 마지막 조각 속의 얼굴은 웃고 있었다.' },
        { text: '거울 속 자신에게 말을 건다', effects: { traits: { suspicion: -4, devotion: 4 }, affinity: 6, flags: ['pur_asked'] }, result: '"거기는 어때?" 거울 속 {name:이} 입을 열었다. 반 박자 늦게. "거기랑 비슷해."' },
      ],
    },
  ),
  ...purpose(
    'ledger',
    [
      '{contractor}의 장부에 {name:이} 모르는 줄이 하나 있었다. 날짜가 {name:이} 태어나기 백 년 전이었다.',
      '계약소 서고에서 증조부의 이름을 찾았다. 이름 옆에 "미납"이라는 붉은 글씨가 있었다. 그 아래 할아버지, 아버지, 그리고 빈칸 하나.',
      '{contractor:은} 매년 같은 날 저울에 아무것도 올리지 않고 눈금을 읽었다. 눈금은 해마다 조금씩 가벼워졌다.',
    ],
    {
      text: '{contractor:이} 장부를 펼쳤다. 맨 앞 장에 {name}의 집안이 백 년 전 진 빚이 있었다. {name}의 생은 그 빚을 나눠 갚는 할부였다. 감정식 날의 계약도, 그동안의 대가도.\n\n"마지막 한 줄이 남았다. 네가 치르면 장부가 닫힌다. 네 뒤로는 아무도 갚지 않아도 된다."',
      choices: [
        { text: '마지막 한 줄을 치른다', hint: HINT, effects: { traits: { devotion: 6, compassion: 4 }, toll: 14, affinity: 8, flags: ['pur_gave', 'debt_closed'] }, result: '저울이 수평이 되었다. {contractor:은} 장부를 덮고 그 위에 손을 얹었다. "백 년 만이다." 그 목소리에 처음으로 온기 비슷한 것이 섞였다.' },
        { text: '다음 대에 넘긴다', effects: { traits: { cold: 5, ambition: 4 }, dominance: 6, flags: ['pur_kept'] }, result: '빈칸에 이름 하나가 더 적혔다. 아직 태어나지 않은 이름이었다. {contractor:은} 아무 표정 없이 잉크를 말렸다.' },
        { text: '장부를 태우려 한다', effects: { traits: { impulse: 6, suspicion: 4 }, dominance: 14, affinity: -12, toll: 6, flags: ['pur_burned'] }, result: '장부는 타지 않았다. 대신 {contractor}의 저울이 처음으로 기울었다. 그것은 오래 {name:을} 바라보았다. 화가 난 얼굴이 아니었다. 놀란 얼굴이었다.' },
      ],
    },
  ),
  ...purpose(
    'beast',
    [
      '{contractor:이} 깊이 잠든 밤이면 하이델의 지반이 아주 조금 흔들렸다. 아무도 눈치채지 못할 만큼.',
      '{contractor:이} 잠결에 {name:을} 불렀다. 말을 잃은 지 오래된 짐승이 낸 처음이자 유일한 말이었다. 그리고 다시 깊이 잠들었다.',
      '{name:이} 흥얼거리면 {contractor}의 숨소리가 느려졌다. 노래를 멈추면 땅 밑에서 무언가 뒤척였다. 어머니가 불러 주던 자장가였다.',
    ],
    {
      text: '{contractor:이} 눈을 떴다. 이번에는 오래 깨어 있었다. 그것이 낮게 울었고, {name:은} 그 울음을 알아들었다. 비유가 아니었다. 하이델은 정말로 그것의 등 위에 지어졌다. 사람들이 땅이라고 믿는 것은 그것의 등껍질이었고, 그것이 잠든 동안만 도시가 서 있을 수 있었다. {name:과} 계약한 이유는 단 하나, 자장가를 부를 사람이 필요해서였다.\n\n그런데 이제 그것이 일어나고 싶어 했다. 한 번만, 하늘을 보고 싶다고.',
      choices: [
        { text: '노래로 다시 재운다', hint: HINT, effects: { traits: { devotion: 6, compassion: 3 }, affinity: 6, dominance: 6, flags: ['pur_kept'] }, result: '{name:은} 밤새 노래했다. 목이 쉬고 새벽이 올 때까지. 그것은 아쉬운 듯 눈을 감았다. 도시는 아무것도 모른 채 아침을 맞았다.' },
        { text: '하늘을 보여 준다. 하룻밤만', effects: { traits: { impulse: 6, compassion: 4 }, affinity: 14, toll: 12, flags: ['pur_gave'] }, result: '그것은 등 위의 도시가 쏟아지지 않도록, 몸은 그대로 둔 채 아주 천천히 고개만 들었다. 그래도 땅이 기울어 하이델 남쪽 담장 세 개가 무너졌다. 그것은 별을 오래 올려다보았다. 새벽이 오기 전 스스로 돌아와 누웠다. 다시는 깨지 않겠다는 듯이.' },
        { text: '함께 잠들겠다고 한다', effects: { traits: { devotion: 8 }, affinity: 10, dominance: -8, flags: ['pur_shared'] }, result: '그날부터 {name:은} 하루의 절반을 잤다. 꿈속에서 둘은 하늘을 걸었다. 깨어 있는 사람들은 그 생을 반쯤 잃었다고 했다. {name:은} 반을 얻었다고 했다.' },
      ],
    },
  ),
  ...purpose(
    'singer',
    [
      '{contractor:은} 노래를 부르다 꼭 같은 소절에서 멈췄다. 그다음 가사를 잊었다고 했다. 세이렌이 노래를 잊는 일은 없다.',
      '우물 바닥에 귀를 대면 파도 소리가 났다. {contractor:이} 그 소리를 들으며 처음으로 노래하지 않고 울었다.',
      '오래된 지도에서 하이델 자리는 파랗게 칠해져 있었다. 바다였다. {contractor:은} 그 지도를 오래 품에 안고 있었다.',
    ],
    {
      text: '{contractor:이} 마지막 소절을 기억해 냈다. 하이델이 서기 전, 여기는 바다였다. 첫 계약자가 바다를 말려 그 위에 도시를 세웠다. 세이렌들의 집이 사라졌다. "네 목소리라면 바다를 부를 수 있다. 우물 하나만큼만이라도."\n\n그 노래를 부르면 이름 없는 우물이 물로 찰 것이다. 거기 사는 사람들이 있었다.',
      choices: [
        { text: '부르지 않는다', hint: HINT, effects: { traits: { compassion: 6 }, affinity: -4, dominance: 8, flags: ['pur_kept'] }, result: '{contractor:은} 오래 침묵하다가, 처음으로 {name}의 노래를 청했다. 바다가 아닌, 그냥 {name}의 노래를.' },
        { text: '우물 사람들을 먼저 옮기고 부른다', effects: { traits: { devotion: 5, ambition: 4 }, affinity: 12, toll: 14, rank: 1, flags: ['pur_gave'] }, result: '삼 년이 걸렸다. 마지막 집이 빈 날, {name:은} 우물가에서 노래했다. 바닥에서 물이 차올랐다. 짠물이었다. {contractor:은} 그 안으로 걸어 들어가 다시 나오지 않았다. 대신 우물에서는 이따금 노랫소리가 났다.' },
        { text: '목소리를 그것에게 돌려준다', effects: { traits: { compassion: 4, devotion: 4 }, affinity: 10, lose: '목소리', flags: ['pur_shared'] }, result: '{name:은} 그날 이후 말하지 못했다. 그러나 밤마다 {contractor:이} {name}의 목소리로 노래했다. 바다를 부르는 노래가 아니라, 바다를 그리워하는 노래를.' },
      ],
    },
  ),

  // ══ 2) 돌아오는 선택 ══
  {
    id: 'cb_scared_friend',
    stage: ['youngAdult', 'midlife'],
    forced: true,
    when: { flags: ['scared_friend', 'met_friend'], ageMin: 24 },
    text: '{friend}의 아이가 {name:을} 보자마자 엄마 치마 뒤로 숨었다. "저 사람 그림자가 무섭다고 엄마가 그랬어." {friend:은} 아이를 달래며 웃었다. 그 웃음이 어릴 적 골목에서 울며 달아나던 얼굴과 겹쳤다.',
    choices: [
      { text: '쪼그려 앉아 그림자로 토끼를 만들어 준다', hint: HINT, effects: { traits: { compassion: 5 } }, result: '아이는 한참 망설이다 토끼를 쓰다듬었다. {friend:이} 작게 말했다. "그때도 이렇게 해 주지 그랬어."' },
      { text: '"그때는 미안했어."', effects: { traits: { devotion: 4, suspicion: -3 } }, result: '{friend:은} 놀란 얼굴을 했다. 그리고 고개를 저었다. "다음 날 또 찾아갔잖아. 나도 너 무섭지 않았어. 그냥 그 애가 무서웠지."' },
    ],
  },
  {
    id: 'cb_chimney',
    stage: ['youngAdult', 'midlife'],
    forced: true,
    when: { flags: ['chimney_saved'], ageMin: 30 },
    text: '계약소 감정관 하나가 {name:을} 찾아왔다. 그림자가 하나뿐인 감정관이었다. "굴뚝 속에서 저를 꺼내 주신 분이죠." 그날 계약체에게 버림받은 아이는, 계약체 없이 감정관이 되어 있었다.',
    choices: [
      { text: '어떻게 지냈는지 묻는다', hint: HINT, effects: { traits: { compassion: 5 } }, result: '"계약체가 없으니 아무도 저를 두려워하지 않아요. 아무도 기대하지도 않고요. 생각보다 괜찮아요." 그는 떠나기 전 {name}의 장부 한쪽에 작은 별표를 그려 두었다.' },
      { text: '장부를 좀 봐 달라고 한다', effects: { traits: { ambition: 4 }, toll: -6 }, result: '감정관은 망설이지 않았다. 대가 한 줄이 조용히 다른 칸으로 옮겨졌다. "이번 한 번만이에요. 굴뚝값입니다."' },
    ],
  },
  {
    id: 'cb_stolen_name',
    stage: ['youngAdult', 'midlife'],
    forced: true,
    when: { flags: ['stolen_name'], ageMin: 26 },
    text: '늙은 여자가 문을 두드렸다. "우리 아들 이름으로 산다는 사람이 당신이오?" 죽은 사다리꾼의 어머니였다. 손에는 아들이 쓰던 낡은 장갑이 들려 있었다.',
    choices: [
      { text: '사실대로 말하고 이름을 돌려준다', hint: HINT, effects: { traits: { compassion: 5, devotion: 3 }, rank: -1 }, result: '여자는 오래 울었다. 그리고 장갑을 {name}의 손에 쥐여 주었다. "그 애 이름으로 잘 살았으니 됐소. 이제 당신 이름으로 사시오."' },
      { text: '그 이름으로 어머니를 모신다', effects: { traits: { devotion: 6 }, toll: 4 }, result: '여자는 한동안 {name:을} 아들 이름으로 불렀다. 그러다 어느 날부터 {name}의 진짜 이름으로 부르기 시작했다. 누가 가르쳐 준 것도 아닌데.' },
      { text: '모르는 사람이라고 한다', effects: { traits: { cold: 5, suspicion: 3 } }, result: '문이 닫혔다. 다음 날 문간에 낡은 장갑 한 켤레가 놓여 있었다. 그 이름은 그날부터 더 무거워졌다.' },
    ],
  },
  {
    id: 'cb_well_voice',
    stage: ['midlife', 'elder'],
    forced: true,
    when: { flags: ['well_voice'], ageMin: 40 },
    text: '그 겨울 위층 문이 열려 살아남은 우물 아이 여섯. 그중 하나가 사다리 조합의 우두머리가 되어 {name:을} 찾아왔다. "그날 문을 두드리던 소리를 기억합니다. 그 집 사람들이 당신을 미워한 것도."',
    choices: [
      { text: '"미움받을 만했다."', hint: HINT, effects: { traits: { compassion: 4, ambition: -3 } }, result: '그는 고개를 저었다. "아니요. 그 집 막내가 지금 우리 조합에 있어요. 그 사람도 그날 일을 고마워합니다. 문을 연 건 자기 어머니였으니까."' },
      { text: '조합의 힘을 빌린다', effects: { traits: { ambition: 5 }, rank: 1 }, result: '사다리 조합이 한 번 움직이자 계단 하나가 열렸다. "빚진 건 저희예요. 이자는 받지 마세요."' },
    ],
  },
  {
    id: 'cb_erased_line',
    stage: ['midlife', 'elder'],
    forced: true,
    when: { flags: ['erased_line'], ageMin: 42 },
    text: '오래전 몰래 긁어 지운 장부의 한 줄. 그 주인이 누구였는지 {name:은} 우연히 알게 되었다. 재의 골목에서 빵을 굽는 여자였다. 그날 밤 이유도 모른 채 조금 가벼워졌던 사람.',
    choices: [
      { text: '빵을 사러 간다. 아무 말도 하지 않는다', hint: HINT, effects: { traits: { compassion: 5, devotion: 2 } }, result: '빵은 따뜻했다. 여자는 {name:을} 처음 보는 손님으로 대했다. 그게 좋았다. 거스름돈을 건네며 여자가 말했다. "이상하죠. 손님 얼굴을 보니 괜히 고마운 기분이 드네요."' },
      { text: '그때 일을 말해 준다', effects: { traits: { impulse: 3, devotion: 3 } }, result: '여자는 한참 말이 없었다. 그러다 빵 한 덩이를 통째로 싸 주었다. "그날 밤이 기억나요. 처음으로 아이를 안고 잤던 밤이었어요."' },
    ],
  },
  {
    id: 'cb_gilded_shamed',
    stage: ['youngAdult', 'midlife'],
    forced: true,
    when: { flags: ['gilded_shamed'], ageMin: 27 },
    text: '회랑의 경주에서 {name:을} 이긴 아이가 어른이 되어 나타났다. 그 역시 회랑에서 밀려나 있었다. "그날 이긴 대가로 나는 그 뒤 모든 경주에 나가야 했어. 질 때까지."',
    choices: [
      { text: '같이 웃는다', hint: HINT, effects: { traits: { compassion: 4, ambition: -4 } }, result: '둘은 회랑 바깥 계단에 앉아 오래 웃었다. 진 사람과 이긴 사람이 같은 계단에 앉아 있었다. 회랑은 그런 걸 계산하지 못했다.' },
      { text: '함께 회랑에 돌아가자고 한다', effects: { traits: { ambition: 6, impulse: 3 }, rank: 1, toll: 6 }, result: '그는 웃으며 손을 내밀었다. "이번에는 같은 편으로." 회랑의 문지기는 둘을 알아보지 못했다.' },
    ],
  },
  {
    id: 'cb_scapegoat',
    stage: 'elder',
    forced: true,
    when: { flags: ['scapegoat'], ageMin: 58 },
    text: '감찰관에게 {name}의 이름을 넘겼던 방계가 찾아왔다. 늙고 병들어 있었다. 그도 결국 회랑에서 밀려났다. "그때 넘길 이름이 당신 것밖에 없었소. 이제 와서 미안하다고 하면, 듣겠소?"',
    choices: [
      { text: '듣는다', hint: HINT, effects: { traits: { compassion: 6, suspicion: -4 } }, result: '그는 미안하다는 말을 세 번 했다. 세 번째에는 목이 메었다. {name:은} 아무 대답도 하지 않았지만, 문을 닫지도 않았다.' },
      { text: '"네 계단은 몇 개였지?"', effects: { traits: { cold: 5, ambition: 3 } }, result: '그는 대답하지 못했다. {name:은} 네 손가락을 펴 보였다. 그날 하룻밤에 떨어진 계단 수였다. 그가 돌아간 뒤 오래 그 손을 내려다보았다.' },
    ],
  },

  // ══ 3) 끝맺음: 세 사람 ══
  {
    id: 'end_friend',
    stage: 'elder',
    forced: true,
    when: { flags: ['met_friend'], notFlags: ['informer', 'friend_gone'], ageMin: 62 },
    text: '{friend:과} 둘이 어릴 적 골목 끝 계단에 다시 앉았다. 둘 다 무릎이 아팠다. {friend:이} 물었다. "우리 처음 만났을 때 기억나? 네 그림자가 둘인 거 보고도 내가 도망 안 갔잖아."',
    choices: [
      { text: '"그래서 평생 고마웠어."', hint: HINT, effects: { traits: { devotion: 5, compassion: 3 } }, result: '{friend:은} 대답 대신 어깨를 기대 왔다. 해가 질 때까지. 어릴 때처럼. {contractor:은} 그날도 그 둘을 오래 지켜보았다.' },
      { text: '{friend:이} 계단을 툭툭 치는 곳을 내려다본다', when: { flags: ['friend_promise', 'summer_traded'] }, effects: { traits: { devotion: 4, compassion: 4 } }, result: '아래에서 일곱 번째 칸이었다. "여기가 우리 약속한 자리잖아." {name:은} 기억나지 않았다. 그 여름은 오래전 {friend}의 어머니 얼굴과 바꿔 버렸으니까. {friend:은} {name}의 얼굴을 보고 알아챘다. 그리고 아무것도 묻지 않고, 그 여름 이야기를 처음부터 들려주었다.' },
      { text: '"약속 지켰네. 이 계단에서 다시 만나자던 거."', when: { flags: ['friend_promise'], notFlags: ['summer_traded'] }, effects: { traits: { devotion: 5 } }, result: '{friend:은} 한참 웃다가 눈가를 훔쳤다. "너 그거 기억하고 있었구나. 나만 기억하는 줄 알았어." 둘은 열두 살 그 여름처럼 새끼손가락을 걸었다. 이번에는 다음 약속을 정하지 않았다.' },
      { text: '{friend}의 어머니 이야기를 들려준다', when: { flags: ['friend_trust'] }, effects: { traits: { compassion: 5 } }, result: '오래전 그 밤 {friend:이} 들려준 이야기를, {name:은} 한 줄도 빼놓지 않고 다시 들려주었다. {friend:은} 눈을 감고 들었다. "맞아. 우리 엄마, 그런 사람이었어."' },
      { text: '어릴 적 잃어버린 비밀 암호를 말해 본다', when: { treasure: ['friend'] }, effects: { traits: { devotion: 4 }, regain: '친구와의 비밀 암호' }, result: '반쯤 틀렸다. {friend:이} 나머지 반을 채웠다. 두 노인은 골목이 떠나가라 웃었다.' },
    ],
  },
  {
    id: 'end_rival',
    stage: ['midlife', 'elder'],
    forced: true,
    when: { flags: ['met_rival'], ageMin: 50 },
    text: '{rival:이} 앓아누웠다는 소식이 들렸다. 평생 {name}보다 한 걸음 앞서거나 한 걸음 뒤에 있던 사람. 병실 문 앞에서 {name:은} 오래 서 있었다.',
    choices: [
      { text: '들어가 옛날 얘기를 한다', hint: HINT, effects: { traits: { compassion: 5, ambition: -3 } }, result: '{rival:은} 눈을 뜨자마자 말했다. "늦었네. 또 내가 이겼다." 둘은 누가 더 많이 이겼는지 따지다 잠들었다. 결론은 나지 않았다. 처음부터 날 수 없는 셈이었다.' },
      { text: '들어가지 않고 꽃만 두고 온다', effects: { traits: { cold: 3, devotion: 3 } }, result: '이튿날 답장이 왔다. 삐뚤빼뚤한 글씨였다. "꽃 고르는 눈은 여전히 나보다 못하군." {name:은} 그 쪽지를 평생 지니고 다녔다.' },
      { text: '"이번엔 내가 오래 산다."', effects: { traits: { ambition: 4, impulse: 3 } }, result: '{rival:이} 웃다가 기침을 했다. "그래야지. 너까지 가면 누구랑 겨뤄." 그 말이 그가 남긴 마지막 승부였다.' },
    ],
  },
  {
    id: 'end_love_missed',
    stage: 'elder',
    forced: true,
    when: { flags: ['met_love'], notFlags: ['lover', 'partner', 'eloped'], ageMin: 64 },
    text: '장터에서 {love:을} 보았다. 손주의 손을 잡고 있었다. {love:도} {name:을} 알아보았다. 둘은 사람들 사이에서 잠깐 멈춰 섰다. 젊은 날 끝내 하지 못한 말이 아직 거기 있었다.',
    choices: [
      { text: '고개만 숙여 인사한다', hint: HINT, effects: { traits: { devotion: 4, cold: 2 } }, result: '{love:도} 고개를 숙였다. 그것으로 충분했다. 아니, 충분하지 않았지만 그것이 둘이 가진 전부였다.' },
      { text: '다가가 그때 하지 못한 말을 한다', effects: { traits: { impulse: 5, compassion: 3 } }, result: '{love:은} 끝까지 들었다. 그리고 웃었다. "알고 있었어. 나도 그랬어." 손주가 재촉하자 둘은 각자의 길로 돌아갔다. 등이 조금 가벼웠다.' },
    ],
  },
];
