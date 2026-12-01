interface CoordRowProps {
  items: string[];
  className?: string;
}

/**
 * Architectural coordinate baseline: real metadata (semester, week range,
 * year, place) set as small uppercase tabular labels on a bottom edge.
 */
export function CoordRow({ items, className = '' }: CoordRowProps) {
  return (
    <p className={`coord flex flex-wrap items-center gap-x-2.5 gap-y-1 ${className}`}>
      {items.map((item, i) => (
        <span key={item} className="inline-flex items-center gap-2.5">
          {i > 0 ? (
            <span aria-hidden="true" className="h-px w-4 bg-current opacity-40" />
          ) : null}
          <span>{item}</span>
        </span>
      ))}
    </p>
  );
}
