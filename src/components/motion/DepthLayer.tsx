'use client';

import type { ReactNode } from 'react';
import { usePointerLight } from '@/components/motion/usePointerLight';

/**
 * Moves its content a few px with the pointer across the surrounding section,
 * so it reads as a layer floating above the facade. Fine pointers only.
 */
export function DepthLayer({ className = '', children }: { className?: string; children: ReactNode }) {
  const ref = usePointerLight<HTMLDivElement>({ listenOn: 'section' });
  return (
    <div ref={ref} className={`depth-layer ${className}`}>
      {children}
    </div>
  );
}
