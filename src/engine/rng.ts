// 시드 RNG (mulberry32). 상태는 { rng } 필드에 저장 → 저장/이어하기/시뮬 재현 가능.
type Rng = { rng: number };

export function rand(s: Rng): number {
  let t = (s.rng = (s.rng + 0x6d2b79f5) | 0);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export const randInt = (s: Rng, min: number, max: number) => min + Math.floor(rand(s) * (max - min + 1));

export const pick = <T>(s: Rng, arr: readonly T[]): T => arr[Math.floor(rand(s) * arr.length)];

export function weightedPick<T>(s: Rng, items: readonly T[], weight: (t: T) => number): T | undefined {
  const ws = items.map(weight);
  let r = rand(s) * ws.reduce((a, b) => a + b, 0);
  for (let i = 0; i < items.length; i++) if ((r -= ws[i]) < 0) return items[i];
  return undefined;
}
