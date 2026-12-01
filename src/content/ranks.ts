// 계층. 0(가장 아래) ~ 13(가장 위). 사는 구역은 계층이 정한다.
// 태어날 때 weight로 추첨하고, 살면서 이벤트(effects.rank / rankAtLeast)로 오르내린다.
// 재능(계약 등급)은 계층과 별개로 정해지고 소년기 감정식에서 처음 드러난다 →
// "우물 밑바닥의 규격 외", "왕가의 최하등급" 같은 어긋남이 이야기를 만든다.
import type { District } from '../engine/types';

export interface RankDef {
  name: string;
  desc: string;
  district: District;
  weight: number; // 태어날 확률 가중치
}

export const RANKS: RankDef[] = [
  { name: '우물 밑바닥', district: 'well', weight: 10, desc: '계약을 잃은 자들의 자식. 장부에 이름 대신 번호로 적힌다.' },
  { name: '우물 사다리꾼', district: 'well', weight: 10, desc: '우물과 골목 사이를 오르내리며 짐을 지는 집안.' },
  { name: '우물 반장', district: 'well', weight: 6, desc: '사다리 한 줄을 맡아 통행세를 걷는 집안. 우물에서는 왕이고, 골목에 올라가면 아무도 아니다.' },
  { name: '굴뚝 아이', district: 'ash', weight: 14, desc: '재의 골목에서 가장 흔한 아이. 열 살이면 일을 시작한다.' },
  { name: '골목 장인', district: 'ash', weight: 11, desc: '손기술로 먹고사는 집안. 골목에서는 대접받고, 계단 위에서는 무시당한다.' },
  { name: '시장 상인', district: 'ash', weight: 7, desc: '잿물 시장에 자리를 가진 집안. 돈은 있지만 장부에 적힌 신분은 골목이다.' },
  { name: '계약소 하급 서기', district: 'registry', weight: 10, desc: '남의 계약을 베껴 쓰며 사는 집안. 위도 아래도 아닌 자리.' },
  { name: '징수관', district: 'registry', weight: 6, desc: '대가와 세금을 걷으러 다니는 집안. 아래에서는 미움받고, 위에서는 쓰고 버린다.' },
  { name: '감정관 가문', district: 'registry', weight: 8, desc: '등급을 읽어 주는 자들. 회랑도 이들의 펜을 두려워한다.' },
  { name: '감찰관 가문', district: 'registry', weight: 5, desc: '계약 위반을 캐는 집안. 계단 위로 올라갈 수 있는 유일한 펜을 쥐었다.' },
  { name: '회랑의 기사 가문', district: 'gilded', weight: 8, desc: '피와 칼로 계단을 산 집안. 가장 아래 계단에 겨우 발을 걸쳤다.' },
  { name: '회랑 귀족', district: 'gilded', weight: 6, desc: '의회에 자리를 가진 가문. 연회와 표결이 곧 전쟁이다.' },
  { name: '대가문 직계', district: 'gilded', weight: 4, desc: '도시의 법을 쓰는 몇 안 되는 가문의 핏줄.' },
  { name: '왕가의 방계', district: 'gilded', weight: 3, desc: '첫 계약자의 피가 흐르는 집안. 왕좌까지는 세 사람이 남아 있다.' },
];

export const MAX_RANK = RANKS.length - 1;
/** 계층 묶음: 하층(0~5) / 중층(6~9) / 상층(10~13) */
export const classOf = (rank: number): 'low' | 'mid' | 'high' => (rank <= 5 ? 'low' : rank <= 9 ? 'mid' : 'high');

/** 10단계 시절 저장 기록의 계층 번호를 14단계로 옮긴다 */
export const OLD_RANK_MAP = [0, 1, 3, 4, 6, 8, 10, 11, 12, 13];
