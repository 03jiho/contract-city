// 화면 문구. i18n 확장 시 이 파일을 언어별로 나눈다.
import type { BondStage, District, TreasureId } from '../engine/types';

export const DISTRICTS: Record<District, string> = {
  gilded: '금빛 회랑',
  registry: '계약소 거리',
  ash: '재의 골목',
  well: '빚의 우물',
};

export const TREASURES: Record<TreasureId, string> = {
  family: '가족',
  friend: '친구',
  memory: '기억',
  senses: '감각',
  freedom: '자유',
  name: '이름',
};

export const BOND_NAMES: Record<BondStage, string> = {
  bound: '계약체',
  companion: '동반자',
  accomplice: '공범',
  master: '지배자',
  mastered: '피지배자',
};

export const UI = {
  title: '계약의 도시',
  tagline: '하이델에서 태어나는 모든 자는, 존재 하나와 계약한다.',
  nameLabel: '이름',
  reroll: '다른 이름',
  start: '태어나기',
  pause: '일시정지',
  resume: '계속',
  speed: '배속',
  numbers: '수치',
  motion: '연출',
  // M5: 엔딩 카드 · 도감
  lifeRecord: '생애 기록',
  lifespan: (age: number) => `0 – ${age}세`,
  saveImage: '이미지 저장',
  share: '공유',
  codex: '도감',
  back: '돌아가기',
  endings: '엔딩',
  titles: '칭호',
  titleSingle: '단일',
  titleCombo: '조합',
  titleSpecial: '특수',
  contractorsMet: '만난 계약체',
  history: '지난 생애',
  noHistory: '아직 끝난 생애가 없다.',
  locked: '아직 기록되지 않았다.',
  eventsSeen: (n: number, total: number) => `목격한 일 ${n} / ${total}`,
  resumeLife: (name: string, age: number) => `이어하기 — ${name}, ${age}세`,
  again: '다시 태어나기',
  age: (n: number) => `${n}세`,
  contractor: '계약체',
  district: '구역',
  bond: '관계',
  treasureLabel: '가장 아끼는 것',
  lastWord: '마지막 한마디',
  toll: '치른 대가',
  lost: '잃은 것',
  noTitle: '칭호 없음',
  titleGained: '칭호',
  titleLost: '잃은 칭호',
  nothing: '아무것도',
  erasedName: '이름 없는 자',
  finalStage: '정산',
  timePasses: '시간이 흘렀다.',
  treasureTaken: '{contractor:이} 마침내 손을 뻗었다. 가장 아끼던 것부터 걷힌다는 말은 거짓이 아니었다.',
  abandoned: '{contractor:이} 하품을 했다. 아무 색도 없는 영혼에는 더 걷어갈 것이 없다는 듯이. 그날부터 계약은 버려진 것이 되었다.',
  earlyDeath: '대가가 수명을 앞질렀다. 정산의 날은 생각보다 일찍 왔다.',
  hintKeys: '1~6 선택 · Space 일시정지 · +/- 배속',
};
