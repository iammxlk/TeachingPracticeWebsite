'use client';

import { useEffect } from 'react';

/**
 * Opts the page into entrance motion by adding `motion-ok` to <html> once
 * React is running and the visitor has not asked for reduced motion. Without
 * JS, or with reduced motion, every [data-reveal] element simply stays visible.
 */
export function MotionGate() {
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => document.documentElement.classList.toggle('motion-ok', !query.matches);
    apply();
    query.addEventListener('change', apply);
    return () => query.removeEventListener('change', apply);
  }, []);

  return null;
}
