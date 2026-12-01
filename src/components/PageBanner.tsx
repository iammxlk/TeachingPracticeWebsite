import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { GlassTileBackdrop } from '@/components/GlassTileBackdrop';
import { CoordRow } from '@/components/ui/CoordRow';

interface PageBannerProps {
  title: string;
  description?: ReactNode;
  icon?: LucideIcon;
  /** Real metadata for the bottom baseline, e.g. course code or year. */
  coords: string[];
  /** Optional actions rendered under the description. */
  children?: ReactNode;
}

/**
 * Shared header for every inner route: a short glass-block facade band with
 * the page title, its description, optional actions, and a coordinate row
 * resting on the bottom edge.
 */
export function PageBanner({ title, description, icon: Icon, coords, children }: PageBannerProps) {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-hairline shadow-[0_24px_54px_-30px_rgba(14,42,92,0.3)] dark:shadow-[0_28px_60px_-28px_rgba(2,6,18,0.8)]">
      <GlassTileBackdrop variant="banner" />

      <div className="relative z-10 flex flex-col gap-7 p-6 sm:p-10">
        <div className="flex items-start gap-4">
          {Icon ? (
            <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-white/70 bg-navy text-gold shadow-[0_10px_22px_-12px_rgba(14,42,92,0.6)] dark:border-sky-200/25 dark:bg-cobalt">
              <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
            </span>
          ) : null}
          <div className="min-w-0">
            <h1 className="font-display text-3xl font-extrabold leading-[1.22] tracking-[-0.015em] text-ink sm:text-4xl">
              {title}
            </h1>
            {description ? (
              <div className="mt-2 max-w-[65ch] text-base leading-relaxed text-ink-2">
                {description}
              </div>
            ) : null}
            {children ? <div className="mt-5 flex flex-wrap gap-3">{children}</div> : null}
          </div>
        </div>

        <CoordRow onGlass items={coords} />
      </div>
    </section>
  );
}
