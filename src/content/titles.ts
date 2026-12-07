// 칭호. 동시에 최대 2개 (특수 → 단일 → 조합 순으로 우선).
// 단일: 한 성향 75 이상 / 조합: 두 성향 모두 50 이상 / 세 갈래: 세 성향 모두 60 이상 / 특수: 무색·고른 마음·셋 이상 깊음.
import type { TitleDef } from '../engine/types';

export const TITLES: TitleDef[] = [
  // ── 특수
  { id: 'colorless', name: '무색', group: 'special', desc: '어떤 마음도 깊어지지 않았다. 계약체가 흥미를 잃는다.', rule: { allBelow: 45, fromStage: 2 } }, // 50이면 열에 넷이 스무 살에 계약체를 잃었다
  { id: 'contradiction', name: '모순의 아이', group: 'special', hidden: true, desc: '가장 차가운 손으로 가장 따뜻하게 안는다.', rule: { min: { cold: 75, compassion: 75 } } },
  { id: 'three_hearts', name: '세 갈래의 심장', group: 'special', desc: '세 가지 마음이 동시에 끝까지 타올랐다. 계약체조차 어느 쪽을 먼저 먹어야 할지 모른다.', rule: { countAbove: [75, 3] } },
  { id: 'unknown', name: '???', group: 'special', hidden: true, desc: '넷 이상의 마음이 끝까지 타올랐다. 이것은 기록될 수 없다.', rule: { countAbove: [75, 4] } },
  { id: 'scales', name: '저울 위의 자', group: 'special', desc: '어느 마음도 기울지 않았다. 계약체는 이 사람을 읽지 못한다.', rule: { between: [38, 62], fromStage: 3 } },

  // ── 세 갈래 (세 성향 모두 60 이상)
  { id: 'ledger_lord', name: '장부의 주인', group: 'triple', desc: '차갑게 재고, 끝까지 의심하고, 끝없이 오른다. 도시의 장부가 이 사람의 손에서 쓰인다.', rule: { min: { cold: 60, ambition: 60, suspicion: 60 } } },
  { id: 'burning_saint', name: '타오르는 성인', group: 'triple', desc: '남을 위해 뛰어들고, 맹세를 지키고, 함께 탄다.', rule: { min: { compassion: 60, devotion: 60, impulse: 60 } } },
  { id: 'gravekeeper', name: '무덤지기', group: 'triple', desc: '아무도 믿지 않고, 아무것도 느끼지 않으면서, 단 하나의 무덤만은 매일 찾아가 돌본다.', rule: { min: { cold: 60, suspicion: 60, devotion: 60 } } },
  { id: 'tyrant_seed', name: '폭군의 씨앗', group: 'triple', desc: '원하는 것은 지금, 방해하는 것은 차갑게.', rule: { min: { cold: 60, ambition: 60, impulse: 60 } } },
  { id: 'rebel_heart', name: '반역의 심장', group: 'triple', desc: '위를 의심하고, 아래를 아끼고, 참지 않는다.', rule: { min: { compassion: 60, suspicion: 60, impulse: 60 } } },
  { id: 'kingmaker', name: '왕을 세우는 자', group: 'triple', desc: '오르되 자기 자리를 위해서가 아니다. 섬기는 이를 위해 계산한다.', rule: { min: { ambition: 60, devotion: 60, cold: 60 } } },

  // ── 단일
  { id: 'hollow', name: '텅 빈 자', group: 'single', desc: '무엇을 잃어도 아프지 않다.', rule: { min: { cold: 75 } } },
  { id: 'saint_vessel', name: '성자의 그릇', group: 'single', desc: '남의 고통을 담고도 넘치지 않는다.', rule: { min: { compassion: 75 } } },
  { id: 'flame_ambition', name: '불꽃의 야심가', group: 'single', desc: '오를 곳이 남아 있는 한 멈추지 않는다.', rule: { min: { ambition: 75 } } },
  { id: 'blind_watch', name: '눈먼 파수꾼', group: 'single', desc: '모든 것을 의심하느라 아무것도 보지 못한다.', rule: { min: { suspicion: 75 } } },
  { id: 'calamity_spark', name: '재앙의 불씨', group: 'single', desc: '지나간 자리마다 불이 붙는다.', rule: { min: { impulse: 75 } } },
  { id: 'nameless_offering', name: '이름 없는 제물', group: 'single', desc: '누군가를 위해 자신을 지웠다.', rule: { min: { devotion: 75 } } },

  // ── 조합
  { id: 'crownless', name: '왕관 없는 군주', group: 'combo', desc: '차갑게 계산하고, 끝없이 오른다.', rule: { min: { cold: 50, ambition: 50 } } },
  { id: 'poison_mirror', name: '독 묻은 거울', group: 'combo', desc: '남을 비추되, 비춘 것을 믿지 않는다.', rule: { min: { cold: 50, suspicion: 50 } } },
  { id: 'merciful_butcher', name: '자비로운 도살자', group: 'combo', desc: '아프지 않게 끝내주는 것도 자비다.', rule: { min: { cold: 50, compassion: 50 } } },
  { id: 'well_guardian', name: '우물의 수호자', group: 'combo', desc: '버려진 것들 곁을 끝까지 지킨다.', rule: { min: { compassion: 50, devotion: 50 } } },
  { id: 'moth', name: '불나방', group: 'combo', desc: '구하려고 뛰어들고, 함께 탄다.', rule: { min: { compassion: 50, impulse: 50 } } },
  { id: 'gambler_throne', name: '도박꾼의 왕좌', group: 'combo', desc: '모든 것을 걸고, 매번 더 건다.', rule: { min: { ambition: 50, impulse: 50 } } },
  { id: 'loyal_blade', name: '충성스러운 칼날', group: 'combo', desc: '누군가를 위해 오르고, 누군가를 위해 벤다.', rule: { min: { ambition: 50, devotion: 50 } } },
  { id: 'lonely_believer', name: '외로운 신자', group: 'combo', desc: '아무도 믿지 않으면서 단 하나만은 놓지 못한다.', rule: { min: { suspicion: 50, devotion: 50 } } },
  { id: 'paranoid_blade', name: '편집증의 칼', group: 'combo', desc: '먼저 베지 않으면 베인다고 믿는다.', rule: { min: { suspicion: 50, impulse: 50 } } },
  { id: 'blind_oath', name: '맹목의 서약자', group: 'combo', desc: '맹세했으니, 묻지 않는다.', rule: { min: { impulse: 50, devotion: 50 } } },
  { id: 'wounded_savior', name: '상처 입은 구원자', group: 'combo', desc: '믿지 못하면서도 손을 내민다.', rule: { min: { compassion: 50, suspicion: 50 } } },
  { id: 'cold_fire', name: '차가운 불', group: 'combo', desc: '머리는 얼음, 손은 불. 계산이 끝나기 전에 이미 움직인다.', rule: { min: { cold: 50, impulse: 50 } } },
  { id: 'iron_vow', name: '쇠사슬의 맹세', group: 'combo', desc: '감정 없이 지키는 약속은 가장 오래간다.', rule: { min: { cold: 50, devotion: 50 } } },
  { id: 'gentle_climber', name: '다정한 등반가', group: 'combo', desc: '오르는 계단마다 아래 사람의 손을 잡아 끌어 올린다.', rule: { min: { compassion: 50, ambition: 50 } } },
  { id: 'spider', name: '거미', group: 'combo', desc: '아무도 믿지 않기에 모두를 엮는다. 오르는 길은 거미줄이다.', rule: { min: { ambition: 50, suspicion: 50 } } },
];
