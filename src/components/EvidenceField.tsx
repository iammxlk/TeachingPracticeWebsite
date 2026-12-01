interface EvidenceFieldProps {
  /** Which side the glass course rises from. */
  side?: 'left' | 'right';
  className?: string;
}

const COURSE: Record<'left' | 'right', number[]> = {
  // column heights, counted from the bottom
  left: [4, 4, 3, 2, 2, 1],
  right: [1, 2, 2, 3, 4, 4],
};

/**
 * Light and glass behind an evidence zone, so the frosted panes above it have
 * something to frost: a soft CDTI colour field plus a short stepped course of
 * glass blocks that shows between and beside the panes. Place inside a
 * `relative isolate` section; it sits behind the section's content.
 */
export function EvidenceField({ side = 'left', className = '' }: EvidenceFieldProps) {
  const heights = COURSE[side];
  const rows = Math.max(...heights);

  return (
    <div
      aria-hidden="true"
      data-side={side}
      className={`evidence-field pointer-events-none absolute -z-10 ${className}`}
    >
      <div className="evidence-glow absolute inset-0" />
      <div
        className="evidence-course absolute bottom-0 grid"
        style={{ gridTemplateColumns: `repeat(${heights.length}, var(--course-tile))` }}
      >
        {Array.from({ length: rows }, (_, r) =>
          heights.map((h, c) => {
            const filled = rows - r <= h;
            return filled ? (
              <div
                key={`${r}-${c}`}
                className="glass-tile"
                data-tint={side === 'left' ? (c < 2 ? 'cobalt' : 'sky') : c > 2 ? 'gold' : 'sky'}
                style={{ width: 'var(--course-tile)', height: 'var(--course-tile)' }}
              />
            ) : (
              <div key={`${r}-${c}`} style={{ width: 'var(--course-tile)', height: 'var(--course-tile)' }} />
            );
          }),
        )}
      </div>
    </div>
  );
}
