import { describe, expect, it } from 'vitest';
import { countAt, countBetween, easeOutExpo } from '@/lib/motion';

describe('easeOutExpo', () => {
  it('starts at 0 and ends at 1', () => {
    expect(easeOutExpo(0)).toBe(0);
    expect(easeOutExpo(1)).toBe(1);
  });

  it('is monotonic increasing across [0, 1]', () => {
    let prev = -Infinity;
    for (let i = 0; i <= 100; i++) {
      const v = easeOutExpo(i / 100);
      expect(v).toBeGreaterThanOrEqual(prev);
      prev = v;
    }
  });

  it('front-loads progress (ease-out)', () => {
    expect(easeOutExpo(0.25)).toBeGreaterThan(0.5);
  });

  it('clamps out-of-range input', () => {
    expect(easeOutExpo(-1)).toBe(0);
    expect(easeOutExpo(2)).toBe(1);
  });
});

describe('countAt', () => {
  it('lands exactly on the target at t = 1', () => {
    expect(countAt(48, 1)).toBe(48);
    expect(countAt(122, 1)).toBe(122);
  });

  it('starts at 0', () => {
    expect(countAt(48, 0)).toBe(0);
  });

  it('always returns integers inside [0, target]', () => {
    for (let i = 0; i <= 20; i++) {
      const v = countAt(7, i / 20);
      expect(Number.isInteger(v)).toBe(true);
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThanOrEqual(7);
    }
  });

  it('returns 0 for a zero target', () => {
    expect(countAt(0, 0.5)).toBe(0);
  });
});

describe('countBetween', () => {
  it('starts at from and lands on to', () => {
    expect(countBetween(70, 36, 0)).toBe(70);
    expect(countBetween(70, 36, 1)).toBe(36);
  });

  it('stays integer and between the two values when counting down', () => {
    for (let i = 0; i <= 20; i++) {
      const v = countBetween(70, 36, i / 20);
      expect(Number.isInteger(v)).toBe(true);
      expect(v).toBeGreaterThanOrEqual(36);
      expect(v).toBeLessThanOrEqual(70);
    }
  });
});
