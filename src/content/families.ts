// 가문. 태어난 구역에 따라 하나가 정해진다. 출생 연출에서 문장(紋章)으로 그려진다.
// 타고난 기질 = 무작위 바탕(balance.startTrait) + 구역 기질 + 가문 기질 + 계약체 기질(contractors.ts의 innate).
// crest = src/ui/art.ts의 문장 모티프 이름. streets = 출생 연출의 주소.
import type { ContractorKind, District, Traits } from '../engine/types';

export type CrestMotif = 'crown' | 'key' | 'scale' | 'moon' | 'eye' | 'quill' | 'chain' | 'bell' | 'rope' | 'candle' | 'hand' | 'spiral' | 'thorn';

export interface FamilyDef {
  id: string;
  name: string; // "아우렐 가"
  desc: string;
  crest: CrestMotif;
  traits: Partial<Traits>;
  rank: number; // content/ranks.ts
  /** 핏줄을 따라 붙는 계약체. 이 가문의 아이는 BALANCE.bloodlineChance 확률로 이 중 하나와 계약한다 */
  bloodline?: ContractorKind[];
  /** 이 가문의 수명 보정 (드로우즈 가: 마흔을 넘긴 이가 드물다) */
  lifespanMod?: number;
}

export const FAMILIES: Record<District, FamilyDef[]> = {
  gilded: [
    { id: 'velua', name: '벨루아 왕가', rank: 13, bloodline: ['godRemnant', 'singer'], crest: 'crown', traits: { ambition: 10, suspicion: 5 }, desc: '첫 계약자의 피를 잇는 왕가의 곁가지. 왕좌까지 세 사람이 남았고, 모두가 그 숫자를 센다.' },
    { id: 'aurel', name: '아우렐 가', rank: 12, bloodline: ['demon', 'ledger'], crest: 'key', traits: { ambition: 13, cold: 5 }, desc: '삼 대째 특등급 계약을 물려받은 집안. 회랑의 첫 번째 계단에는 이 집안의 이름이 새겨져 있다.' },
    { id: 'vesmar', name: '베스마르 가', rank: 11, bloodline: ['ledger', 'demon'], crest: 'scale', traits: { cold: 13, ambition: 5 }, desc: '계약 등급을 혼인으로 사고파는 가문. 저녁 식탁에는 언제나 빈자리가 하나 남아 있다.' },
    { id: 'lioren', name: '리오렌 가', rank: 10, bloodline: ['wraith', 'mirror'], crest: 'moon', traits: { suspicion: 13, devotion: 5 }, desc: '몰락한 줄 알았던 옛 가문. 저택의 거울은 모두 북쪽 벽에만 걸려 있다.' },
  ],
  registry: [
    { id: 'serne', name: '세르네 가', rank: 9, bloodline: ['mirror', 'godRemnant'], crest: 'scale', traits: { suspicion: 12, devotion: 5 }, desc: '감찰관을 내는 집안. 회랑의 비밀을 캐어 먹고살고, 그래서 회랑이 가장 먼저 지우고 싶어 한다.' },
    { id: 'hask', name: '하스크 가', rank: 8, bloodline: ['mirror', 'demon'], crest: 'eye', traits: { suspicion: 13, cold: 5 }, desc: '대대로 감정관을 낸 집안. 아이들은 글자보다 핏방울의 모양을 먼저 읽는다.' },
    { id: 'orvel', name: '오르벨 가', rank: 6, bloodline: ['ledger', 'godRemnant'], crest: 'quill', traits: { devotion: 13, compassion: 5 }, desc: '등록부를 베껴 쓰는 서기 집안. 그들의 잉크에는 늘 조금씩 피가 섞인다.' },
    { id: 'mertz', name: '메르츠 가', rank: 7, bloodline: ['ledger', 'hungry'], crest: 'chain', traits: { cold: 13, suspicion: 5 }, desc: '징수관의 집안. 문간에서는 거둬 온 그림자 조각들이 말라 간다.' },
  ],
  ash: [
    { id: 'brann', name: '브란 가', rank: 5, bloodline: ['ledger', 'singer'], crest: 'key', traits: { ambition: 12, compassion: 4 }, desc: '잿물 시장의 가장 큰 좌판을 가진 집안. 돈으로는 회랑에 닿지만, 장부는 끝내 그들을 골목에 적는다.' },
    { id: 'kaddo', name: '카도 가', rank: 3, bloodline: ['beast', 'demon'], crest: 'bell', traits: { impulse: 13, ambition: 5 }, desc: '굴뚝 청소부의 집안. 재 속에서 남이 버린 계약체 조각을 주워 판다.' },
    { id: 'rhine', name: '라인 가', rank: 4, bloodline: ['mirror', 'hungry'], crest: 'rope', traits: { impulse: 10, suspicion: 8 }, desc: '밀수꾼의 집안. 누구나 이름이 셋이고, 진짜 이름은 아무도 모른다.' },
    { id: 'temmet', name: '템멧 가', rank: 4, bloodline: ['singer', 'spirit'], crest: 'candle', traits: { compassion: 13, devotion: 5 }, desc: '등불지기의 집안. 골목의 마지막 불은 언제나 이 집에서 꺼진다.' },
  ],
  well: [
    { id: 'numbered', name: '번호의 집', rank: 0, bloodline: ['wraith', 'godRemnant'], crest: 'hand', traits: { devotion: 13, compassion: 5 }, desc: '계약을 잃은 자들이 모여 이룬 집. 가문의 이름 대신 숫자로 서로를 부른다.' },
    { id: 'drowse', name: '드로우즈 가', rank: 1, lifespanMod: -20, bloodline: ['spirit', 'hungry'], crest: 'spiral', traits: { suspicion: 10, devotion: 8 }, desc: '우물 바닥의 목소리를 받아 적는 집안. 마흔을 넘긴 이가 드물다.' },
    { id: 'gorrin', name: '고린 가', rank: 2, bloodline: ['hungry', 'beast'], crest: 'thorn', traits: { ambition: 10, cold: 8 }, desc: '포식자 길드에 계약체를 빼앗긴 집안. 아이들은 그림자 숨기는 법부터 배운다.' },
  ],
};

/** 구역 기질: 그 층에서 자란 아이들이 공통으로 갖는 마음의 기울기 */
export const DISTRICT_TEMPERAMENT: Record<District, Partial<Traits>> = {
  gilded: { ambition: 12, cold: 6, compassion: -6 }, // 위를 보며 자란다
  registry: { suspicion: 12, cold: 6, impulse: -6 }, // 모든 것을 장부로 읽는다
  ash: { impulse: 12, compassion: 6, cold: -6 }, // 오늘을 산다
  well: { devotion: 12, suspicion: 6, ambition: -6 }, // 남은 것을 붙든다
};

export const STREETS: Record<District, string[]> = {
  gilded: ['첫째 계단', '은종 회랑', '북쪽 첨탑가'],
  registry: ['장부가', '인장 골목', '시계탑 아래'],
  ash: ['굴뚝가', '등불 골목', '잿물 시장'],
  well: ['둘째 사다리', '젖은 계단', '우물 가장자리'],
};

export const familyOf = (id?: string) =>
  id ? Object.values(FAMILIES).flat().find((f) => f.id === id) : undefined;
