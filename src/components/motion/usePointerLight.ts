'use client';

import { useEffect, useRef, useState } from 'react';

const QUERY_HOVER = '(hover: hover) and (pointer: fine)';
const QUERY_REDUCED = '(prefers-reduced-motion: reduce)';

/** True while the device has a fine pointer and motion is allowed; live. */
function usePointerMotionAllowed() {
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    const hover = window.matchMedia(QUERY_HOVER);
    const reduced = window.matchMedia(QUERY_REDUCED);
    const update = () => setAllowed(hover.matches && !reduced.matches);
    update();
    hover.addEventListener('change', update);
    reduced.addEventListener('change', update);
    return () => {
      hover.removeEventListener('change', update);
      reduced.removeEventListener('change', update);
    };
  }, []);
  return allowed;
}

interface PointerLightOptions {
  /**
   * Which element receives pointer events. `parent` lets a decorative,
   * pointer-events:none layer follow the pointer over its container.
   */
  listenOn?: 'self' | 'parent' | 'section';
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
  const allowed = usePointerMotionAllowed();

  useEffect(() => {
    const el = ref.current;
    if (!el || !allowed) return;
    const target =
      listenOn === 'parent'
        ? el.parentElement
        : listenOn === 'section'
          ? (el.closest('section') ?? el.parentElement)
          : el;
    if (!target) return;

    let frame = 0;
    let lastX = 0;
    let lastY = 0;

    const paint = () => {
      frame = 0;
      // Read every rect before writing styles, so no write forces a recalc.
      const rect = el.getBoundingClientRect();
      // Parallax is normalised across the listening surface, so a layer that
      // listens on its whole section never overshoots.
      const box = listenOn === 'section' && target ? target.getBoundingClientRect() : rect;
      const x = lastX - rect.left;
      const y = lastY - rect.top;
      const nx = (lastX - box.left) / box.width;
      const ny = (lastY - box.top) / box.height;
      el.style.setProperty('--mx', `${x.toFixed(1)}px`);
      el.style.setProperty('--my', `${y.toFixed(1)}px`);
      el.style.setProperty('--px', (nx * 2 - 1).toFixed(3));
      el.style.setProperty('--py', (ny * 2 - 1).toFixed(3));
    };

    const onMove = (e: PointerEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      el.dataset.pointer = 'on';
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const onLeave = () => {
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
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
      onLeave();
    };
  }, [listenOn, allowed]);

  return ref;
}
