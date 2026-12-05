// 하이델의 구조: 네 구역(위에서 아래로)과 그곳의 삶. 출생지 화면과 "하이델 안내"에서 쓴다.
import type { ContractorKind, District } from '../engine/types';

export interface DistrictGuide {
  level: string; // 도시 속 위치
  tagline: string; // 한 줄 요약
  life: string; // 이곳에서 사는 삶
  work: string; // 주로 하는 일
  temper: string; // 이곳 사람들의 기질 (DISTRICT_TEMPERAMENT와 맞춘다)
  danger: string; // 이곳에서 조심할 것
}

export const CITY_INTRO =
  '하이델은 하나의 거대한 계단이다. 언덕 꼭대기의 금빛 회랑에서 시작해, 계약소 거리와 재의 골목을 지나, 땅속 깊은 이름 없는 우물까지 내려간다. ' +
  '위로 갈수록 계약체의 등급이 높고, 대가는 물처럼 아래로 흘러내린다. 열네 개의 신분이 네 구역에 나뉘어 산다. 신분은 오르내릴 수 있지만, 태어난 구역의 기질과 소문은 평생 따라다닌다. 도시의 이름은 원래 한 사람의 이름이었다고 한다. 그 사람이 누구였는지는 아무도 말하지 않는다.';

export const DISTRICT_ORDER: District[] = ['gilded', 'registry', 'ash', 'well'];

export const DISTRICT_GUIDE: Record<District, DistrictGuide> = {
  gilded: {
    level: '도시의 꼭대기',
    tagline: '첨탑과 의회, 그리고 왕좌가 있는 곳',
    life: '연회와 표결이 곧 전쟁이다. 계약체의 등급이 혼처와 자리를 정하고, 몰락은 한 번의 표결로 온다. 아래를 내려다볼 일은 많지만, 내려갈 일은 없도록 산다.',
    work: '의원, 기사, 사관, 가문의 정치',
    temper: '야망이 크고 냉정하다. 남의 고통에는 무디다.',
    danger: '반대파의 장부에 숫자가 더해지는 밤',
  },
  registry: {
    level: '둘째 층',
    tagline: '모든 계약과 대가가 장부에 적히는 곳',
    life: '남의 대가를 베껴 쓰며 산다. 장부 한 줄로 누군가를 살리거나 지울 수 있다. 위로 오르려면 펜을, 살아남으려면 침묵을 배운다.',
    work: '서기, 감정관, 감찰관, 징수관',
    temper: '의심이 많고 냉정하다. 충동은 장부에 적히지 않는다.',
    danger: '회랑에서 내려오는 감사, 그리고 대신 책임질 누군가',
  },
  ash: {
    level: '셋째 층',
    tagline: '굴뚝과 공방, 시장이 엉킨 골목',
    life: '열 살이면 일을 시작한다. 그림자세를 내고 남는 것으로 산다. 봉기와 축제가 같은 골목에서 일어나고, 내일보다 오늘이 중요하다.',
    work: '굴뚝 청소, 공방 장인, 시장 상인, 골목의 일꾼',
    temper: '충동적이고 정이 많다. 차가운 계산은 위층의 일이다.',
    danger: '징수관, 계약체를 빌려 가는 중개인, 회랑에서 내려오는 진압',
  },
  well: {
    level: '맨 밑바닥',
    tagline: '계약을 잃은 자들이 사다리에 매달려 사는 곳',
    life: '이름 대신 번호로 장부에 적힌다. 우물 바닥의 붉은 빛이 무엇인지 아무도 말하지 않는다. 서로를 붙들지 않으면 아무도 살아남지 못한다.',
    work: '사다리꾼, 짐꾼, 위층이 버린 일',
    temper: '헌신적이고 의심이 많다. 야망은 사치다.',
    danger: '큰비, 빚, 그리고 사다리에서 손을 놓는 날',
  },
};

/** 하이델의 세력 (하이델 안내에 나온다) */
export const FACTIONS: { name: string; note: string }[] = [
  { name: '계약소', note: '모든 계약을 등록하고 감정하는 곳. 감찰관이 계약 위반을 캐고, 도시의 질서는 이곳의 장부에서 나온다.' },
  { name: '해방회', note: '계약을 끊어야 사람이 자유로워진다고 믿는 금지된 결사. 백 년 전, 계약체를 스스로 끊어 내고도 살아남은 리세트가 처음 세웠다고 전해진다. 지하에서 리세트가 남긴 "끊는 실"을 나눠 주며, 들키면 목이 매달린다.' },
  { name: '포식자 길드', note: '남의 계약체를 빼앗아 사고파는 자들. 우물 아래에서 사냥하고, 회랑의 뒷돈으로 움직인다.' },
  { name: '신전파', note: '신의 잔재를 모시는 자들. 축복받은 아이를 데려가 사제로 키우고, 회랑의 표결에도 목소리를 낸다.' },
];

/** 하이델 사람들이 계약체를 대하는 법 (사건 s_*_favored/shunned와 맞춘다) */
export const CONTRACTOR_REGARD: Partial<Record<ContractorKind, { regard: 'favored' | 'shunned' | 'mixed'; note: string }>> = {
  godRemnant: { regard: 'favored', note: '"축복받은 아이". 혼담이 줄을 잇고 신전이 데려가려 한다.' },
  spirit: { regard: 'mixed', note: '몸이 튼튼해 쓸모가 있다. 그래서 가장 먼저 징집된다.' },
  demon: { regard: 'shunned', note: '거래에 정직하지만, 악마의 계약자에게는 딸을 주지 않는다.' },
  wraith: { regard: 'shunned', note: '망령 붙은 집에는 초상이 잦다고들 한다. 집 앞에 소금이 뿌려진다.' },
  hungry: { regard: 'shunned', note: '그 집에는 개도 들이지 않는다. 문 바깥쪽에 빗장이 달린다.' },
  ledger: { regard: 'favored', note: '계약소가 먼저 데려간다. 아누비스와 계약한 아이는 틀린 셈을 하지 않는다.' },
  singer: { regard: 'favored', note: '회랑의 연회가 부른다. 다만 그 목소리를 믿는 사람은 없다.' },
  beast: { regard: 'mixed', note: '싸움과 노역에는 쓸모가 있다. 깨어나면 아무도 곁에 서지 않는다.' },
  mirror: { regard: 'shunned', note: '누구의 얼굴이든 될 수 있다. 그래서 계약소는 이들의 서명을 두 번 확인한다.' },
};
