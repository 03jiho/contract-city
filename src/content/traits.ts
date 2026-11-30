import type { TraitId } from '../engine/types';

export const TRAIT_DEFS: Record<TraitId, { name: string }> = {
  cold: { name: '냉정' },
  compassion: { name: '연민' },
  ambition: { name: '야망' },
  suspicion: { name: '의심' },
  impulse: { name: '충동' },
  devotion: { name: '헌신' },
};

/** 단계 이름 (0~24 / 25~49 / 50~74 / 75~100). 모든 성향이 같은 말을 쓴다. */
export const TIER_LABELS = ['약함', '보통', '짙음', '깊음'] as const;
