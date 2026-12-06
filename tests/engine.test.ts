import { describe, expect, it } from 'vitest';
import { choose, fill, josa, newLife, runToEnd, step, visibleChoices } from '../src/engine/life';
import { evaluateTitles } from '../src/engine/titles';
import { applyTraits, tierOf } from '../src/engine/traits';
import type { Traits } from '../src/engine/types';

const flat = (v: number): Traits => ({ cold: v, compassion: v, ambition: v, suspicion: v, impulse: v, devotion: v });

describe('traits', () => {
  it('단계 경계 24/25, 49/50, 74/75', () => {
    expect([24, 25, 49, 50, 74, 75, 100].map(tierOf)).toEqual([0, 1, 1, 2, 2, 3, 3]);
  });

  it('반대 성향 상쇄: 냉정이 오르면 연민·충동이 깎인다', () => {
    const t = flat(50);
    applyTraits(t, { cold: 10 });
    expect(t.cold).toBe(60);
    expect(t.compassion).toBeCloseTo(50 - 10 * 0.15);
    expect(t.impulse).toBeCloseTo(50 - 10 * 0.1);
    expect(t.ambition).toBe(50);
  });

  it('단계 변화를 보고하고 0~100으로 자른다', () => {
    const t = flat(70);
    const changes = applyTraits(t, { cold: 50 });
    expect(t.cold).toBe(100);
    expect(changes).toContainEqual({ trait: 'cold', from: 2, to: 3 });
  });
});

describe('josa', () => {
  it('받침에 맞는 조사', () => {
    expect(josa('엘린', '이')).toBe('엘린이');
    expect(josa('테오', '이')).toBe('테오가');
    expect(josa('악마', '은')).toBe('악마는');
    expect(josa('굶주린 것', '을')).toBe('굶주린 것을');
    expect(josa('하넬', '으로')).toBe('하넬로');
  });
});

describe('life', () => {
  it('지난 생의 이름은 이번 생의 사람들 이름으로 쓰지 않는다', () => {
    for (let seed = 1; seed <= 200; seed++) {
      const pastName = newLife(seed + 1000).name;
      const s = newLife(seed, undefined, { past: { name: pastName, contractor: 'demon', ending: 'quiet' } });
      expect(Object.values(s.npcs!)).not.toContain(pastName);
    }
  });

  it('같은 시드 = 같은 인생', () => {
    const a = runToEnd(newLife(42), (c) => c[0].index);
    const b = runToEnd(newLife(42), (c) => c[0].index);
    expect(a.log).toEqual(b.log);
    expect(a.traits).toEqual(b.traits);
  });

  it('500개 시드 모두 엔딩에 도달하고 치환 누락이 없다', () => {
    for (let seed = 1; seed <= 500; seed++) {
      const s = runToEnd(newLife(seed), (c, st) => c[(st.seen.length + seed) % c.length].index);
      expect(s.ending).toBeTruthy();
      expect(s.log.some((e) => /\{\w+/.test(e.text))).toBe(false);
      expect(s.toll).toBeLessThanOrEqual(100);
    }
  }, 30000);

  it('마지막 한마디: 남은 횟수가 0이면 선택지가 사라지고, 음수가 되지 않는다', () => {
    for (let seed = 1; seed <= 200; seed++) {
      const s = runToEnd(newLife(seed), (c) => (c.find((x) => x.lastWord) ?? c[0]).index);
      expect(s.lastWords).toBeGreaterThanOrEqual(0);
      expect(s.twists).toBeLessThanOrEqual(3 - s.lastWords);
    }
  });
});

describe('마지막 한마디: 지키기', () => {
  const crossTreasureLine = (lastWords: number) => {
    const s = newLife(11);
    s.stageIndex = 2;
    s.age = 25;
    s.treasure = 'family';
    s.toll = 47;
    s.lastWords = lastWords;
    s.traits.cold = 60; // 무색(버려진 계약 → 대가 절반)이 되지 않게
    s.pendingNext = 'ya_collector'; // 자동 효과: 대가 +8 × eventTollGain → 50을 넘는다
    step(s);
    return s;
  };

  it('한마디가 남아 있으면 가장 아끼는 것이 걷히기 전에 지킬지 묻는다', () => {
    const s = crossTreasureLine(2);
    expect(step(s)).toBe('choice');
    expect(s.awaiting).toBe('g_treasure');
    const guard = visibleChoices(s).find((c) => c.lastWord)!;
    choose(s, guard.index);
    expect(s.lastWords).toBe(1);
    expect(s.losses).not.toContain('가족'); // 지켰다 (뒤틀리면 '가족을 아끼던 마음'을 잃는다)
    expect(s.flags).toContain('treasure_guarded');
  });

  it('한마디가 없으면 묻지 않고 걷힌다', () => {
    const s = crossTreasureLine(0);
    expect(s.losses).toContain('가족');
    expect(s.flags).toContain('treasure_lost');
  });
});

describe('이름이 지워지는 이벤트', () => {
  it('헌신 75 이상 + 대가 75 이상 + 친밀 40 이상이면 강제로 발생하고, 받아들이면 이름이 지워진다', () => {
    const s = newLife(5);
    s.stageIndex = 1;
    s.age = 13;
    s.traits.devotion = 90;
    s.toll = 80;
    s.affinity = 60;
    for (let i = 0; i < 30 && !s.flags.includes('name_erased'); i++) {
      const r = step(s);
      if (r === 'choice') choose(s, visibleChoices(s)[0].index);
    }
    expect(s.seen).toContain('x_name_erased');
    expect(fill(s, '{name:은}')).toBe('이름 없는 자는');
    expect(s.losses).toContain('이름');
  });

  it('헌신만 깊고 대가가 적으면 일어나지 않는다', () => {
    const s = newLife(5);
    s.stageIndex = 1;
    s.age = 13;
    s.traits.devotion = 90;
    for (let i = 0; i < 12; i++) {
      const r = step(s);
      if (r === 'choice') choose(s, visibleChoices(s)[0].index);
      if (r === 'ending') break;
      s.toll = Math.min(s.toll, 20);
    }
    expect(s.seen).not.toContain('x_name_erased');
  });
});

describe('titles', () => {
  const at = (stageIndex: number, traits: Traits) => {
    const s = newLife(1);
    s.stageIndex = stageIndex;
    s.traits = traits;
    return s;
  };

  it('최대 2개, 단일이 조합보다 우선', () => {
    const s = at(3, { cold: 80, ambition: 60, suspicion: 55, compassion: 10, impulse: 10, devotion: 10 });
    evaluateTitles(s);
    expect(s.titles).toEqual(['hollow', 'crownless']);
  });

  it('이력 현상: 기준 -5까지는 유지, 그 아래로 떨어지면 잃는다', () => {
    const s = at(3, { cold: 80, ambition: 10, suspicion: 10, compassion: 10, impulse: 10, devotion: 10 });
    evaluateTitles(s);
    s.traits.cold = 71;
    evaluateTitles(s);
    expect(s.titles).toContain('hollow');
    s.traits.cold = 69;
    const { lost } = evaluateTitles(s);
    expect(lost.map((t) => t.id)).toContain('hollow');
    expect(s.titlesEver).toContain('hollow');
  });

  it('무색은 청년기(단계 2)부터 판정', () => {
    const young = at(1, flat(30));
    evaluateTitles(young);
    expect(young.titles).toEqual([]);
    const s = at(2, flat(30));
    evaluateTitles(s);
    expect(s.titles).toEqual(['colorless']);
  });
});

describe('종언 (규격 외 계약체)', () => {
  it('종언의 생은 다섯 결말(또는 조기 정산) 중 하나로 끝나고, 지배 결말은 드물다', async () => {
    const { BALANCE } = await import('../src/content/balance');
    const prev = BALANCE.calamityChance;
    BALANCE.calamityChance = 1;
    try {
      const counts: Record<string, number> = {};
      for (let seed = 1; seed <= 600; seed++) {
        const s = newLife(seed);
        expect(s.contractor).toEqual({ kind: 'calamity', grade: 6 });
        runToEnd(s, (c, st) => c[(st.seen.length * 7 + seed) % c.length].index);
        counts[s.ending!] = (counts[s.ending!] ?? 0) + 1;
        expect(s.seen).toContain('x_first_hunger');
        // 정산의 날까지 가지 않는다: 장년기의 x_breaking에서, 아니면 그 전에 그릇이 비워져(삼켜진 자) 끝난다
        // (봉인 징조가 겹친 드문 생은 그 전에 '봉인이 된 자'로 끝날 수 있다)
        expect(['devoured', 'rampage', 'calamity_seal', 'calamity_end', 'conquest', 'savior']).toContain(s.ending);
      }
      expect(counts.settlement ?? 0).toBe(0);
      const ruled = (counts.calamity_seal ?? 0) + (counts.calamity_end ?? 0) + (counts.conquest ?? 0);
      expect(ruled).toBeGreaterThan(0);
      expect(ruled).toBeLessThan(600 * 0.35);
      console.log('종언 결말 분포', counts);
    } finally {
      BALANCE.calamityChance = prev;
    }
  }, 30000);
});

describe('천 년 전 (비밀 이름 하이델)', () => {
  it('그 이름으로 태어나면 종언과 함께 천 년 전을 살고, 그 시대 사건만 겪고, 세 결말 중 하나로 끝난다', () => {
    const counts: Record<string, number> = {};
    for (let seed = 1; seed <= 400; seed++) {
      const s = newLife(seed, '하이델');
      expect(s.contractor).toEqual({ kind: 'calamity', grade: 6 });
      expect(s.flags).toContain('era_ancient');
      runToEnd(s, (c, st) => c[(st.seen.length * 5 + seed) % c.length].index);
      counts[s.ending!] = (counts[s.ending!] ?? 0) + 1;
      expect(s.seen.every((id) => id.startsWith('an_'))).toBe(true);
      expect(['ancient_first', 'ancient_well', 'ancient_ruin']).toContain(s.ending);
      expect(s.age).toBeLessThanOrEqual(34);
    }
    for (const e of ['ancient_first', 'ancient_well', 'ancient_ruin']) expect(counts[e] ?? 0).toBeGreaterThan(0);
    // 다른 이름은 지금의 하이델에서 태어나고, 천 년 전 사건은 나오지 않는다
    const now = newLife(1, '하이델가');
    runToEnd(now, (c) => c[0].index);
    expect(now.seen.some((id) => id.startsWith('an_'))).toBe(false);
  }, 30000);
});

describe('왕의 생 (비밀 이름 아델리크)', () => {
  it('그 이름으로 태어나면 국왕의 셋째로 왕좌에 오르고, 그 시대 사건만 겪고, 세 결말 중 하나로 끝난다', () => {
    const counts: Record<string, number> = {};
    for (let seed = 1; seed <= 400; seed++) {
      const s = newLife(seed, '아델리크');
      expect(s.flags).toContain('era_royal');
      expect(s.district).toBe('gilded');
      runToEnd(s, (c, st) => c[(st.seen.length * 7 + seed) % c.length].index);
      counts[s.ending!] = (counts[s.ending!] ?? 0) + 1;
      expect(s.seen.every((id) => id.startsWith('ry_'))).toBe(true);
      expect(['royal_seal', 'royal_last', 'royal_tower']).toContain(s.ending);
      expect(s.age).toBeLessThanOrEqual(54);
    }
    for (const e of ['royal_seal', 'royal_last', 'royal_tower']) expect(counts[e] ?? 0).toBeGreaterThan(0);
    console.log('왕의 결말 분포', counts);
    // 천 년 전의 결말을 기억한다: 대관식 뒤 목소리가 그 생을 알아본다
    const echo = newLife(3, '아델리크', { world: ['world_kaldeon'] });
    runToEnd(echo, (c) => c[0].index);
    expect(echo.seen).toContain('ry_echo_kaldeon');
    // 다른 이름은 지금의 하이델에서 태어나고, 왕의 생 사건은 나오지 않는다
    const now = newLife(1, '아델리크가');
    runToEnd(now, (c) => c[0].index);
    expect(now.seen.some((id) => id.startsWith('ry_'))).toBe(false);
  }, 30000);
});

describe('리세트의 생 (비밀 이름 리세트)', () => {
  it('그 이름으로 태어나면 백 년 전 우물에서 도플갱어와 함께 태어나고, 그 시대 사건만 겪고, 세 결말 중 하나로 끝난다', () => {
    const counts: Record<string, number> = {};
    for (let seed = 1; seed <= 400; seed++) {
      const s = newLife(seed, '리세트');
      expect(s.flags).toContain('era_risette');
      expect(s.district).toBe('well');
      expect(s.contractor.kind).toBe('mirror');
      runToEnd(s, (c, st) => c[(st.seen.length * 7 + seed) % c.length].index);
      counts[s.ending!] = (counts[s.ending!] ?? 0) + 1;
      expect(s.seen.every((id) => id.startsWith('rs_'))).toBe(true);
      expect(['risette_swap', 'risette_empty', 'risette_hanged']).toContain(s.ending);
    }
    for (const e of ['risette_swap', 'risette_empty', 'risette_hanged']) expect(counts[e] ?? 0).toBeGreaterThan(0);
    console.log('리세트의 결말 분포', counts);
    // 다른 이름은 지금의 하이델에서 태어나고, 리세트의 생 사건은 나오지 않는다
    const now = newLife(1, '리세트가');
    runToEnd(now, (c) => c[0].index);
    expect(now.seen.some((id) => id.startsWith('rs_'))).toBe(false);
  }, 30000);
});

describe('돌아온 그림자 · 관계 기록 · 업적', () => {
  it('버려진 계약에서 무색을 벗어나면 계약체가 돌아오고, 손을 내밀면 계약이 되살아난다', () => {
    const s = newLife(11);
    s.stageIndex = 2;
    s.age = 20;
    s.flags.push('abandoned');
    s.titles = ['colorless'];
    s.traits.cold = 90; // 무색(모든 성향 50 미만)에서 벗어남
    for (let i = 0; i < 40 && !s.seen.includes('x_shadow_returns'); i++) {
      const r = step(s);
      if (r === 'ending') break;
      if (r === 'choice' && s.awaiting !== 'x_shadow_returns') choose(s, visibleChoices(s)[0].index);
    }
    expect(s.flags).toContain('color_returned');
    expect(s.awaiting).toBe('x_shadow_returns');
    choose(s, visibleChoices(s).find((c) => c.text.includes('손을 내민다'))!.index);
    expect(s.flags).not.toContain('abandoned');
    expect(s.flags).toContain('shadow_returned');
  });

  it('관계 기록은 나이 순서이고 처음 값에서 시작한다', () => {
    const s = runToEnd(newLife(21), (c) => c[0].index);
    const h = s.bondHistory!;
    expect(h[0]).toEqual([0, 15, 0]);
    for (let i = 1; i < h.length; i++) expect(h[i][0]).toBeGreaterThan(h[i - 1][0]);
  });

  it('업적: 생애를 기록하면 처음 얻은 업적이 붙고, 두 번째에는 다시 붙지 않는다', async () => {
    const { ACHIEVEMENTS } = await import('../src/content/achievements');
    const ctx = (s: ReturnType<typeof newLife>) => ({ s, endingsSeen: [], contractorsMet: [], lineageDepth: 3, eventsSeen: [], dailyStreak: 0 });
    const s = runToEnd(newLife(31), (c) => c[0].index);
    const got = ACHIEVEMENTS.filter((a) => a.test(ctx(s))).map((a) => a.id);
    expect(got).toContain('first_ledger');
    expect(got).toContain('three_gen');
  });
});

describe('이름이 지워진 생', () => {
  it('"{name}의 이름"을 문맥에 맞게 바꾸고, 서술격 조사도 받침을 따른다', () => {
    const s = newLife(1);
    s.flags.push('name_erased');
    expect(fill(s, '마침내 명부에 {name}의 이름이 올랐다.')).toBe('마침내 명부에 지워진 이름이 올랐다.');
    expect(fill(s, '사람들이 {name}의 이름을 연호했다.')).toBe('사람들이 이름 없는 자를 연호했다.');
    expect(josa('카샤', '이었')).toBe('카샤였');
    expect(josa('엘린', '이라는')).toBe('엘린이라는');
  });
});

describe('dailyStreak', () => {
  it('오늘·어제부터 끊길 때까지 센다 (달이 바뀌어도)', async () => {
    const { dailyStreak } = await import('../src/ui/storage');
    const days = new Set(['2026-11-29', '2026-11-30', '2026-12-01', '2026-12-03']);
    expect(dailyStreak(days, '2026-12-01')).toBe(3); // 오늘 포함
    expect(dailyStreak(days, '2026-12-02')).toBe(3); // 오늘 아직 안 함: 어제까지
    expect(dailyStreak(days, '2026-12-03')).toBe(1);
    expect(dailyStreak(days, '2026-12-05')).toBe(0);
  });
});
