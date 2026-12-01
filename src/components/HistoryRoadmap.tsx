'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { flushSync } from 'react-dom';
import { milestonePositions, scrollProgress, yearDigits } from '@/lib/roadmap';

interface Milestone {
  year: string;
  title: string;
  description: string;
}

/** Glass-block monument heights per era: the institution grows over time. */
const MONUMENT_ROWS = [2, 3, 4, 5];
const ERA_TINTS = ['sky', 'cobalt', 'gold', 'gold'] as const;

function RollingYear({ year, lit }: { year: string; lit: boolean }) {
  const digits = yearDigits(year);
  return (
    <span className="roadmap-year-digits" aria-hidden="true">
      {digits.map((d, i) => (
        <span key={i} className="roadmap-digit">
          <span
            className="roadmap-digit-reel"
            style={{ '--d': d, '--n': lit ? d : 0, '--di': i } as CSSProperties}
          >
            {Array.from({ length: 10 }, (_, n) => (
              <span key={n}>{n}</span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

/**
 * The school's history as a lit glass road. As the visitor scrolls, a gold
 * line fills the track, a glass orb travels down it, and each milestone
 * raises a monument of glass blocks while its year rolls into place.
 * Without JS, under reduced motion, and in print every milestone is shown lit.
 */
export function HistoryRoadmap({ items }: { items: readonly Milestone[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(1);
  const [active, setActive] = useState(false);
  const positions = milestonePositions(items.length);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    const measure = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      // At the end of the page the road is complete, even on very tall screens.
      const atEnd =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      setProgress(atEnd ? 1 : scrollProgress(rect.top, rect.height, window.innerHeight));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    // Commit before the print layout is built (beforeprint is not a React event).
    const onPrint = () => flushSync(() => setProgress(1));

    setActive(true);
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('beforeprint', onPrint);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('beforeprint', onPrint);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="roadmap"
      data-active={active ? '' : undefined}
      style={{ '--progress': progress } as CSSProperties}
    >
      <div className="roadmap-track" aria-hidden="true">
        <div className="roadmap-fill" />
        <div className="roadmap-orb" />
      </div>

      <ol className="roadmap-list">
        {items.map((item, i) => {
          const lit = !active || progress >= positions[i] - 0.04;
          const rows = MONUMENT_ROWS[Math.min(i, MONUMENT_ROWS.length - 1)];
          return (
            <li
              key={item.year}
              className={`roadmap-stop ${i % 2 === 0 ? 'is-left' : 'is-right'}`}
              data-lit={lit ? '' : undefined}
            >
              <span className="roadmap-node" aria-hidden="true" />

              <div className="roadmap-monument" aria-hidden="true">
                {Array.from({ length: rows }, (_, r) => (
                  <span
                    key={r}
                    className="glass-tile roadmap-block"
                    data-tint={r === rows - 1 ? ERA_TINTS[Math.min(i, ERA_TINTS.length - 1)] : undefined}
                    style={{ '--bi': r, width: `${(rows - r) * 26 + 52}px` } as CSSProperties}
                  />
                ))}
              </div>

              <article className="roadmap-card glass-pane">
                <p className="roadmap-year font-display">
                  <span className="sr-only">พ.ศ. {item.year}</span>
                  <span aria-hidden="true" className="roadmap-era">
                    พ.ศ.
                  </span>
                  <RollingYear year={item.year} lit={lit} />
                </p>
                <h3 className="mt-3 font-display text-xl font-bold leading-[1.3] text-ink sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-ink-2">
                  {item.description}
                </p>
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
