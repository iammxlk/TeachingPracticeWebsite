'use client';

import { useEffect, useRef, useState } from 'react';
import { countAt, countBetween } from '@/lib/motion';

interface CountUpProps {
  value: number;
  durationMs?: number;
  className?: string;
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * A tabular number that counts toward its value.
 * - Server render and no-JS show the final value.
 * - Below the fold, it counts up from 0 the first time it scrolls into view.
 * - When `value` changes (e.g. a semester filter), it counts from the old
 *   value to the new one.
 * - Already on screen at first load, it does not replay, so nothing flashes.
 */
export function CountUp({ value, durationMs = 700, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  const shownRef = useRef(value);
  const frame = useRef(0);
  const mounted = useRef(false);

  const run = (from: number, to: number) => {
    cancelAnimationFrame(frame.current);
    if (from === to || prefersReducedMotion()) {
      shownRef.current = to;
      setShown(to);
      return;
    }
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const next = from === 0 ? countAt(to, t) : countBetween(from, to, t);
      shownRef.current = next;
      setShown(next);
      if (t < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };

  // First mount: count up from 0 only if the number starts off screen.
  useEffect(() => {
    const el = ref.current;
    mounted.current = true;
    if (!el || prefersReducedMotion()) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return;

    shownRef.current = 0;
    setShown(0);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        run(0, value);
      }
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
    // Mount-only: later changes are handled below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Value changes after mount: count from what is on screen now.
  const lastValue = useRef(value);
  useEffect(() => {
    if (!mounted.current || lastValue.current === value) return;
    lastValue.current = value;
    run(shownRef.current, value);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  // Printing never scrolls, so a number still waiting off screen would print 0.
  const latest = useRef(value);
  latest.current = value;
  useEffect(() => {
    const settle = () => {
      cancelAnimationFrame(frame.current);
      shownRef.current = latest.current;
      setShown(latest.current);
    };
    window.addEventListener('beforeprint', settle);
    return () => {
      window.removeEventListener('beforeprint', settle);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ''}`}>
      {shown}
    </span>
  );
}
