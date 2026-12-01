'use client';

import { useEffect, useRef } from 'react';

interface PointerLightOptions {
  /**
   * Which element receives pointer events. `parent` lets a decorative,
   * pointer-events:none layer follow the pointer over its container.
   */
  listenOn?: 'self' | 'parent';
}

/**
 * Writes the pointer position onto the element as CSS custom properties:
 * `--mx` / `--my` in px (for a light that follows the cursor) and
 * `--px` / `--py` normalised to -1..1 (for parallax). Sets
 * `data-pointer="on"` while the pointer is inside. Does nothing on touch-only
 * devices or when the visitor asks for reduced motion.
 */
export function usePointerLight<T extends HTMLElement>({
  listenOn = 'self',
}: PointerLightOptions = {}) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const target = listenOn === 'parent' ? el.parentElement : el;
    if (!target) return;

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return;

    let frame = 0;
    let lastX = 0;
    let lastY = 0;

    const paint = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const x = lastX - rect.left;
      const y = lastY - rect.top;
      el.style.setProperty('--mx', `${x.toFixed(1)}px`);
      el.style.setProperty('--my', `${y.toFixed(1)}px`);
      el.style.setProperty('--px', ((x / rect.width) * 2 - 1).toFixed(3));
      el.style.setProperty('--py', ((y / rect.height) * 2 - 1).toFixed(3));
    };

    const onMove = (e: PointerEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      el.dataset.pointer = 'on';
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const onLeave = () => {
      delete el.dataset.pointer;
      el.style.setProperty('--px', '0');
      el.style.setProperty('--py', '0');
    };

    target.addEventListener('pointermove', onMove);
    target.addEventListener('pointerleave', onLeave);
    return () => {
      target.removeEventListener('pointermove', onMove);
      target.removeEventListener('pointerleave', onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [listenOn]);

  return ref;
}
