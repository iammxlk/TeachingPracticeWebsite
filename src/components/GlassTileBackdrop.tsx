'use client';

import type { CSSProperties } from 'react';
import {
  PHONE_HERO_COURSE,
  buildStaircase,
  type FacadeColumns,
  type TileCell,
} from '@/lib/tile-pattern';
import { usePointerLight } from '@/components/motion/usePointerLight';

interface GlassTileBackdropProps {
  variant?: 'hero' | 'banner' | 'subtle';
  className?: string;
}

function TileGrid({
  cells,
  cols,
  className,
}: {
  cells: TileCell[][];
  cols: FacadeColumns;
  className: string;
}) {
  return (
    <div
      className={`facade-tiles grid content-end ${className}`}
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
    >
      {cells.flatMap((row, r) =>
        row.map((cell, c) =>
          cell.filled ? (
            <div
              key={`${r}-${c}`}
              className="glass-tile aspect-square"
              data-tint={cell.tint === 'clear' ? undefined : cell.tint}
              // Columns sweep in from the left, rows rise from the ground up.
              style={{ '--ti': `${Math.round(c * (480 / cols) + (cells.length - 1 - r) * 90)}ms` } as CSSProperties}
            />
          ) : (
            <div key={`${r}-${c}`} className="aspect-square" />
          ),
        ),
      )}
    </div>
  );
}

/**
 * Architectural glass-block facade: a luminous CDTI colour field sits behind
 * stepped frosted tiles, so colour reads as light refracted through glass.
 * The tiles backlight under the pointer and drift slightly against it.
 */
export function GlassTileBackdrop({
  variant = 'hero',
  className = '',
}: GlassTileBackdropProps) {
  const ref = usePointerLight<HTMLDivElement>({ listenOn: 'parent' });

  if (variant === 'subtle') {
    return (
      <div
        aria-hidden="true"
        className={`facade-subtle pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      />
    );
  }

  const wide: FacadeColumns = variant === 'hero' ? 12 : 24;
  const narrow: FacadeColumns = variant === 'hero' ? 6 : 12;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-facade={variant}
      className={`facade pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div className="backlit-field absolute inset-0" />
      <div className="facade-grid absolute inset-0" />

      <div className="facade-drift absolute -inset-x-2 -bottom-2 top-0 flex flex-col justify-end">
        <TileGrid cells={buildStaircase(variant, wide)} cols={wide} className="hidden sm:grid" />
        <TileGrid cells={buildStaircase(variant, narrow)} cols={narrow} className="grid sm:hidden" />
      </div>


      <div className="facade-light" />
      <div className="facade-veil absolute inset-0" />

      {variant === 'hero' ? (
        // Phones: a short stepped course rising from the lower right behind
        // the portrait, so the facade is present in the first viewport. It sits
        // above the veil: it only crosses the portrait band, never text.
        <div className="facade-phone-course absolute inset-x-0 grid grid-cols-6 sm:hidden">
          {PHONE_HERO_COURSE.flatMap((row, r) =>
            row.map((tint, c) =>
              tint ? (
                <div
                  key={`p-${r}-${c}`}
                  className="glass-tile aspect-square"
                  data-tint={tint === 'clear' ? undefined : tint}
                  style={{ '--ti': `${420 + c * 60 + (1 - r) * 90}ms` } as CSSProperties}
                />
              ) : (
                <div key={`p-${r}-${c}`} className="aspect-square" />
              ),
            ),
          )}
        </div>
      ) : null}
    </div>
  );
}
