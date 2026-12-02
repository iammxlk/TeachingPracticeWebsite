/**
 * Pure maths for the 8-bit pixel field behind the site: a low-resolution light
 * field quantised to four levels with a 4x4 Bayer dither, as an 8-bit console
 * would draw a glow. The canvas component only paints what these return.
 */

export const PIXEL_CELL = 12;

/** Tone index into the palette: 0 sky, 1 cobalt, 2 gold. */
export type PixelTone = 0 | 1 | 2;

/** Palette per theme as "r,g,b", indexed by PixelTone. */
export const PIXEL_TONES = {
  light: ['52,152,240', '22,82,184', '240,180,41'],
  dark: ['52,152,240', '61,125,224', '240,180,41'],
} as const;

/** Alpha per dither level. Under the content column the light stays faint
 *  enough that ink-3 secondary text keeps 4.5:1 on the canvas. */
export const STATIC_ALPHA = {
  light: { open: [0, 0.08, 0.15, 0.24], content: [0, 0.02, 0.035, 0.05] },
  dark: { open: [0, 0.1, 0.18, 0.3], content: [0, 0.06, 0.1, 0.16] },
} as const;

/** Alpha per level for pixels lit by the pointer, a tap or a twinkle. */
export const LIT_ALPHA = { light: [0, 0.16, 0.3, 0.46], dark: [0, 0.22, 0.38, 0.56] } as const;

export const BAYER_4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
] as const;

/** Half the content column (max-w-7xl minus its gutters), in CSS pixels. */
export const CONTENT_HALF = 616;

interface Source {
  x: number;
  y: number;
  rx: number;
  ry: number;
  strength: number;
  tone: PixelTone;
}

export interface PixelFieldMap {
  cols: number;
  rows: number;
  level: Uint8Array;
  tone: Uint8Array;
  /** 1 where the cell sits under the content column, so it must stay faint. */
  underContent: Uint8Array;
}

function sources(w: number, h: number): Source[] {
  return [
    // Light rises from the ground at both lower corners, like the facade steps
    { x: 0.02 * w, y: 1.04 * h, rx: Math.max(0.42 * w, 260), ry: 0.62 * h, strength: 1, tone: 1 },
    { x: 0.98 * w, y: 1.04 * h, rx: Math.max(0.32 * w, 220), ry: 0.5 * h, strength: 0.95, tone: 2 },
    // A small sky wash under the header on the left
    { x: 0.06 * w, y: -0.04 * h, rx: Math.max(0.26 * w, 180), ry: 0.28 * h, strength: 0.7, tone: 0 },
  ];
}

/** Dithered level (0–3) for an intensity 0–1 at a cell. */
export function ditherLevel(intensity: number, col: number, row: number): number {
  const v = Math.min(Math.max(intensity, 0), 1) * 3;
  const base = Math.floor(v);
  const threshold = (BAYER_4[row & 3][col & 3] + 0.5) / 16;
  return Math.min(3, base + (v - base > threshold ? 1 : 0));
}

export function computePixelField(width: number, height: number, cell = PIXEL_CELL): PixelFieldMap {
  const cols = Math.ceil(width / cell);
  const rows = Math.ceil(height / cell);
  const level = new Uint8Array(cols * rows);
  const tone = new Uint8Array(cols * rows);
  const underContent = new Uint8Array(cols * rows);
  const srcs = sources(width, height);
  const mid = width / 2;

  for (let r = 0; r < rows; r++) {
    const y = (r + 0.5) * cell;
    for (let c = 0; c < cols; c++) {
      const x = (c + 0.5) * cell;
      let best = 0;
      let bestTone: PixelTone = 0;
      for (const s of srcs) {
        const d = Math.hypot((x - s.x) / s.rx, (y - s.y) / s.ry);
        // Ease the fall-off so the glow holds near the corner, then drops
        const i = Math.max(0, 1 - d) ** 1.6 * s.strength;
        if (i > best) {
          best = i;
          bestTone = s.tone;
        }
      }
      const idx = r * cols + c;
      level[idx] = ditherLevel(best, c, r);
      tone[idx] = bestTone;
      underContent[idx] = Math.abs(x - mid) < CONTENT_HALF ? 1 : 0;
    }
  }
  return { cols, rows, level, tone, underContent };
}

/** Cells on the straight line between two cells (Bresenham), inclusive. */
export function cellLine(c0: number, r0: number, c1: number, r1: number): Array<[number, number]> {
  const out: Array<[number, number]> = [];
  let x = c0;
  let y = r0;
  const dx = Math.abs(c1 - c0);
  const dy = -Math.abs(r1 - r0);
  const sx = c0 < c1 ? 1 : -1;
  const sy = r0 < r1 ? 1 : -1;
  let err = dx + dy;
  for (let guard = 0; guard < 512; guard++) {
    out.push([x, y]);
    if (x === c1 && y === r1) break;
    const e2 = 2 * err;
    if (e2 >= dy) {
      err += dy;
      x += sx;
    }
    if (e2 <= dx) {
      err += dx;
      y += sy;
    }
  }
  return out;
}

/** Cells on the square ring at Chebyshev distance `radius` around a cell. */
export function squareRing(col: number, row: number, radius: number): Array<[number, number]> {
  if (radius === 0) return [[col, row]];
  const out: Array<[number, number]> = [];
  for (let d = -radius; d <= radius; d++) {
    out.push([col + d, row - radius], [col + d, row + radius]);
    if (d !== -radius && d !== radius) out.push([col - radius, row + d], [col + radius, row + d]);
  }
  return out;
}

/** Gold reads weaker than blue on the light canvas, so it gets more alpha in
 *  the open gutters and on lit pixels (never under the content column). */
export const TONE_GAIN = { light: [1, 1, 1.7], dark: [1, 1, 1.1] } as const;
