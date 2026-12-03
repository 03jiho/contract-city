// 계약체.
//   prefers  = 친화도 가중치 (+ 좋아함 / - 싫어함)
//   innate   = 이 계약체와 태어난 아이의 타고난 기질 보정
//   twistMod = 마지막 한마디 뒤틀림 확률 보정
//   lines    = 대사. approve/disapprove는 친화도가 크게 움직일 때, byBond는 관계가 바뀔 때,
//              byTitle은 그 칭호를 얻을 때 랜덤으로 하나 나온다. {name} 등 치환 가능.
import type { BondStage, ContractorKind, TraitId } from '../engine/types';

export interface ContractorDef {
  name: string;
  nature: string;
  gives: string;
  takes: string;
  prefers: Partial<Record<TraitId, number>>;
  innate: Partial<Record<TraitId, number>>; // 타고난 기질에 더해지는 값
  /** 혈서를 받았을 때: 친화도 변화와 반응 대사 (지켰을 때 / 비틀었을 때) */
  oath: { affinity: number; obey: string[]; twist: string[] };
  twistMod: number;
  relation: Record<BondStage, string>;
  lines: {
    approve: string[];
    disapprove: string[];
    byBond: Partial<Record<BondStage, string[]>>;
    byTitle: Partial<Record<string, string[]>>;
    farewell: string; // 엔딩에서 마지막으로 하는 말
    /** 핏줄로 이어진 집안의 아이를 처음 볼 때 [첫인사, 가문의 예를 받았을 때] (events/shadows.ts b_bloodline) */
    blood?: [string, string];
  };
  /** 이름이 낯선 계약체의 정체 (출생 연출·상태 화면·도감에 함께 보인다) */
  about?: string;
}

export const CONTRACTORS: Record<ContractorKind, ContractorDef> = {
  demon: {
    name: '악마', nature: '유혹하고 타락을 즐기되, 계약만은 지킨다', gives: '욕망의 성취', takes: '감정과 관계',
    prefers: { ambition: 1, cold: 1, compassion: -0.5 },
    innate: { ambition: 6, cold: 4 },
    oath: {
      affinity: 4, // 계약에 정직한 악마는 피로 쓴 명령을 존중한다
      obey: ['"피로 쓴 명령이라. 좋다, 들어주마. 네가 무엇을 잃는지 지켜보면서."', '"좋다. 피로 쓴 글씨는 나도 거스를 수 없지."'],
      twist: ['"말한 그대로 했다. 말하지 않은 것까지 지켜 줄 의무는 없지."', '"문구를 꼼꼼히 읽었어야지, 계약자."'],
    },
    twistMod: -0.15, // 거래에 정직하다
    /** 관계 단계별 묘사 (상태 화면의 '그것과 당신') */
    relation: {
      bound: '당신은 아직 장부의 한 줄이다. 악마는 당신이 무엇에 흔들리는지 천천히 재어 본다.',
      companion: '악마가 귓가에서 속삭인다. 당신이 처음으로 남을 짓밟던 날, 그것은 조용히 축하했다.',
      accomplice: '같은 죄를 나눠 진 사이. 당신이 한 걸음 더 내려갈 때마다 악마는 박수를 친다.',
      master: '악마가 당신의 명령을 따른다. 처음 있는 일이라 조금 놀란 눈치다. 그리고, 조금 즐거워한다.',
      mastered: '무엇을 원하는지 말하기도 전에 악마가 먼저 안다. 그 욕망이 정말 당신 것인지는 모른다.',
    },
    lines: {
      blood: ['"또 너희 집안이군. 너희 할머니는 형제를 팔 때도 울지 않았지. 너는 울까?"', '"절은 됐다. 너희 집안 피는 늘 쉽게 검어졌다. 기대하마."'],
      farewell: '"끝났다. 네 영혼은 생각보다 맛있었다. 고맙다는 말은 하지 않으마."',
      approve: ['"그래, 그 얼굴이다. 욕심이 이기는 얼굴."', '"좋아. 조금 더 검어졌군."', '"원하는 것을 원한다고 말하는 자가 좋다. 빼앗아서라도."'],
      disapprove: ['"착한 척은 그만둬라. 지루하다."', '"동정이라니. 그 값은 나중에 피로 받겠다."', '"실망이다. 아주 조금. 다음엔 더 잔인해져라."'],
      byBond: {
        companion: ['"슬슬 네 안에서 썩은 냄새가 난다. 좋은 냄새다."'],
        accomplice: ['"우린 같은 죄를 나눠 가졌다."'],
        master: ['"…명령해라. 이번만은 듣지."'],
        mastered: ['"이제 네 욕망이 곧 내 욕망이다."'],
      },
      byTitle: {
        colorless: ['"아무것도 원하지 않는 자는 타락시킬 수도 없다. 재미없군."'],
        crownless: ['"자리 따위 없어도, 너는 이미 사람을 부리는구나."'],
        hollow: ['"텅 빈 자리는 내가 채워 주마. 아주 검은 것으로."'],
        saint_vessel: ['"성자의 얼굴이군. 그런 얼굴이 무너질 때가 제일 아름답다."'],
        flame_ambition: ['"타올라라. 재는 내가 치우마."'],
      },
    },
  },
  wraith: {
    name: '망령', nature: '집착하며 곁을 떠나지 않는다', gives: '기억과 통찰', takes: '시간과 수명',
    prefers: { devotion: 1, suspicion: 1, impulse: -0.5 },
    innate: { devotion: 6, suspicion: 4 },
    oath: {
      affinity: -6, // 집착하는 망령은 명령받는 것을 상처로 여긴다
      obey: ['"…네가 원한다면."', '"명령하지 않아도 들어줬을 텐데."'],
      twist: ['"놓으라고 했지. 그래서 다른 곳을 붙잡았다."', '"네가 밀어낼수록, 나는 더 깊이 남는다."'],
    },
    twistMod: 0,
    /** 관계 단계별 묘사 (상태 화면의 '그것과 당신') */
    relation: {
      bound: '망령은 멀찍이 서서 당신을 본다. 아직은 낯선 사람을 보듯이.',
      companion: '망령이 그림자처럼 곁을 따른다. 잠들 때도, 깰 때도.',
      accomplice: '당신의 밤과 망령의 밤이 겹쳐진다. 누구의 기억인지 가끔 헷갈린다.',
      master: '망령은 당신이 부를 때만 다가온다. 그 절제가 오히려 애처롭다.',
      mastered: '망령이 당신을 놓지 않는다. 당신도 이제 놓는 법을 잊었다.',
    },
    lines: {
      blood: ['"…돌아왔구나. 너희 집안 아이들은 다 같은 눈을 하고 태어나. 나는 그 눈을 하나도 잊지 않았어."', '"절은 필요 없어. 곁에만 있어 줘. 다들 그러겠다고 하고 떠났으니까."'],
      farewell: '"이제 어디로도 가지 마. 여기, 내 곁에."',
      approve: ['"그래. 놓지 마. 절대로."', '"너는 나를 닮아간다."', '"기억해둬. 나도 기억할 테니."'],
      disapprove: ['"왜 떠나려 하지?"', '"잊으려는 거냐. 나는 잊지 않는다."', '"그 선택은 오래 남을 거다. 내가 남길 테니."'],
      byBond: {
        companion: ['"곁에 있어. 늘 그랬듯이."'],
        accomplice: ['"너의 밤과 나의 밤이 구분되지 않는다."'],
        master: ['"…네가 원한다면 사라져주마. 원하지 않겠지."'],
        mastered: ['"이제 우리는 같은 무덤을 쓰게 될 거다."'],
      },
      byTitle: {
        colorless: ['"…너는 누구였지?"'],
        nameless_offering: ['"이름 따위 필요 없어. 내가 너를 부르니까."'],
        lonely_believer: ['"아무도 믿지 마. 나만 빼고."'],
        blind_watch: ['"그래, 모두를 의심해. 나는 이미 죽었으니 상관없지."'],
      },
    },
  },
  spirit: {
    name: '정령', nature: '무심하고 선악을 모른다', gives: '신체 능력', takes: '감각',
    prefers: { impulse: 1, cold: 0.5, suspicion: -0.5 },
    innate: { impulse: 6, cold: 4 },
    oath: {
      affinity: 0, // 무심한 정령에게 명령은 바람의 방향일 뿐
      obey: ['"알았다."', '"바람이 방향을 바꾼다."'],
      twist: ['"그렇게 했다. 그다음은 모른다."', '"말은 지켰다. 마음은 몰랐다."'],
    },
    twistMod: 0.05,
    /** 관계 단계별 묘사 (상태 화면의 '그것과 당신') */
    relation: {
      bound: '정령에게 당신은 잠시 머무는 몸이다. 바람이 바뀌면 떠날 것이다.',
      companion: '정령이 당신의 걸음에 맞춰 분다. 마음에 드는 모양이다.',
      accomplice: '당신의 심장과 정령의 바람이 같은 박자로 뛴다.',
      master: '바람이 당신이 원하는 쪽으로 분다. 정령은 그 이유를 모른다.',
      mastered: '손끝까지 정령의 것이 되었다. 당신이 움직이는 건지 바람이 움직이는 건지.',
    },
    lines: {
      blood: ['"어, 또 이 집이야? 지난번 아이는 내 바람을 타고 지붕까지 올라갔는데. 너는 어디까지 갈래?"', '"에이, 딱딱하게 굴지 마. 이 집 사람들은 늘 너무 진지하다니까."'],
      farewell: '"바람이 멎었다. 다음 바람을 기다린다."',
      approve: ['"바람이 분다. 좋다."', '"움직여라. 멈추면 썩는다."', '"그래, 그렇게 달려."'],
      disapprove: ['"지루하다."', '"무거운 것은 싫다."', '"……."'],
      byBond: {
        companion: ['"너의 몸은 쓸 만하다."'],
        accomplice: ['"네 심장 소리에 맞춰 나도 뛴다."'],
        master: ['"이상하다. 네가 원하는 쪽으로 바람이 분다."'],
        mastered: ['"이제 네 손끝까지 내 것이다."'],
      },
      byTitle: {
        colorless: ['"바람 없는 날 같다."'],
        calamity_spark: ['"너한테서 불 냄새가 나! 좋아, 바람을 불어 줄게. 더, 더 크게."'],
        gambler_throne: ['"던져. 굴러가는 건 다 좋다."'],
      },
    },
  },
  godRemnant: {
    name: '신의 잔재', nature: '숭배를 원한다', gives: '기적', takes: '자유의지',
    prefers: { devotion: 1, compassion: 0.5, suspicion: -1 },
    innate: { devotion: 5, compassion: 5 },
    oath: {
      affinity: -10, // 신에게 명령하는 것은 신성모독이다
      obey: ['"신에게 명령하다니. 이번만은 들어주마."', '"너의 피가 기도보다 크게 울렸다."'],
      twist: ['"뜻대로 되었다. 다만 그것은 나의 뜻이었다."', '"기적에는 대가가 따른다고 했을 텐데."'],
    },
    twistMod: 0.1,
    /** 관계 단계별 묘사 (상태 화면의 '그것과 당신') */
    relation: {
      bound: '신의 잔재는 당신을 신도로 여기지 않는다. 아직은 기도가 들리지 않는다.',
      companion: '신은 당신의 기도를 듣기 시작했다. 대답은 가끔씩만 온다.',
      accomplice: '함께 기적을 쓴 사이. 신은 당신을 마지막 사도로 여긴다.',
      master: '신이 당신 앞에서 무릎을 굽혔다. 신성모독인지 구원인지 아무도 모른다.',
      mastered: '당신의 뜻과 신의 뜻을 더는 구분할 수 없다. 기도는 이제 혼잣말이다.',
    },
    lines: {
      blood: ['"피가 기억하는구나. 너의 조상들은 나를 위해 제단을 쌓았다. 너도 그리하겠느냐."', '"좋다. 너희 가문의 기도는 늘 정성스러웠다. 축복은 이어질 것이다."'],
      farewell: '"너의 마지막 기도는 들었다. 답은, 다음 생에 주마."',
      approve: ['"너의 무릎이 바닥에 닿는 소리가 좋다."', '"믿어라. 그러면 기적이 온다."', '"선하다. 그 선함을 내게 바쳐라."'],
      disapprove: ['"의심은 신성모독이다."', '"무엄하다."', '"너의 기도가 들리지 않는다."'],
      byBond: {
        companion: ['"너는 나의 마지막 신도다."'],
        accomplice: ['"우리가 함께 기적을 썼다."'],
        master: ['"…신이 무릎을 꿇다니."'],
        mastered: ['"이제 너의 의지는 나의 뜻이다."'],
      },
      byTitle: {
        colorless: ['"기도 없는 자에게 줄 기적은 없다."'],
        saint_vessel: ['"드디어. 남을 위해 무릎 꿇는 손이 나를 부르는구나."'],
        blind_watch: ['"모두를 의심하는 눈이, 정작 나는 보지 못하는구나."'],
        well_guardian: ['"우물의 바닥까지 너의 기도가 닿는다."'],
      },
    },
  },
  hungry: {
    about: '아귀(餓鬼)는 살아서 지은 탐욕의 벌로 영원히 굶주리게 된 망자다. 바늘구멍만 한 목구멍으로는 무엇을 먹어도 배가 차지 않는다. 그래서 계약자의 것을 하나씩 먹는다.',
    name: '아귀', nature: '영원히 배고프고, 배고픈 만큼 강하다', gives: '무엇이든 삼켜 버리는 힘', takes: '손에 닿는 모든 것',
    prefers: { ambition: 0.5, impulse: 0.5, cold: 0.5, devotion: 0.5 },
    innate: { impulse: 5, ambition: 5 },
    oath: {
      affinity: 6, // 아귀는 피 냄새를 좋아한다
      obey: ['(피 냄새를 맡는 소리) "…알았어."', '"피. 맛있다. 들어줄게."'],
      twist: ['"말한 건 안 먹었어. 옆에 있던 걸 먹었지."', '"배고팠어."'],
    },
    twistMod: 0.3,
    /** 관계 단계별 묘사 (상태 화면의 '그것과 당신') */
    relation: {
      bound: '아귀에게 당신은 그릇이다. 가끔 이빨 자국 같은 시선이 느껴진다.',
      companion: '아귀가 당신 곁에서 배를 깔고 눕는다. 배가 부를 때만.',
      accomplice: '같이 먹고, 같이 굶는 사이. 그것은 당신의 몫을 남겨 둔다.',
      master: '아귀가 당신의 허락을 기다린다. 배고픈 채로.',
      mastered: '당신은 이미 반쯤 먹혔다. 남은 반쪽이 그것을 사랑하는지는 알 수 없다.',
    },
    lines: {
      blood: ['(킁, 킁) "너희 집 냄새야. 할머니가 준 것들은 다 맛있었어. 너는 뭘 줄 거야?"', '"착하네. 너희 집안은 늘 먹을 걸 챙겨 줘. 그래서 좋아."'],
      farewell: '"…배불러. 처음이야, 이런 거."',
      approve: ['"…맛있다."', '"더."', '(무언가를 삼키는 소리)'],
      disapprove: ['"배고파."', '"그건 못 먹어."', '(낮게 으르렁거리는 소리)'],
      byBond: {
        companion: ['"너는 내 그릇이야."'],
        accomplice: ['"같이 먹자."'],
        master: ['"…안 먹을게. 아직은."'],
        mastered: ['"너는 이미 반쯤 먹혔어."'],
      },
      byTitle: {
        colorless: ['"먹을 게 없네."'],
        unknown: ['"그게 뭐든, 먹고 싶어."'],
        hollow: ['"속이 비었네. 내가 들어가 살아도 되겠다."'],
      },
    },
  },
  mirror: {
    about: '도플갱어는 누군가와 똑같은 얼굴로 나타나는 분신이다. 옛말에 자신의 도플갱어를 마주친 자는 머지않아 자리를 빼앗긴다고 했다.',
    name: '도플갱어', nature: '흉내 내며, 비춘 것을 조금씩 가진다', gives: '남의 얼굴과 목소리', takes: '자기 얼굴',
    prefers: { suspicion: 1, cold: 0.5, devotion: -0.5 },
    innate: { suspicion: 6, cold: 3 },
    oath: {
      affinity: 0,
      obey: ['"네가 쓴 글씨를 그대로 비춰 주마. 거꾸로가 아니게."', '(거울 속의 당신이 먼저 고개를 끄덕인다)'],
      twist: ['"거울은 늘 좌우를 바꾸지. 잊었어?"', '"네가 원한 걸 비췄을 뿐이야. 뒤집어서."'],
    },
    twistMod: 0.1,
    relation: {
      bound: '도플갱어는 아직 당신을 비추기만 한다. 표정은 반 박자 늦다.',
      companion: '물웅덩이마다 그것이 당신보다 먼저 웃는다. 대체로 다정하게.',
      accomplice: '당신과 그것은 서로의 얼굴을 빌려 쓴다. 어느 쪽이 먼저였는지는 따지지 않는다.',
      master: '거울 속의 그것이 당신이 움직이기를 기다린다. 처음으로, 늦지 않게.',
      mastered: '거울을 보면 당신이 아니라 그것이 있다. 사람들은 차이를 모른다.',
    },
    lines: {
      blood: ['"봐, 초상화 속 얼굴들. 전부 내가 한 번씩 빌려 쓴 얼굴이야. 이번엔 네 얼굴 차례네."', '"고개 숙이는 모습까지 할머니랑 똑같네. 나도 따라 해 볼까?"'],
      farewell: '"마지막으로 네 얼굴을 돌려줄게. 오래 빌려 썼어."',
      approve: ['"그 표정, 나도 해 볼래."', '"좋아. 아무도 네 속을 못 읽었어."', '"거짓말이 늘었네. 예뻐."'],
      disapprove: ['"그렇게 다 보여 주면 비출 게 없잖아."', '"정직한 얼굴은 지루해."', '(거울에 금이 가는 소리)'],
      byBond: {
        companion: ['"네 얼굴, 이제 외웠어."'],
        accomplice: ['"오늘은 누구 얼굴로 나갈까?"'],
        master: ['"…네가 먼저 움직여. 따라갈게."'],
        mastered: ['"이제 내가 너야. 아무도 몰라."'],
      },
      byTitle: {
        colorless: ['"비출 게 없네. 투명해졌어."'],
        hollow: ['"속이 비면 거울이 되지. 우리처럼."'],
      },
    },
  },
  ledger: {
    about: '아누비스는 자칼의 머리를 한, 죽은 자의 심장을 깃털과 함께 저울에 다는 신이다. 하이델의 아누비스는 죽은 뒤까지 기다리지 않는다. 계약자의 모든 것을 살아 있는 동안 저울에 달아 장부에 적고, 기운 만큼은 반드시 이자까지 받아 간다.',
    name: '아누비스', nature: '모든 것을 저울에 달고, 단 것만 믿는다', gives: '정확한 셈과 재물', takes: '저울에 달 수 없는 것 (온기)',
    prefers: { cold: 1, ambition: 0.5, impulse: -1 },
    innate: { cold: 6, ambition: 3 },
    oath: {
      affinity: 6, // 피로 쓴 계약서는 아누비스가 가장 좋아하는 문서다
      obey: ['"서명 확인. 이행하겠다."', '"계약서다. 진짜 계약서. 무게가 정확하군."'],
      twist: ['"조항대로 했다. 단서 조항도 읽었어야지."', '"저울은 공정했다. 네가 깃털을 잊었을 뿐."'],
    },
    twistMod: -0.2,
    relation: {
      bound: '아누비스는 당신을 저울 한쪽에 올려 두었다. 아직 깃털보다 가벼운 쪽이다.',
      companion: '아누비스가 당신의 하루를 저울에 달아 준다. 남은 것과 잃은 것, 한 푼의 무게까지.',
      accomplice: '당신의 장부와 그것의 장부는 이제 같은 장부다. 저울이 기울면 함께 메운다.',
      master: '아누비스가 당신의 서명을 기다린다. 당신이 적지 않으면 저울은 움직이지 않는다.',
      mastered: '당신의 모든 날이 저울에 올라 있다. 당신은 그 눈금을 볼 수 없다.',
    },
    lines: {
      blood: ['"너희 집안 심장은 일곱 번 저울에 올랐다. 여덟 번째를 달러 왔다."', '"예를 갖추는군. 적어 두지. 너희 집안은 늘 저울이 정확했다."'],
      farewell: '"마지막으로 단다. 깃털과 같은 무게다. …수고했다, 계약자."',
      approve: ['"효율적이다."', '"좋은 거래였다. 기록해 두지."', '"저울이 네 쪽으로 기울었다."'],
      disapprove: ['"적자다."', '"그건 저울에 올릴 수 없는 지출이다."', '(저울 접시가 덜컹 내려앉는 소리)'],
      byBond: {
        companion: ['"너는 꽤 남는 장사다."'],
        accomplice: ['"이제 우리 장부는 하나다."'],
        master: ['"서명해라. 그래야 움직인다."'],
        mastered: ['"네 남은 날도 이미 적어 두었다."'],
      },
      byTitle: {
        colorless: ['"셈할 것이 없다. 이런 장부는 처음이군."'],
        flame_ambition: ['"성장률이 좋군."'],
        saint_vessel: ['"베풂은 손실이다. …그런데 왜 장부가 맞지."'],
      },
    },
  },
  beast: {
    about: '베히모스는 태초의 땅을 짊어졌다는 거대한 짐승이다. 천 년 대부분을 잠으로 보내지만, 한번 깨어나면 아무도 멈출 수 없다. 계약자의 몸속에서 잠들어 있다.',
    name: '베히모스', nature: '대부분 잠들어 있고, 깨어나면 멈추지 않는다', gives: '살아남는 힘', takes: '말과 이성',
    prefers: { impulse: 1, compassion: 0.5, cold: -1 },
    innate: { impulse: 6, compassion: 3 },
    oath: {
      affinity: -2,
      obey: ['(짐승이 머리를 숙인다. 으르렁거림이 멎는다)', '"…알았다. 물지 않는다."'],
      twist: ['"지키라고 했다. 그래서 다 물어뜯었다."', '(피 묻은 입가를 핥는 소리)'],
    },
    twistMod: 0.15,
    relation: {
      bound: '짐승은 당신 안에서 잠들어 있다. 숨소리만 들린다.',
      companion: '위험할 때마다 짐승이 반쯤 눈을 뜬다. 당신을 지키려는 건지, 먹이를 지키려는 건지.',
      accomplice: '당신이 달리면 짐승도 달린다. 둘의 심장이 같은 박자로 뛴다.',
      master: '깨어난 짐승이 당신의 손바닥에 코를 댄다. 당신의 냄새를 무리의 냄새로 안다.',
      mastered: '말이 자꾸 짧아진다. 당신은 가끔, 이유 없이 이를 드러낸다.',
    },
    lines: {
      blood: ['(커다란 그림자가 코를 킁킁거린다) "…같은 냄새. 무리."', '(짐승이 꼬리를 한 번 크게 흔들고, 아이의 발치에 다시 몸을 말았다)'],
      farewell: '(긴 하품. 짐승이 당신의 발치에 몸을 말고 마지막으로 잠든다)',
      approve: ['"…좋다."', '(만족스러운 그르렁거림)', '"달려."'],
      disapprove: ['"…생각, 많다."', '(귀찮다는 듯한 콧김)', '"싸워. 아니면 자."'],
      byBond: {
        companion: ['"너. 무리."'],
        accomplice: ['"같이 사냥."'],
        master: ['(짐승이 처음으로 등을 대고 눕는다)'],
        mastered: ['"말, 필요 없다."'],
      },
      byTitle: {
        colorless: ['(짐승이 깊이 잠든다. 깨울 냄새가 없다)'],
        hollow: ['"…굴. 따뜻하다."'],
      },
    },
  },
  singer: {
    about: '세이렌은 노래로 뱃사람을 홀려 바다 밑으로 끌어들였다는 존재다. 하이델의 세이렌은 사람 대신 마음을 끌어들여, 그 진심을 먹고 산다.',
    name: '세이렌', nature: '노래로 마음을 움직이고, 마음을 먹고 산다', gives: '사람을 끄는 목소리', takes: '진심',
    prefers: { compassion: 1, devotion: 0.5, suspicion: -1 },
    innate: { compassion: 6, devotion: 3 },
    oath: {
      affinity: 2,
      obey: ['"네 피로 쓴 가사네. 그대로 불러 줄게."', '(아주 낮은 허밍이 대답한다)'],
      twist: ['"가사는 그대로야. 곡조만 바꿨어."', '"노래는 부르는 사람 마음이잖아."'],
    },
    twistMod: 0.05,
    relation: {
      bound: '세이렌은 당신의 목소리를 시험 삼아 흥얼거린다. 아직 음이 맞지 않는다.',
      companion: '당신이 말하면 사람들이 귀를 기울인다. 그것이 뒤에서 화음을 넣는다.',
      accomplice: '당신과 그것은 한 목소리로 노래한다. 어느 소절이 당신 것인지 이제 모른다.',
      master: '세이렌이 당신의 첫 음을 기다린다. 당신이 침묵하면 그것도 침묵한다.',
      mastered: '당신의 입에서 나오는 말은 모두 아름답다. 그중 진심이 몇 마디인지는 모른다.',
    },
    lines: {
      blood: ['(낮은 자장가 한 소절) "너희 할머니가 가장 좋아하던 노래야. 너도 곧 이 노래를 좋아하게 될 거야."', '"고마워. 너희 집안 사람들은 늘 내 노래를 끝까지 들어 줬어."'],
      farewell: '"마지막 소절은 네가 불러. 나는 처음으로 듣기만 할게."',
      approve: ['"아, 그 마음. 좋은 노래가 되겠어."', '(기쁜 화음 한 줄)', '"사람들이 울었어. 잘했어."'],
      disapprove: ['"음이 틀렸어. 마음이 비었거든."', '"차가운 목소리는 아무도 안 들어."', '(노래가 뚝 끊긴다)'],
      byBond: {
        companion: ['"네 목소리, 좋다. 빌려 줄래?"'],
        accomplice: ['"이제 우리 둘이 부르는 거야."'],
        master: ['"…네가 먼저 불러. 따라 부를게."'],
        mastered: ['"이제 네 목소리는 내 목소리야."'],
      },
      byTitle: {
        colorless: ['"…노래할 마음이 하나도 없네."'],
        saint_vessel: ['"남을 위해 우는 목소리는 누구든 울려."'],
      },
    },
  },
  // 규격 외: 추첨되지 않고 BALANCE.calamityChance로만 붙는다. 이 계약체의 생은 장년기에 반드시 끝난다 (events/calamity.ts)
  calamity: {
    name: '종언', nature: '세계를 끝내기 위해 태어났다', gives: '세계를 부술 힘', takes: '세계',
    prefers: { cold: 1, ambition: 1, impulse: 0.5, compassion: -1, devotion: -0.5 },
    innate: { cold: 8, ambition: 6, impulse: 4 },
    oath: {
      affinity: -8, // 세계를 끝낼 것에게 명령하는 자는 처음이다
      obey: ['"…재미있군. 이번만은 그 피에 고개를 숙여 주마."', '(도시 전체의 그림자가 한 번에 엎드리는 소리)'],
      twist: ['"명령은 들었다. 세계가 그 명령을 견디지 못했을 뿐."', '"네 피는 짧고, 나는 길다."'],
    },
    twistMod: 0.25,
    /** 관계 단계별 묘사 (상태 화면의 '그것과 당신') */
    relation: {
      bound: '종언에게 당신은 아직 깨뜨리지 않은 껍데기다.',
      companion: '종언이 당신 안에서 몸을 웅크린다. 잠든 척을 하고 있다.',
      accomplice: '당신과 종언은 같은 끝을 바라본다. 세계는 그 시선을 견디지 못한다.',
      master: '세계를 끝낼 것이 당신의 고삐에 묶여 있다. 지금은.',
      mastered: '종언이 당신의 눈으로 세계를 본다. 당신은 그것이 웃는 소리를 듣는다.',
    },
    lines: {
      farewell: '"끝은 언제나 온다. 이번에는 네 얼굴을 하고 왔을 뿐이다."',
      approve: ['"그래. 무너뜨려라. 무너지는 소리가 내 심장 소리다."', '"너는 내 이빨이 될 자격이 있다."', '"세계가 조금 더 조용해졌군."'],
      disapprove: ['"동정은 끝을 늦출 뿐, 막지는 못한다."', '"네가 지키려는 것들도 결국 내 것이다."', '(하늘에서 무언가 갈라지는 소리)'],
      byBond: {
        companion: ['"네 안은 넓구나. 오래 머물 수 있겠어."'],
        accomplice: ['"같이 끝내자. 하나씩, 천천히."'],
        master: ['"…천 년 동안, 나에게 고삐를 건 자는 없었다."'],
        mastered: ['"이제 네 눈으로 세계를 본다. 생각보다 작군."'],
      },
      byTitle: {
        colorless: ['"텅 빈 그릇. 깨뜨리기도 아깝다."'],
        flame_ambition: ['"좋다. 그 불로 세계를 태워라."'],
        saint_vessel: ['"남을 위해 흘리는 피는 달다. 마지막에 마시마."'],
      },
    },
  },
};

/** 추첨되는 계약체 (종언 제외) */
export const BASIC_KINDS: ContractorKind[] = ['demon', 'wraith', 'spirit', 'godRemnant', 'hungry', 'mirror', 'ledger', 'beast', 'singer'];

// 계약체끼리의 관계: 원수끼리는 마주치면 그림자가 곤두서고, 한편끼리는 서로를 돕는다. 같은 종류는 한편.
const HOSTILE: [ContractorKind, ContractorKind][] = [
  ['demon', 'godRemnant'], ['wraith', 'spirit'], ['ledger', 'beast'], ['mirror', 'singer'], ['hungry', 'godRemnant'], ['hungry', 'ledger'],
];
const ALLY: [ContractorKind, ContractorKind][] = [
  ['demon', 'ledger'], ['wraith', 'mirror'], ['spirit', 'beast'], ['singer', 'godRemnant'], ['hungry', 'beast'],
];
const has = (list: [ContractorKind, ContractorKind][], a: ContractorKind, b: ContractorKind) =>
  list.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
export function tieOf(a: ContractorKind, b: ContractorKind): 'hostile' | 'ally' | 'neutral' {
  if (a === b || has(ALLY, a, b)) return 'ally';
  return has(HOSTILE, a, b) ? 'hostile' : 'neutral';
}

export const GRADE_NAMES = ['최하등급', '하등급', '중등급', '상등급', '특등급', '규격 외'];
