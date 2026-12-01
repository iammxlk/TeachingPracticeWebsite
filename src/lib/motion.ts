/** Exponential ease-out matching the CSS `cubic-bezier(0.16, 1, 0.3, 1)` feel. */
export function easeOutExpo(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return 1 - 2 ** (-10 * t);
}

/** Integer value of a count-up toward `target` at progress `t` (0..1). */
export function countAt(target: number, t: number): number {
  if (target <= 0) return 0;
  return Math.min(target, Math.max(0, Math.round(target * easeOutExpo(t))));
}

/** Integer value of a count from `from` to `to` at progress `t` (0..1). */
export function countBetween(from: number, to: number, t: number): number {
  return Math.round(from + (to - from) * easeOutExpo(t));
}
