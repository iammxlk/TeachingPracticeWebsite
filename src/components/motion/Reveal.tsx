'use client';

import { useLayoutEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react';

interface RevealProps {
  as?: ElementType;
  /** `rise` settles evidence into place; `fade` is for headings and quiet blocks. */
  variant?: 'rise' | 'fade' | 'deal' | 'stamp';
  /** Stagger offset in ms (ignored on phones). */
  delay?: number;
  className?: string;
  id?: string;
  children: ReactNode;
}

/**
 * Settles its content into place the first time it scrolls into view.
 * Anything already on screen at mount is marked shown instantly, so the first
 * viewport never blinks; hiding only applies under `html.motion-ok`.
 */
export function Reveal({
  as: Tag = 'div',
  variant = 'rise',
  delay = 0,
  className,
  id,
  children,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.dataset.shown = 'instant';
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.shown = 'true';
          observer.disconnect();
        }
      },
      // threshold 0 so blocks taller than the viewport still reveal
      { threshold: 0, rootMargin: '0px 0px -10% 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      id={id}
      data-reveal={variant === 'rise' ? '' : variant}
      className={className}
      style={delay ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
