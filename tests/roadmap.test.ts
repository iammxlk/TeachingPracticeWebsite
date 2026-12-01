import { describe, expect, it } from 'vitest';
import { milestonePositions, scrollProgress, yearDigits } from '@/lib/roadmap';

describe('scrollProgress', () => {
  it('is 0 before the roadmap reaches the reading line', () => {
    // reading line sits at 60% of an 800px viewport (480px)
    expect(scrollProgress(900, 1200, 800)).toBe(0);
  });

  it('is 1 once the whole roadmap has passed the reading line', () => {
    expect(scrollProgress(-900, 1200, 800)).toBe(1);
  });

  it('grows linearly in between', () => {
    expect(scrollProgress(480 - 600, 1200, 800)).toBeCloseTo(0.5, 5);
  });

  it('never divides by zero', () => {
    expect(scrollProgress(100, 0, 800)).toBe(0);
  });
});

describe('milestonePositions', () => {
  it('spaces three milestones evenly inside the track', () => {
    expect(milestonePositions(3)).toEqual([1 / 6, 3 / 6, 5 / 6]);
  });

  it('returns an empty list for no milestones', () => {
    expect(milestonePositions(0)).toEqual([]);
  });
});

describe('yearDigits', () => {
  it('splits a Buddhist-era year into its digits', () => {
    expect(yearDigits('2498')).toEqual([2, 4, 9, 8]);
  });

  it('ignores non-digit characters', () => {
    expect(yearDigits('พ.ศ. 2561')).toEqual([2, 5, 6, 1]);
  });
});
