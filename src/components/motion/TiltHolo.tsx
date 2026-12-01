'use client';

import type { ReactNode } from 'react';
import { usePointerLight } from '@/components/motion/usePointerLight';

/**
 * A card that tilts in 3D toward the pointer with a holographic glare in the
 * school's colours sweeping across it, like a laminated student ID.
 * Fine pointers only; still under reduced motion.
 */
export function TiltHolo({ className = '', children }: { className?: string; children: ReactNode }) {
  const ref = usePointerLight<HTMLDivElement>();
  return (
    <div ref={ref} className={`tilt-holo ${className}`}>
      {children}
      <span className="tilt-holo-glare" aria-hidden="true" />
    </div>
  );
}
