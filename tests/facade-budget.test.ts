import { describe, expect, it } from 'vitest';
import { PHONE_HERO_COURSE, buildStaircase } from '@/lib/tile-pattern';

describe('phone hero blur budget', () => {
  it('keeps staircase + phone course at or under 18 blurred tiles', () => {
    const staircase = buildStaircase('hero', 6).flat().filter((c) => c.filled).length;
    const course = PHONE_HERO_COURSE.flat().filter((c) => c !== null).length;
    expect(staircase + course).toBeLessThanOrEqual(18);
  });

  it('phone course rows are 6 columns wide', () => {
    for (const row of PHONE_HERO_COURSE) expect(row).toHaveLength(6);
  });
});
