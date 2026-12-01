import { describe, expect, it } from 'vitest';
import { TOKENS, contrastRatio } from '@/lib/design-tokens';

const READING_TOKENS = ['ink', 'ink-2', 'ink-3', 'accent', 'gold-ink'] as const;

describe('contrastRatio', () => {
  it('returns 21 for black on white', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 1);
  });

  it('is symmetric in its arguments', () => {
    expect(contrastRatio('#1652B8', '#F7F9FC')).toBeCloseTo(
      contrastRatio('#F7F9FC', '#1652B8'),
      6,
    );
  });
});

describe('TOKENS', () => {
  it('pins the CDTI royal navy', () => {
    expect(TOKENS.light.navy).toBe('#0E2A5C');
  });

  for (const theme of ['light', 'dark'] as const) {
    for (const token of READING_TOKENS) {
      it(`${theme} ${token} reads at >= 4.5:1 on the solid pane`, () => {
        const ratio = contrastRatio(TOKENS[theme][token], TOKENS[theme]['pane-solid']);
        expect(ratio).toBeGreaterThanOrEqual(4.5);
      });
    }
  }

  it('keeps white labels on the navy action at >= 4.5:1', () => {
    expect(contrastRatio('#FFFFFF', TOKENS.light.navy)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#FFFFFF', TOKENS.dark.cobalt)).toBeGreaterThanOrEqual(4.5);
  });
});
