import type { Metadata } from 'next';
import { Reveal } from '@/components/motion/Reveal';
import {
  Crown,
  ExternalLink,
  Lightbulb,
  MapPin,
  Palette,
  TreeDeciduous,
} from 'lucide-react';
import { DriveImage } from '@/components/DriveImage';
import { GlassTileBackdrop } from '@/components/GlassTileBackdrop';
import { CoordRow } from '@/components/ui/CoordRow';
import { PORTFOLIO_DATA } from '@/data/portfolio';

export const metadata: Metadata = {
  title: 'เกี่ยวกับโรงเรียน — สถาบันเทคโนโลยีจิตรลดา',
};

export default function SchoolPage() {
  const { school } = PORTFOLIO_DATA;
  const symbolIcons = [Palette, TreeDeciduous, Crown];

  return (
    <div className="mx-auto max-w-7xl px-4 pb-8 pt-6 sm:px-6 sm:pt-10 lg:px-8">
      {/* Header Banner */}
      <section className="relative overflow-hidden rounded-[2rem] border border-hairline shadow-[0_24px_54px_-28px_rgba(14,42,92,0.26)]">
        <GlassTileBackdrop variant="banner" />

        <div className="relative z-10 flex flex-col items-center gap-8 p-6 sm:p-10 md:flex-row lg:p-12">
          <div className="shrink-0">
            <div className="flex h-36 w-36 items-center justify-center rounded-3xl border border-white/85 bg-white/95 p-3 shadow-[0_18px_36px_-16px_rgba(14,42,92,0.28)] backdrop-blur-xl sm:h-40 sm:w-40">
              <DriveImage
                fileId={school.logoId}
                alt="ตราสัญลักษณ์สถาบันเทคโนโลยีจิตรลดา"
                width={800}
                priority
                className="h-full w-full object-contain"
              />
            </div>
          </div>

          <div className="text-center md:text-left">
            <h1 className="font-display text-3xl font-extrabold leading-[1.2] tracking-[-0.015em] text-ink sm:text-5xl">
              {school.name}
            </h1>
            <p className="mt-2 font-display text-lg font-semibold text-accent sm:text-2xl">
              {school.institution}
            </p>
            <p className="mt-4 max-w-[68ch] text-base leading-relaxed text-ink-2 sm:text-lg">
              {school.summary}
            </p>
            <CoordRow onGlass
              items={school.timeline.map((t) => t.year)}
              className="mt-6 justify-center md:justify-start"
            />
          </div>
        </div>
      </section>

      {/* Campus Building Showcase */}
      <Reveal as="section" className="mt-10">
        <div className="glass-pane overflow-hidden rounded-3xl p-3 sm:p-4">
          <div className="relative aspect-[16/9] max-h-[460px] w-full overflow-hidden rounded-2xl border border-hairline">
            <DriveImage
              fileId={school.buildingId}
              alt={school.buildingCaption}
              width={1400}
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1f44]/72 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 sm:bottom-6 sm:left-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#0b1f44]/75 px-4 py-2 font-display text-sm font-semibold text-white backdrop-blur-md">
                {school.buildingCaption}
              </span>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Vision & Institutional Symbols */}
      <Reveal as="section" className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Philosophy / Vision */}
        <div className="glass-pane flex flex-col rounded-3xl p-7 sm:p-9 lg:col-span-5">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-gold/45 bg-gold-soft text-gold-ink">
                <Lightbulb className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h2 className="font-display text-2xl font-bold text-ink">
                วิสัยทัศน์และปรัชญา
              </h2>
            </div>

            <div className="rounded-2xl border border-hairline bg-navy px-6 py-10 text-center shadow-inner">
              <p className="font-display text-2xl font-bold tracking-wide text-gold sm:text-3xl">
                &ldquo;{school.visionQuote}&rdquo;
              </p>
            </div>
          </div>

          <p className="mt-6 text-base leading-relaxed text-ink-2">
            {school.visionDescription}
          </p>
        </div>

        {/* Institutional Symbols */}
        <div className="glass-pane rounded-3xl p-7 sm:p-9 lg:col-span-7">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-bold text-ink">
              สัญลักษณ์ประจำสถาบัน
            </h2>
            <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-pane px-3.5 py-1.5 text-xs font-semibold text-ink">
              <span className="h-3 w-3 rounded-full bg-gold" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-sky" aria-hidden="true" />
              สีเหลือง – สีฟ้า
            </span>
          </div>

          <ul className="space-y-4">
            {school.symbols.map((symbol, idx) => {
              const Icon = symbolIcons[idx] ?? Palette;
              return (
                <li
                  key={symbol.title}
                  className="flex items-start gap-4 rounded-2xl border border-hairline bg-pane p-4"
                >
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-hairline-strong bg-cobalt/10 text-accent">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-ink">
                      {symbol.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-3 sm:text-base">
                      {symbol.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Reveal>

      {/* Chronological History Timeline */}
      <Reveal as="section" className="mt-14">
        <div className="mb-6">
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            ประวัติความเป็นมาสังเขป
          </h2>
        </div>

        <div className="glass-pane rounded-3xl p-6 sm:p-10">
          <ol className="divide-y divide-hairline dark:divide-sky-200/12">
            {school.timeline.map((item) => (
              <li
                key={item.year}
                className="grid grid-cols-1 gap-4 py-6 first:pt-0 last:pb-0 md:grid-cols-12 md:items-start"
              >
                <div className="md:col-span-3">
                  <span className="inline-flex items-center rounded-full border border-hairline-strong bg-cobalt/10 px-4 py-1.5 font-display text-lg font-bold text-ink tabular-nums">
                    พ.ศ. {item.year}
                  </span>
                </div>
                <div className="md:col-span-9">
                  <h3 className="font-display text-xl font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 max-w-[65ch] text-base leading-relaxed text-ink-2">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>

      {/* Location Card */}
      <Reveal as="section" className="mt-10">
        <div className="glass-pane flex flex-col justify-between gap-6 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-hairline-strong bg-navy text-gold dark:bg-cobalt">
              <MapPin className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-xl font-bold text-ink">
                สถานที่ตั้ง
              </h2>
              <p className="mt-1 text-base text-ink-2">
                {school.addressLine1}
              </p>
              <p className="text-sm text-ink-3 sm:text-base">
                {school.addressLine2}
              </p>
            </div>
          </div>

          <a
            href={school.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glass inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-5 py-3 font-display text-sm font-semibold"
          >
            เปิดแผนที่ Google Maps
            <ExternalLink className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </Reveal>
    </div>
  );
}
