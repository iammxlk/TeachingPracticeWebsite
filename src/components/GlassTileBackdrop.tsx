'use client';

import { buildStaircase, type FacadeColumns, type TileCell } from '@/lib/tile-pattern';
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

      <div className="facade-drift absolute inset-x-0 -bottom-1 top-0 flex flex-col justify-end">
        <TileGrid cells={buildStaircase(variant, wide)} cols={wide} className="hidden sm:grid" />
        <TileGrid cells={buildStaircase(variant, narrow)} cols={narrow} className="grid sm:hidden" />
      </div>

      <div className="facade-light absolute inset-0" />
      <div className="facade-veil absolute inset-0" />
    </div>
  );
}
