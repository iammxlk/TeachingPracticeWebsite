import type { Metadata } from 'next';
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
      <section className="relative overflow-hidden rounded-[2rem] border border-[#0e2a5c]/14 shadow-[0_24px_54px_-28px_rgba(14,42,92,0.26)] dark:border-sky-200/16">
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
            <h1 className="font-display text-3xl font-extrabold text-[#0b1f44] dark:text-[#f4f8ff] sm:text-5xl">
              {school.name}
            </h1>
            <p className="mt-2 font-display text-lg font-semibold text-[#1652b8] dark:text-[#64b2f6] sm:text-2xl">
              {school.institution}
            </p>
            <p className="mt-4 max-w-[68ch] text-base leading-relaxed text-[#223a5e] dark:text-[#d5e3f7] sm:text-lg">
              {school.summary}
            </p>
          </div>
        </div>
      </section>

      {/* Campus Building Showcase */}
      <section className="mt-10">
        <div className="glass-pane overflow-hidden rounded-3xl p-3 sm:p-4">
          <div className="relative aspect-[16/9] max-h-[460px] w-full overflow-hidden rounded-2xl border border-[#0e2a5c]/10 dark:border-sky-200/15">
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
      </section>

      {/* Vision & Institutional Symbols */}
      <section className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Philosophy / Vision */}
        <div className="glass-pane flex flex-col justify-between rounded-3xl p-7 sm:p-9 lg:col-span-5">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#f0b429]/45 bg-[#f0b429]/18 text-[#8f6000] dark:text-[#f0b429]">
                <Lightbulb className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="font-display text-2xl font-bold text-[#0b1f44] dark:text-[#f2f6fc]">
                วิสัยทัศน์และปรัชญา
              </h2>
            </div>

            <div className="rounded-2xl border border-[#0e2a5c]/14 bg-[#0e2a5c] px-6 py-8 text-center shadow-inner dark:border-sky-200/20 dark:bg-[#091833]">
              <p className="font-display text-2xl font-bold tracking-wide text-[#f0b429] sm:text-3xl">
                &ldquo;{school.visionQuote}&rdquo;
              </p>
            </div>
          </div>

          <p className="mt-6 text-base leading-relaxed text-[#334e73] dark:text-[#c2d4ee]">
            {school.visionDescription}
          </p>
        </div>

        {/* Institutional Symbols */}
        <div className="glass-pane rounded-3xl p-7 sm:p-9 lg:col-span-7">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-bold text-[#0b1f44] dark:text-[#f2f6fc]">
              สัญลักษณ์ประจำสถาบัน
            </h2>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0e2a5c]/12 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#0b1f44] dark:border-sky-200/20 dark:bg-[#12274c]/85 dark:text-[#f2f6fc]">
              <span className="h-3 w-3 rounded-full bg-[#f0b429]" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-[#3498f0]" aria-hidden="true" />
              สีเหลือง – สีฟ้า
            </span>
          </div>

          <ul className="space-y-4">
            {school.symbols.map((symbol, idx) => {
              const Icon = symbolIcons[idx] ?? Palette;
              return (
                <li
                  key={symbol.title}
                  className="flex items-start gap-4 rounded-2xl border border-[#0e2a5c]/10 bg-white/70 p-4 dark:border-sky-200/12 dark:bg-[#102447]/65"
                >
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1652b8]/18 bg-[#1652b8]/10 text-[#1652b8] dark:border-sky-300/20 dark:bg-sky-400/15 dark:text-[#64b2f6]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#0b1f44] dark:text-[#f2f6fc]">
                      {symbol.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#526c8f] dark:text-[#b4c8e4] sm:text-base">
                      {symbol.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Chronological History Timeline */}
      <section className="mt-14">
        <div className="mb-6">
          <h2 className="font-display text-2xl font-bold text-[#0b1f44] dark:text-[#f2f6fc] sm:text-3xl">
            ประวัติความเป็นมาสังเขป
          </h2>
        </div>

        <div className="glass-pane rounded-3xl p-6 sm:p-10">
          <ol className="divide-y divide-[#0e2a5c]/10 dark:divide-sky-200/12">
            {school.timeline.map((item) => (
              <li
                key={item.year}
                className="grid grid-cols-1 gap-4 py-6 first:pt-0 last:pb-0 md:grid-cols-12 md:items-start"
              >
                <div className="md:col-span-3">
                  <span className="inline-flex items-center rounded-full border border-[#1652b8]/22 bg-[#1652b8]/10 px-4 py-1.5 font-display text-lg font-bold text-[#0e2a5c] tabular-nums dark:border-sky-300/25 dark:bg-sky-400/15 dark:text-[#bae0ff]">
                    พ.ศ. {item.year}
                  </span>
                </div>
                <div className="md:col-span-9">
                  <h3 className="font-display text-xl font-bold text-[#0b1f44] dark:text-[#f2f6fc]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 max-w-[65ch] text-base leading-relaxed text-[#334e73] dark:text-[#c2d4ee]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Location Card */}
      <section className="mt-10">
        <div className="glass-pane flex flex-col justify-between gap-6 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#1652b8]/20 bg-[#0e2a5c] text-[#f0b429] dark:bg-[#1652b8]">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-xl font-bold text-[#0b1f44] dark:text-[#f2f6fc]">
                สถานที่ตั้ง
              </h2>
              <p className="mt-1 text-base text-[#334e73] dark:text-[#c2d4ee]">
                {school.addressLine1}
              </p>
              <p className="text-sm text-[#526c8f] dark:text-[#8ea7c9] sm:text-base">
                {school.addressLine2}
              </p>
            </div>
          </div>

          <a
            href={school.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cdti-glass inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-5 py-3 font-display text-sm font-semibold"
          >
            เปิดแผนที่ Google Maps
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
