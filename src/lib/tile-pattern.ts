export type TileTint = 'clear' | 'sky' | 'cobalt' | 'gold';
export type TileCell = { filled: boolean; tint: TileTint };
export type FacadeVariant = 'hero' | 'banner';

export type FacadeColumns = 24 | 12 | 6;

/**
 * Column heights (counted from the bottom) for each facade. The profile steps
 * up from both lower corners and dips in the middle; the hero keeps its upper
 * right open so the portrait and white space can breathe. Banners use a denser
 * 24-column grid so their tiles stay square inside a short band.
 */
const PROFILES: Record<FacadeVariant, Partial<Record<FacadeColumns, number[]>>> = {
  hero: {
    12: [4, 4, 3, 3, 2, 2, 1, 1, 1, 2, 3, 3],
    6: [4, 3, 2, 1, 2, 3],
  },
  banner: {
    24: [3, 3, 3, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3],
    12: [3, 2, 2, 1, 1, 1, 1, 1, 2, 2, 3, 3],
    6: [2, 1, 1, 1, 1, 2],
  },
};

const ROWS: Record<FacadeVariant, number> = { hero: 5, banner: 3 };

function tintFor(col: number, rowFromBottom: number, cols: FacadeColumns): TileTint {
  const unit = cols / 12; // maps 12-column zones onto narrower grids
  if (col >= 8 * unit && rowFromBottom < 2) return 'gold';
  if (col >= 2 * unit && col <= 5 * unit && rowFromBottom < 2) return 'cobalt';
  if (col < 2 * unit && rowFromBottom < 1) return 'sky';
  return 'clear';
}

/** Rows are returned top to bottom. */
export function buildStaircase(variant: FacadeVariant, cols: FacadeColumns): TileCell[][] {
  const rows = ROWS[variant];
  const heights = PROFILES[variant][cols];
  if (!heights) throw new Error(`No ${cols}-column profile for the ${variant} facade`);

  return Array.from({ length: rows }, (_, r) => {
    const rowFromBottom = rows - 1 - r;
    return heights.map((h, c) => {
      const filled = rowFromBottom < h;
      return { filled, tint: filled ? tintFor(c, rowFromBottom, cols) : 'clear' };
    });
  });
}

export type CourseCell = 'clear' | 'sky' | 'gold' | null;

/**
 * Phone-only course behind the hero portrait, top row first. Together with the
 * 6-column staircase it stays within the 18-tile blur budget for phones.
 */
export const PHONE_HERO_COURSE: CourseCell[][] = [
  [null, null, null, null, null, 'gold'],
  [null, null, null, null, 'clear', 'gold'],
];
