'use client';

import { useEffect, useRef, useState } from 'react';
import { createCountController, type CountController } from '@/lib/count-controller';

interface CountUpProps {
  value: number;
  durationMs?: number;
  className?: string;
}

/**
 * A tabular number that counts toward its value (logic in count-controller).
 * - Server render and no-JS show the final value.
 * - Below the fold, it counts up from 0 the first time it scrolls into view,
 *   always to the latest value even if it changed while off screen.
 * - When `value` changes after reveal, it counts from the old value.
 * - Already on screen at first load, it does not replay, so nothing flashes.
 * - Before printing it settles on the final value.
 */
export function CountUp({ value, durationMs = 700, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  const ctl = useRef<CountController | null>(null);

  // Mount: build the controller, decide whether it starts off screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rect = el.getBoundingClientRect();
    const onScreen = rect.top < window.innerHeight && rect.bottom > 0;

    const controller = createCountController({
      initial: value,
      startHidden: !onScreen && !reduced,
      duration: reduced ? 0 : durationMs,
      now: () => performance.now(),
      schedule: (cb) => requestAnimationFrame(cb),
      cancel: (id) => cancelAnimationFrame(id),
      onChange: setShown,
    });
    ctl.current = controller;
    setShown(controller.shown);

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        controller.reveal();
      }
    });
    if (!onScreen) observer.observe(el);

    const settle = () => controller.settle();
    window.addEventListener('beforeprint', settle);

    return () => {
      observer.disconnect();
      window.removeEventListener('beforeprint', settle);
      controller.dispose();
      ctl.current = null;
    };
    // Mount-only: later value changes go through setValue below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    ctl.current?.setValue(value);
  }, [value]);

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ''}`}>
      {shown}
    </span>
  );
}
