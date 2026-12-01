import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const read = (rel: string) => readFileSync(path.resolve(__dirname, '..', rel), 'utf-8');
const css = read('src/app/globals.css');

/** Bodies of every `@media <query> { ... }` block, brace-matched. */
function mediaBlocks(query: string): string {
  const out: string[] = [];
  let from = 0;
  for (;;) {
    const at = css.indexOf(`@media ${query}`, from);
    if (at < 0) break;
    let i = css.indexOf('{', at) + 1;
    let depth = 1;
    const start = i;
    for (; i < css.length && depth; i++) {
      if (css[i] === '{') depth++;
      else if (css[i] === '}') depth--;
    }
    out.push(css.slice(start, i - 1));
    from = i;
  }
  return out.join('\n');
}

describe('print keeps the history roadmap correct', () => {
  it('passes the real digit to every reel, independent of lit state', () => {
    expect(read('src/components/HistoryRoadmap.tsx')).toMatch(/'--d': d/);
  });

  it('print CSS rolls every year reel to its real digit and settles the fill', () => {
    const print = mediaBlocks('print');
    expect(print).toMatch(/\.roadmap-digit-reel[^}]*var\(--d[,)]/);
    expect(print).toMatch(/\.roadmap-fill[^}]*transform:\s*none/);
    expect(print).toMatch(/\.roadmap-orb[^}]*display:\s*none/);
  });
});

describe('reduced motion shows staggered content at once', () => {
  it('removes delayed entrance animations entirely', () => {
    const reduced = mediaBlocks('(prefers-reduced-motion: reduce)');
    for (const sel of ['.flip-grid > *', '.route-enter', '.facade-tiles .glass-tile', '.line-rise']) {
      expect(reduced).toContain(sel);
    }
    expect(reduced).toMatch(/animation:\s*none\s*!important/);
  });
});

describe('phones', () => {
  it('the unrevealed stamp stays small enough to sit inside its card', () => {
    expect(css).not.toMatch(/data-reveal="stamp"\]:not\(\[data-shown\]\)\s*\{\s*transform:\s*scale\(2\)/);
  });

  it('the portrait float only runs on large hovering screens', () => {
    const big = mediaBlocks('(hover: hover) and (min-width: 1024px)');
    expect(big).toContain('.float-soft');
  });
});
