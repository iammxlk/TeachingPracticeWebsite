import { describe, expect, it } from 'vitest';
import {
  BAYER_4,
  PIXEL_CELL,
  cellLine,
  computePixelField,
  ditherLevel,
  squareRing,
  PIXEL_TONES,
  STATIC_ALPHA,
} from '@/lib/pixel-field';
import { TOKENS, contrastRatio } from '@/lib/design-tokens';

describe('ditherLevel', () => {
  it('maps the ends of the range to 0 and 3', () => {
    for (let r = 0; r < 4; r++)
      for (let c = 0; c < 4; c++) {
        expect(ditherLevel(0, c, r)).toBe(0);
        expect(ditherLevel(1, c, r)).toBe(3);
      }
  });

  it('mixes two neighbouring levels across a 4x4 tile in proportion', () => {
    // 0.5 intensity -> v = 1.5: half the tile at level 1, half at level 2
    const counts = [0, 0, 0, 0];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) counts[ditherLevel(0.5, c, r)]++;
    expect(counts[1]).toBe(8);
    expect(counts[2]).toBe(8);
  });

  it('uses every Bayer threshold exactly once', () => {
    expect(new Set(BAYER_4.flat()).size).toBe(16);
  });
});

describe('computePixelField', () => {
  const w = 1440;
  const h = 900;
  const map = computePixelField(w, h);
  const at = (x: number, y: number) => {
    const c = Math.floor(x / PIXEL_CELL);
    const r = Math.floor(y / PIXEL_CELL);
    return map.level[r * map.cols + c];
  };

  it('covers the viewport', () => {
    expect(map.cols).toBe(Math.ceil(w / PIXEL_CELL));
    expect(map.rows).toBe(Math.ceil(h / PIXEL_CELL));
  });

  it('glows at the lower corners and stays dark in the middle', () => {
    expect(at(6, h - 6)).toBeGreaterThanOrEqual(2);
    expect(at(w - 6, h - 6)).toBeGreaterThanOrEqual(2);
    expect(at(w / 2, h / 2)).toBe(0);
  });

  it('marks the content column so it can stay faint', () => {
    expect(map.underContent[Math.floor(h / 2 / PIXEL_CELL) * map.cols + Math.floor(map.cols / 2)]).toBe(1);
    expect(map.underContent[0]).toBe(0);
  });

  it('gives the lower-right corner the gold tone', () => {
    const r = map.rows - 1;
    expect(map.tone[r * map.cols + map.cols - 1]).toBe(2);
  });
});

describe('cellLine', () => {
  it('joins two cells with no gaps', () => {
    const line = cellLine(0, 0, 5, 2);
    expect(line[0]).toEqual([0, 0]);
    expect(line[line.length - 1]).toEqual([5, 2]);
    for (let i = 1; i < line.length; i++) {
      expect(Math.abs(line[i][0] - line[i - 1][0])).toBeLessThanOrEqual(1);
      expect(Math.abs(line[i][1] - line[i - 1][1])).toBeLessThanOrEqual(1);
    }
  });
});

describe('squareRing', () => {
  it('returns the 8k cells of a square ring', () => {
    expect(squareRing(10, 10, 0)).toEqual([[10, 10]]);
    for (const k of [1, 2, 3]) {
      const ring = squareRing(10, 10, k);
      expect(ring).toHaveLength(8 * k);
      expect(new Set(ring.map(([c, r]) => `${c},${r}`)).size).toBe(8 * k);
      for (const [c, r] of ring) expect(Math.max(Math.abs(c - 10), Math.abs(r - 10))).toBe(k);
    }
  });
});

describe('pixel field contrast', () => {
  const blend = (base: string, rgb: string, a: number) => {
    const b = base.replace('#', '').match(/../g)!.map((x) => parseInt(x, 16));
    const t = rgb.split(',').map(Number);
    return (
      '#' +
      b.map((v, i) => Math.round(v * (1 - a) + t[i] * a).toString(16).padStart(2, '0')).join('')
    );
  };

  it('keeps ink-3 at 4.5:1 over the brightest pixel under the content column', () => {
    for (const theme of ['light', 'dark'] as const) {
      const max = STATIC_ALPHA[theme].content[3];
      for (const tone of PIXEL_TONES[theme]) {
        const bg = blend(TOKENS[theme].canvas, tone, max);
        expect(contrastRatio(TOKENS[theme]['ink-3'], bg)).toBeGreaterThanOrEqual(4.5);
      }
    }
  });
});
