export type TileTint = 'clear' | 'sky' | 'cobalt' | 'gold';
export type TileCell = { filled: boolean; tint: TileTint };
export type FacadeVariant = 'hero' | 'banner';

/**
 * Column heights (counted from the bottom) for each facade. The profile steps
 * up from both lower corners and dips in the middle; the hero keeps its upper
 * right open so the portrait and white space can breathe.
 */
const PROFILES: Record<FacadeVariant, Record<12 | 6, number[]>> = {
  hero: {
    12: [4, 4, 3, 3, 2, 2, 1, 1, 1, 2, 3, 3],
    6: [4, 3, 2, 1, 2, 3],
  },
  banner: {
    12: [3, 2, 2, 1, 1, 1, 1, 1, 2, 2, 3, 3],
    6: [2, 1, 1, 1, 1, 2],
  },
};

const ROWS: Record<FacadeVariant, number> = { hero: 5, banner: 3 };

function tintFor(col: number, rowFromBottom: number, cols: 12 | 6): TileTint {
  const unit = cols / 12; // maps 12-column zones onto narrower grids
  if (col >= 8 * unit && rowFromBottom < 2) return 'gold';
  if (col >= 2 * unit && col <= 5 * unit && rowFromBottom < 2) return 'cobalt';
  if (col < 2 * unit && rowFromBottom < 1) return 'sky';
  return 'clear';
}

/** Rows are returned top to bottom. */
export function buildStaircase(variant: FacadeVariant, cols: 12 | 6): TileCell[][] {
  const rows = ROWS[variant];
  const heights = PROFILES[variant][cols];

  return Array.from({ length: rows }, (_, r) => {
    const rowFromBottom = rows - 1 - r;
    return heights.map((h, c) => {
      const filled = rowFromBottom < h;
      return { filled, tint: filled ? tintFor(c, rowFromBottom, cols) : 'clear' };
    });
  });
}
