import { describe, expect, it } from 'vitest';
import { buildStaircase, type TileCell } from '@/lib/tile-pattern';

const filledCount = (row: TileCell[]) => row.filter((c) => c.filled).length;

describe('buildStaircase', () => {
  it('returns 5 rows for hero and 3 rows for banner', () => {
    expect(buildStaircase('hero', 12)).toHaveLength(5);
    expect(buildStaircase('banner', 12)).toHaveLength(3);
  });

  const CASES = [
    ['hero', 12],
    ['hero', 6],
    ['banner', 24],
    ['banner', 12],
    ['banner', 6],
  ] as const;

  for (const [variant, cols] of CASES) {
      it(`${variant}/${cols}: every row has ${cols} cells and the bottom row is full`, () => {
        const grid = buildStaircase(variant, cols);
        for (const row of grid) expect(row).toHaveLength(cols);
        expect(filledCount(grid[grid.length - 1])).toBe(cols);
      });

      it(`${variant}/${cols}: filled count never shrinks from top to bottom`, () => {
        const counts = buildStaircase(variant, cols).map(filledCount);
        for (let i = 1; i < counts.length; i++) {
          expect(counts[i]).toBeGreaterThanOrEqual(counts[i - 1]);
        }
      });

      it(`${variant}/${cols}: columns are solid from the bottom up (no floating tiles)`, () => {
        const grid = buildStaircase(variant, cols);
        for (let c = 0; c < cols; c++) {
          let seenFilled = false;
          for (let r = 0; r < grid.length; r++) {
            if (grid[r][c].filled) seenFilled = true;
            else expect(seenFilled).toBe(false);
          }
        }
      });
  }

  it('hero/12 leaves the upper-right quadrant open', () => {
    const grid = buildStaircase('hero', 12);
    for (const r of [0, 1]) {
      for (let c = 8; c < 12; c++) expect(grid[r][c].filled).toBe(false);
    }
  });

  it('hero/12 rises from both lower corners (edges taller than the middle)', () => {
    const grid = buildStaircase('hero', 12);
    const height = (c: number) => grid.filter((row) => row[c].filled).length;
    expect(height(0)).toBeGreaterThan(height(6));
    expect(height(11)).toBeGreaterThan(height(6));
  });

  it('gold tints only appear in the right third, cobalt only in cols 2-5 (12 cols)', () => {
    for (const variant of ['hero', 'banner'] as const) {
      buildStaircase(variant, 12).forEach((row) =>
        row.forEach((cell, c) => {
          if (cell.tint === 'gold') expect(c).toBeGreaterThanOrEqual(8);
          if (cell.tint === 'cobalt') {
            expect(c).toBeGreaterThanOrEqual(2);
            expect(c).toBeLessThanOrEqual(5);
          }
        }),
      );
    }
  });

  it('banner/24 keeps zones proportional: gold in the right third, cobalt in cols 4-11', () => {
    buildStaircase('banner', 24).forEach((row) =>
      row.forEach((cell, c) => {
        if (cell.tint === 'gold') expect(c).toBeGreaterThanOrEqual(16);
        if (cell.tint === 'cobalt') {
          expect(c).toBeGreaterThanOrEqual(4);
          expect(c).toBeLessThanOrEqual(11);
        }
      }),
    );
  });

  it('empty cells carry the clear tint', () => {
    buildStaircase('hero', 12).flat().forEach((cell) => {
      if (!cell.filled) expect(cell.tint).toBe('clear');
    });
  });

  it('caps the 6-column hero at 18 blurred tiles for mobile performance', () => {
    expect(buildStaircase('hero', 6).flat().filter((c) => c.filled).length).toBeLessThanOrEqual(18);
  });
});
