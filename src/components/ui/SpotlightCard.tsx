'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { usePointerLight } from '@/components/motion/usePointerLight';

interface SpotlightCardProps {
  href: string;
  /** Hue of the light that follows the pointer across the glass. */
  tone?: 'sky' | 'gold';
  className?: string;
  children: ReactNode;
}

/** A frosted link pane that backlights where the pointer rests. */
export function SpotlightCard({ href, tone = 'sky', className = '', children }: SpotlightCardProps) {
  const ref = usePointerLight<HTMLAnchorElement>();

  return (
    <Link ref={ref} href={href} data-tone={tone} className={`spotlight group relative overflow-hidden ${className}`}>
      {children}
    </Link>
  );
}
