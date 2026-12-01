/**
 * Single source for the CDTI Frosted-Tile palette. `globals.css` mirrors these
 * values as CSS variables; `tests/design-tokens.test.ts` guards their contrast.
 */
export type TokenName =
  | 'canvas'
  | 'ink'
  | 'ink-2'
  | 'ink-3'
  | 'accent'
  | 'gold-ink'
  | 'pane-solid'
  | 'navy'
  | 'cobalt'
  | 'sky'
  | 'ice'
  | 'gold';

export const TOKENS: Record<'light' | 'dark', Record<TokenName, string>> = {
  light: {
    canvas: '#F7F9FC',
    ink: '#0B1F44',
    'ink-2': '#334E73',
    'ink-3': '#526C8F',
    accent: '#1652B8',
    'gold-ink': '#8F6000',
    'pane-solid': '#FCFDFE',
    navy: '#0E2A5C',
    cobalt: '#1652B8',
    sky: '#3498F0',
    ice: '#DCEBFF',
    gold: '#F0B429',
  },
  dark: {
    canvas: '#071226',
    ink: '#F2F6FC',
    'ink-2': '#C2D4EE',
    'ink-3': '#93ACCD',
    accent: '#7CC0F8',
    'gold-ink': '#F6CF68',
    'pane-solid': '#0F2142',
    navy: '#0E2A5C',
    cobalt: '#1E5FCC',
    sky: '#3498F0',
    ice: '#1A3666',
    gold: '#F0B429',
  },
};

function channel(value: number): number {
  const c = value / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function relativeLuminance(hex: string): number {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** WCAG 2.x contrast ratio between two opaque hex colours. */
export function contrastRatio(fg: string, bg: string): number {
  const a = relativeLuminance(fg);
  const b = relativeLuminance(bg);
  const [hi, lo] = a > b ? [a, b] : [b, a];
  return (hi + 0.05) / (lo + 0.05);
}
