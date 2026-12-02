'use client';

import { useEffect, useRef } from 'react';
import {
  LIT_ALPHA,
  PIXEL_CELL,
  PIXEL_TONES as TONES,
  STATIC_ALPHA,
  TONE_GAIN,
  cellLine,
  computePixelField,
  squareRing,
  type PixelFieldMap,
} from '@/lib/pixel-field';

const MAX_SPRITES = 420;
const TWINKLE_MS = 700;

interface Sprite {
  seq: readonly number[];
  step: number;
  start: number;
  tone: number;
  shown: number;
}

/**
 * Site-wide 8-bit light field. The corner glows are drawn as dithered pixels,
 * a few pixels twinkle in the glow, the pointer lights a short trail and a tap
 * sends out a square ripple. With reduced motion only the still field draws.
 */
export function PixelField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let map: PixelFieldMap = computePixelField(1, 1);
    let dark = root.classList.contains('dark');
    const sprites = new Map<number, Sprite>();
    let frame = 0;
    let twinkle = 0;
    let last: [number, number] | null = null;

    const theme = () => (dark ? 'dark' : 'light');

    const paintCell = (idx: number) => {
      const c = idx % map.cols;
      const r = (idx - c) / map.cols;
      const x = c * PIXEL_CELL;
      const y = r * PIXEL_CELL;
      ctx.clearRect(x, y, PIXEL_CELL, PIXEL_CELL);
      const t = theme();
      const lvl = map.level[idx];
      if (lvl) {
        const open = !map.underContent[idx];
        const alpha = STATIC_ALPHA[t][open ? 'open' : 'content'][lvl] * (open ? TONE_GAIN[t][map.tone[idx]] : 1);
        ctx.fillStyle = `rgba(${TONES[t][map.tone[idx]]},${alpha})`;
        ctx.fillRect(x + 1, y + 1, PIXEL_CELL - 2, PIXEL_CELL - 2);
      }
      const s = sprites.get(idx);
      if (s && s.shown) {
        ctx.fillStyle = `rgba(${TONES[t][s.tone]},${Math.min(0.7, LIT_ALPHA[t][s.shown] * TONE_GAIN[t][s.tone])})`;
        ctx.fillRect(x + 1, y + 1, PIXEL_CELL - 2, PIXEL_CELL - 2);
      }
    };

    const paintAll = () => {
      ctx.clearRect(0, 0, map.cols * PIXEL_CELL, map.rows * PIXEL_CELL);
      for (let i = 0; i < map.level.length; i++) if (map.level[i] || sprites.has(i)) paintCell(i);
    };

    const setup = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      map = computePixelField(w, h);
      sprites.clear();
      last = null;
      paintAll();
    };

    const tick = (now: number) => {
      frame = 0;
      sprites.forEach((s, idx) => {
        const i = Math.floor((now - s.start) / s.step);
        const lvl = i < 0 ? 0 : i < s.seq.length ? s.seq[i] : -1;
        if (lvl === -1) {
          sprites.delete(idx);
          paintCell(idx);
        } else if (lvl !== s.shown) {
          s.shown = lvl;
          paintCell(idx);
        }
      });
      if (sprites.size) frame = requestAnimationFrame(tick);
    };

    const light = (c: number, r: number, seq: readonly number[], step: number, tone: number, delay = 0) => {
      if (c < 0 || r < 0 || c >= map.cols || r >= map.rows) return;
      if (sprites.size >= MAX_SPRITES) return;
      const idx = r * map.cols + c;
      const prev = sprites.get(idx);
      // Never dim a pixel that is already lit brighter
      if (prev && prev.shown > seq[0]) return;
      sprites.set(idx, { seq, step, start: performance.now() + delay, tone, shown: 0 });
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const toCell = (e: PointerEvent): [number, number] => [
      Math.floor(e.clientX / PIXEL_CELL),
      Math.floor(e.clientY / PIXEL_CELL),
    ];

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const [c, r] = toCell(e);
      if (last && last[0] === c && last[1] === r) return;
      const path = last ? cellLine(last[0], last[1], c, r) : [[c, r] as [number, number]];
      last = [c, r];
      for (const [pc, pr] of path.slice(-24)) light(pc, pr, [3, 2, 1], 110, 2);
      // A plus-shaped sprite: the head in gold, the arms in sky
      light(c - 1, r, [2, 1], 110, 0);
      light(c + 1, r, [2, 1], 110, 0);
      light(c, r - 1, [2, 1], 110, 0);
      light(c, r + 1, [2, 1], 110, 0);
    };

    const onLeave = () => {
      last = null;
    };

    const onDown = (e: PointerEvent) => {
      const [c, r] = toCell(e);
      for (let k = 0; k <= 4; k++) {
        const seq = k === 0 ? [3, 2, 1] : k < 3 ? [2, 1] : [1];
        for (const [rc, rr] of squareRing(c, r, k)) light(rc, rr, seq, 90, k % 2 ? 0 : 1, k * 55);
      }
    };

    const twinkleOnce = () => {
      const n = map.level.length;
      if (!n) return;
      // Prefer a pixel inside the glow; otherwise any pixel in the open gutters
      for (let tries = 0; tries < 8; tries++) {
        const idx = Math.floor(Math.random() * n);
        if (map.level[idx] || (tries > 5 && !map.underContent[idx])) {
          const c = idx % map.cols;
          light(c, (idx - c) / map.cols, [1, 2, 3, 2, 1], 170, map.tone[idx]);
          return;
        }
      }
    };

    const startMotion = () => {
      stopMotion();
      if (reduce.matches || document.hidden) return;
      window.addEventListener('pointermove', onMove, { passive: true });
      window.addEventListener('pointerdown', onDown, { passive: true });
      document.addEventListener('pointerleave', onLeave);
      twinkle = window.setInterval(twinkleOnce, TWINKLE_MS);
    };

    function stopMotion() {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerleave', onLeave);
      window.clearInterval(twinkle);
      cancelAnimationFrame(frame);
      frame = 0;
      if (sprites.size) {
        sprites.clear();
        paintAll();
      }
    }

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(setup, 150);
    };

    const themeObserver = new MutationObserver(() => {
      const next = root.classList.contains('dark');
      if (next !== dark) {
        dark = next;
        paintAll();
      }
    });

    setup();
    startMotion();
    root.classList.add('pixel-field');
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', startMotion);
    reduce.addEventListener('change', startMotion);
    themeObserver.observe(root, { attributes: true, attributeFilter: ['class'] });

    return () => {
      stopMotion();
      root.classList.remove('pixel-field');
      window.removeEventListener('resize', onResize);
      window.clearTimeout(resizeTimer);
      document.removeEventListener('visibilitychange', startMotion);
      reduce.removeEventListener('change', startMotion);
      themeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pixel-field-canvas pointer-events-none fixed left-0 top-0"
    />
  );
}
