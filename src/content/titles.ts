// 칭호. 동시에 최대 2개 (특수 → 단일 → 조합 순으로 우선).
// 단일: 한 성향 75 이상 / 조합: 두 성향 모두 50 이상.
import type { TitleDef } from '../engine/types';

export const TITLES: TitleDef[] = [
  // ── 특수
  { id: 'colorless', name: '무색', group: 'special', desc: '어떤 마음도 깊어지지 않았다. 계약체가 흥미를 잃는다.', rule: { allBelow: 50, fromStage: 2 } },
  { id: 'contradiction', name: '모순의 아이', group: 'special', hidden: true, desc: '가장 차가운 손으로 가장 따뜻하게 안는다.', rule: { min: { cold: 75, compassion: 75 } } },
  { id: 'unknown', name: '???', group: 'special', hidden: true, desc: '셋 이상의 마음이 끝까지 타올랐다. 이것은 기록될 수 없다.', rule: { countAbove: [75, 3] } },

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
];
