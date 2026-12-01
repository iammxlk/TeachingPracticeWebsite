/** Reading line the roadmap is measured against, as a share of viewport height. */
const READING_LINE = 0.6;

/**
 * How far the visitor has read through a roadmap (0..1), given the roadmap's
 * top edge relative to the viewport, its height, and the viewport height.
 */
export function scrollProgress(top: number, height: number, viewportHeight: number): number {
  if (height <= 0) return 0;
  const p = (viewportHeight * READING_LINE - top) / height;
  return Math.min(1, Math.max(0, p));
}

/** Evenly spaced milestone positions (0..1) along the track. */
export function milestonePositions(count: number): number[] {
  return Array.from({ length: count }, (_, i) => (i + 0.5) / count);
}

/** Digits of a year label, for the rolling numeral display. */
export function yearDigits(label: string): number[] {
  return [...label].filter((ch) => ch >= '0' && ch <= '9').map(Number);
}
