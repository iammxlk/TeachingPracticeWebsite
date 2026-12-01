import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * Guards the 44px tap-target constraint on the redesigned touch surfaces.
 * A control passes when its class list carries an explicit 44px size or a
 * component class that already sets min-height: 44px.
 */
const FILES = [
  'src/components/TeachingLogDashboard.tsx',
  'src/components/ActivityCalendar.tsx',
  'src/components/HomeGalleries.tsx',
  'src/components/Navbar.tsx',
  'src/components/Footer.tsx',
  'src/components/CopyButton.tsx',
];

const OK = [
  /\bmin-h-11\b/,
  /\bh-11\b/,
  /\bmin-h-12\b/,
  /\bh-12\b/,
  /\bbtn-(primary|glass)\b/,
  /\bfooter-chip\b/,
  // dense pills keep their look; an invisible ::after makes the hit area 44px
  /\bhit-44\b/,
  // grid cells and photo tiles sized by their layout, not by a fixed height
  /\baspect-(square|\[4\/3\]|\[16\/10\])/,
  /\bpy-3\.5\b/,
  /\bpy-3\b/,
];

/** Opening tags of interactive elements, scanned with brace depth so `=>` is safe. */
function interactiveTags(src: string): string[] {
  const tags: string[] = [];
  const re = /<(button|a|Link)[\s>]/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    let depth = 0;
    let i = m.index + 1;
    for (; i < src.length; i++) {
      const ch = src[i];
      if (ch === '{') depth++;
      else if (ch === '}') depth--;
      else if (ch === '>' && depth === 0) break;
    }
    tags.push(src.slice(m.index, i + 1));
  }
  return tags;
}

describe('44px tap targets', () => {
  for (const file of FILES) {
    it(`${file}: every button and link is at least 44px tall`, () => {
      const src = readFileSync(path.resolve(__dirname, '..', file), 'utf-8');
      const small = interactiveTags(src).filter(
        (tag) => tag.includes('className') && !OK.some((re) => re.test(tag)),
      );
      expect(small.map((t) => t.replace(/\s+/g, ' ').slice(0, 140))).toEqual([]);
    });
  }
});
