import type { EventDef } from '../../engine/types';
import { BASIC_KINDS } from '../contractors';

const HINT = '이 선택은 마음에 흔적을 남긴다';

// 감정식 전날 밤: 통지서가 오고, 계약체가 한마디 한다. 등불 아래 그림자로 등급을 어렴풋이 비춘다 (숫자는 말하지 않는다)
const EVE_HEAD = '계약소에서 감정식 통지서가 왔다. 내일 아침, 계약소 대강당. 손목을 깨끗이 씻고 올 것.\n\n';
// 전날 밤의 그림자. 아래쪽 세 등급은 문장이 겹쳐서 밤만 보고는 등급을 단정할 수 없다(하등급은 생마다 둘 중 하나).
// 상·특·규격 외는 저마다 다르다: 높은 등급의 밤은 알아챌 수 있어야 감정식이 기다려진다
const SHORT = '그날 밤, 등불 아래 {name}의 그림자는 유난히 짧고 옅었다. 손목을 아무리 들여다보아도 아무것도 보이지 않았다. 통지서의 글씨만 또렷했다.';
const SAME = '그날 밤, 등불 아래 {name}의 그림자는 여느 때와 같은 크기였다. 그 사실이 이상하게 마음을 놓이게 했다.';
const EVE_HINT: [string, { gradeMin?: number; gradeMax?: number }, string[], string][] = [
  ['lowest', { gradeMax: 1 }, [SHORT], ''],
  ['low', { gradeMin: 2, gradeMax: 2 }, [SHORT, SAME], ''],
  ['mid', { gradeMin: 3, gradeMax: 3 }, [SAME], ''],
  ['upper', { gradeMin: 4, gradeMax: 4 }, ['그날 밤, 등불 아래 {name}의 그림자는 평소보다 한 뼘쯤 길게 늘어져 있었다. 손목 안쪽이 아주 조금 따끔거렸다.'], ''],
  ['special', { gradeMin: 5, gradeMax: 5 }, ['그날 밤, 등불이 한 번 크게 흔들렸다. {name}의 그림자는 방바닥을 다 덮고 벽 중간까지 기어올라 있었다. 손목 안쪽이 미지근하게 뜨거웠다.'], ''],
  ['high', { gradeMin: 6 }, ['그날 밤, 등불이 세 번 꺼졌다 켜졌다. 그때마다 {name}의 그림자는 벽을 넘어 천장까지 닿아 있었다. 손목 안쪽이 데일 듯 뜨거웠다.'], ' {contractor:은} 그 뒤로 아무 말도 하지 않았다. 처음 있는 일이었다.'],
];
const appraisalEve: EventDef[] = EVE_HINT.map(([id, grade, variants, quiet]) => ({
  id: `y_appraisal_eve_${id}`,
  stage: 'youth',
  forced: true, // y_appraisal보다 앞에 두어 먼저 일어난다
  when: { kind: BASIC_KINDS, notFlags: ['appraised'], ...grade },
  text: EVE_HEAD + '{contractor:은} 어깨 너머로 통지서를 들여다보았다. {say:appraisal_eve}\n\n{variant}' + quiet,
  abandonedText: EVE_HEAD + '발밑의 그림자는 아무 말도 하지 않았다. 오래전부터 그랬다.\n\n{variant}',
  variants,
  choices: [
    { text: '손목을 소매 속에 숨기고 잠든다', effects: { traits: { suspicion: 3 } }, result: '꿈에서도 은침이 반짝였다.' },
    { text: '무엇이 나와도 받아들이겠다고 다짐한다', effects: { traits: { ambition: 3 } }, result: '잠은 늦게 왔다. 그래도 왔다.' },
  ],
}));

export const youth: EventDef[] = [
  ...appraisalEve,
  {
    id: 'y_appraisal',
    stage: 'youth',
    forced: true,
    when: { kind: BASIC_KINDS }, // 종언은 x_appraisal
    text:
      '계약 감정식 날, 계약소의 감정관은 {name}의 손목에 차가운 은침을 꽂았다. 피 한 방울이 유리판 위에서 천천히 모양을 바꾸었다.\n\n' +
      '감정관이 등급을 읽어 내렸다. "{grade}." 장내의 시선이 한꺼번에 {name}에게 쏠렸다.\n\n' +
      '{rank}의 아이에게 감정식은 갈림길이다. 이날 정한 길이 남은 생의 계단이 된다.',
    choices: [
      {
        text: '계약소의 견습 감정관이 되겠다',
        // 골목 장인 이상이거나 재능이 상등급 이상이어야 계약소가 받아 준다. 최하등급은 문전박대
        when: { rankMax: 9, gradeMin: 2, any: [{ rankMin: 4 }, { gradeMin: 4 }, { flags: ['hask_reader'] }] },
        effects: { traits: { ambition: 5, suspicion: 4 }, rankAtLeast: 6, flags: ['path_registry', 'appraised'] },
        result: '감정관은 피 묻은 유리판을 닦으며 말했다. "여기선 남의 계약을 읽는 법을 배우게 될 거다. 네 것도 포함해서."',
      },
      {
        text: '골목으로 돌아가 스스로 살 길을 찾겠다',
        when: { rankMax: 5 },
        effects: { traits: { impulse: 5, devotion: -3 }, flags: ['path_alley', 'appraised'] },
        result: '등 뒤에서 누군가 혀를 찼다. {contractor:은} 즐거워 보였다.',
      },
      {
        text: '회랑의 사관학교에 들어간다',
        when: { rankMin: 10 },
        effects: { traits: { ambition: 5, impulse: 3 }, flags: ['path_academy', 'appraised'] },
        result: '사관학교의 문은 등급표 순서대로 열렸다. {name}의 이름이 몇 번째에 불렸는지, 모두가 기억했다.',
      },
      {
        text: '가문의 정치에 발을 들인다',
        when: { rankMin: 10 },
        effects: { traits: { cold: 4, suspicion: 4, compassion: -3 }, flags: ['path_court', 'appraised'] },
        result: '첫 연회에서 배운 것은 웃는 법이었다. 웃으면서 상대의 계약체 크기를 재는 법.',
      },
      {
        text: '가족 곁에 남겠다',
        hint: HINT,
        effects: { traits: { devotion: 6, ambition: -4 }, flags: ['path_family', 'appraised'] },
        result: '어머니는 아무것도 묻지 않고 {name}의 손을 잡았다. 그 손이 생각보다 작았다.',
      },
    ],
  },
  {
    id: 'y_friend_report',
    stage: 'youth',
    when: { flags: ['met_friend'] }, // 함께 자란 친구: 먼저 만난 적이 있어야 한다
    text:
      '함께 자란 {friend:이} 해방회의 전단을 품에 숨기고 다닌다는 소문이 계약소에 새어 들어갔다. 해방회는 계약을 끊어야 사람이 자유로워진다고 믿는 금지된 결사였다. 백 년 전 계약을 끊어 내고도 살아남았다는 리세트가 세웠다고 했다. 계약소에서 그 이름은 반역과 같은 말이었다.\n\n' +
      '감찰관이 {name}에게 물었다. "너는 아는 게 있나?"',
    choices: [
      {
        text: '모른 척한다',
        effects: { traits: { cold: 5, devotion: -4 }, affinity: 8, flags: ['friend_taken'] },
        result: '{friend:은} 사흘 뒤 끌려갔다. 그날 밤 {contractor:이} 속삭였다. {say:good_choice} 그 말이 처음으로 기쁘게 들렸다.',
      },
      {
        text: '친구를 감싼다',
        hint: HINT,
        effects: { traits: { compassion: 5, devotion: 5, suspicion: -3 }, flags: ['inspector_watch'] },
        result: '감찰관은 장부에 무언가를 적었다. {name}의 이름 옆에 작은 표시 하나가 생겼다.',
      },
      {
        text: '친구를 밀고한다',
        effects: { traits: { ambition: 6, devotion: -5 }, flags: ['informer'] },
        result: '계약소는 정직한 아이에게 은화 세 닢을 주었다. 은화는 생각보다 가벼웠다.',
      },
    ],
  },
  {
    id: 'y_lamplighter',
    stage: 'youth',
    text:
      '등불지기의 아이 {love:과} 자주 눈이 마주쳤다. {love:이} 등불을 켤 때마다 {name:은} 걸음을 늦췄다.\n\n' +
      '나중에는 그 사람의 얼굴조차 흐릿해진다. 걸음을 늦췄다는 것만 오래 남는다.',
    choices: [
      {
        text: '말을 건다',
        hint: HINT,
        effects: { traits: { devotion: 6, impulse: 4, suspicion: -3 }, flags: ['lover'] },
        result: '그 사람은 웃으며 등불 하나를 더 켜주었다. {contractor:은} 그 불빛을 오래 바라보았다. 값을 매기듯이.',
      },
      {
        text: '그냥 지나친다',
        effects: { traits: { impulse: -4, compassion: -2 } },
        result: '등불은 매일 밤 켜졌고, {name:은} 매일 밤 지나쳤다.',
      },
    ],
  },
  {
    id: 'y_brawl',
    stage: 'youth',
    when: { rankMax: 9 },
    text: '재의 골목에서 시비가 붙었다. 상대의 계약체가 그림자에서 일어나 이빨을 드러냈다.',
    choices: [
      {
        text: '맞선다',
        effects: { traits: { impulse: 7, ambition: 3 } },
        result: '피를 흘린 쪽은 둘 다였다. 다만 {contractor:은} 상대의 그림자를 조금 뜯어먹었다.',
      },
      {
        text: '물러선다',
        effects: { traits: { impulse: -5 } },
        result: '등 뒤에서 웃음소리가 들렸다. {name:은} 그 목소리들을 하나하나 기억해두었다.',
      },
    ],
  },
  {
    id: 'y_ash_market',
    stage: 'youth',
    text:
      '재의 골목 뒷시장에서 누군가 유리병을 흔들었다. 병 안에는 남의 계약체 조각이 갇혀 반짝였다.\n\n' +
      '"한 모금이면 등급이 오른다." 조각은, 가만히 들으면 울고 있었다.',
    choices: [
      {
        text: '산다',
        effects: { traits: { ambition: 6 }, toll: 3, affinity: 3 },
        result: '쓴맛이 혀끝에서 오래 맴돌았다. {contractor:은} 낯선 조각을 씹어 삼켰다.',
      },
      {
        text: '훔쳐 달아난다',
        effects: { traits: { impulse: 6, devotion: -3 } },
        result: '골목 세 개를 지나서야 숨이 돌아왔다. 병은 손안에서 따뜻했다.',
      },
      {
        text: '병을 깨뜨려 조각을 풀어준다',
        hint: '이 선택은 마음에 흔적을 남긴다',
        effects: { traits: { compassion: 6, ambition: -3 } },
        result: '조각은 연기처럼 흩어졌다. 상인의 욕설이 골목 끝까지 따라왔다.',
      },
    ],
  },
  {
    id: 'y_other_name',
    stage: 'youth',
    text:
      '처음으로 {contractor:이} 이름을 불렀다. {name}의 이름이 아니었다.\n\n' +
      '오래전, 다른 누군가의 이름이었다.',
    effects: { traits: { suspicion: 3, devotion: 3 } },
  },
];
