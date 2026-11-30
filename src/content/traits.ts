import type { TraitId } from '../engine/types';

export const TRAIT_DEFS: Record<TraitId, { name: string; tierNames: [string, string, string, string] }> = {
  cold: { name: '냉정', tierNames: ['달아오른', '무딘', '차가운', '텅 빈'] },
  compassion: { name: '연민', tierNames: ['메마른', '마음 쓰이는', '따뜻한', '품어 안는'] },
  ambition: { name: '야망', tierNames: ['체념한', '기웃거리는', '굶주린', '불타는'] },
  suspicion: { name: '의심', tierNames: ['순진한', '경계하는', '꿰뚫어보는', '아무도 믿지 않는'] },
  impulse: { name: '충동', tierNames: ['억누른', '망설이는', '거침없는', '폭주하는'] },
  devotion: { name: '헌신', tierNames: ['얽매이지 않는', '곁을 지키는', '놓지 못하는', '이름을 잃은'] },
};
