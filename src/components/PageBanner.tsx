import type { ReactNode } from 'react';
import { GlassTileBackdrop } from '@/components/GlassTileBackdrop';

interface PageBannerProps {
  title: string;
  description?: ReactNode;
  /** The route's own evidence, set beside the title from lg up (timetable,
   *  course code, evaluator seals). Each route brings a different one. */
  aside?: ReactNode;
  /** Full-width evidence on the facade's lower edge (a shelf, a week strip). */
  foot?: ReactNode;
  /** Optional actions rendered under the description. */
  children?: ReactNode;
}

/**
 * Glass-block facade band for inner routes. It carries only the title and
 * the copy; the identity of each header comes from the evidence the route
 * passes in, so no two routes open the same way.
 */
export function PageBanner({ title, description, aside, foot, children }: PageBannerProps) {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-hairline shadow-[0_24px_54px_-30px_rgba(14,42,92,0.3)] dark:shadow-[0_28px_60px_-28px_rgba(2,6,18,0.8)]">
      <GlassTileBackdrop variant="banner" />

      <div className="relative z-10 grid gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className={aside ? 'lg:col-span-7' : 'lg:col-span-9'}>
          <h1 className="font-display text-3xl font-extrabold leading-[1.22] tracking-[-0.015em] text-ink sm:text-[2.6rem]">
            {title}
          </h1>
          {description ? (
            <div className="mt-3 max-w-[60ch] text-base leading-relaxed text-ink-2 sm:text-lg">
              {description}
            </div>
          ) : null}
          {children ? <div className="mt-6 flex flex-wrap gap-3">{children}</div> : null}
        </div>

        {aside ? <div className="lg:col-span-5">{aside}</div> : null}
        {foot ? <div className="lg:col-span-12">{foot}</div> : null}
      </div>
    </section>
  );
}
