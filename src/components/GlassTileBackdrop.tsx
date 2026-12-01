interface GlassTileBackdropProps {
  variant?: 'hero' | 'banner' | 'subtle';
  className?: string;
}

/**
 * Architectural frosted square glass-tile facade inspired by the user's reference,
 * refracting Chitralada Technology Institute's Royal Blue, Sky Blue, and Gold light fields
 * across both Light and Dark modes.
 */
export function GlassTileBackdrop({
  variant = 'hero',
  className = '',
}: GlassTileBackdropProps) {
  if (variant === 'subtle') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <div
          className="absolute inset-0 opacity-85"
          style={{
            background:
              'radial-gradient(52% 65% at 15% 18%, rgba(52, 152, 240, 0.14) 0%, transparent 70%), radial-gradient(42% 55% at 88% 12%, rgba(240, 180, 41, 0.16) 0%, transparent 72%)',
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-44 opacity-70"
          style={{
            backgroundImage:
              'linear-gradient(90deg, rgba(14, 42, 92, 0.05) 1px, transparent 1px)',
            backgroundSize: '88px 100%',
            maskImage: 'linear-gradient(180deg, black 0%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(180deg, black 0%, transparent 100%)',
          }}
        />
      </div>
    );
  }

  const rows =
    variant === 'hero'
      ? [
          [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          [1, 1, 1, 1, 0, 0, 0, 0, 0, 1, 1, 1],
          [1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1],
          [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
          [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        ]
      : [
          [1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
          [1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1],
          [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Underlying CDTI luminous refraction field */}
      <div className="cdti-light-field absolute inset-0" />

      {/* Top vertical architectural hairline grid */}
      <div
        className="absolute inset-0 dark:opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(90deg, rgba(14, 42, 92, 0.07) 1px, transparent 1px)',
          backgroundSize: '8.3333% 100%',
        }}
      />
      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          backgroundImage:
            'linear-gradient(90deg, rgba(186, 224, 255, 0.08) 1px, transparent 1px)',
          backgroundSize: '8.3333% 100%',
        }}
      />

      {/* Frosted beveled glass tile mosaic */}
      <div
        className={`absolute inset-x-0 bottom-0 grid grid-cols-6 sm:grid-cols-12 ${
          variant === 'hero' ? 'h-[82%]' : 'h-[86%]'
        }`}
      >
        {rows.flatMap((row, rowIdx) =>
          row.map((filled, colIdx) => {
            const key = `${rowIdx}-${colIdx}`;
            const hideOnMobile = colIdx >= 6 ? 'hidden sm:block' : 'block';
            if (!filled) {
              return (
                <div
                  key={key}
                  className={`${hideOnMobile} border-r border-white/30 bg-white/35 dark:border-sky-200/10 dark:bg-[#091833]/25`}
                />
              );
            }

            const isGoldZone = colIdx >= 8 && rowIdx >= rows.length - 3;
            const isCobaltCore = colIdx >= 2 && colIdx <= 5 && rowIdx >= rows.length - 2;
            const tileTint = isGoldZone
              ? 'bg-amber-200/20 dark:bg-amber-300/10'
              : isCobaltCore
                ? 'bg-sky-200/18 dark:bg-sky-400/12'
                : 'bg-white/25 dark:bg-sky-200/8';

            return (
              <div
                key={key}
                className={`${hideOnMobile} glass-tile ${tileTint} rounded-[3px]`}
              />
            );
          }),
        )}
      </div>

      {/* Daylight readability veil (Light Mode) */}
      <div
        className="absolute inset-0 dark:hidden"
        style={{
          background:
            'linear-gradient(125deg, rgba(248, 251, 255, 0.8) 0%, rgba(245, 249, 255, 0.48) 44%, rgba(245, 249, 255, 0.06) 100%)',
        }}
      />

      {/* Midnight readability veil (Dark Mode) */}
      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          background:
            'linear-gradient(125deg, rgba(7, 18, 38, 0.84) 0%, rgba(9, 24, 51, 0.56) 46%, rgba(9, 24, 51, 0.14) 100%)',
        }}
      />
    </div>
  );
}
