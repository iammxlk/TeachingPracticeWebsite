import type { Metadata } from 'next';
import { Reveal } from '@/components/motion/Reveal';
import {
  Crown,
  ExternalLink,
  MapPin,
  Palette,
  TreeDeciduous,
} from 'lucide-react';
import { DriveImage } from '@/components/DriveImage';
import { HistoryRoadmap } from '@/components/HistoryRoadmap';
import { GlassTileBackdrop } from '@/components/GlassTileBackdrop';
import { CoordRow } from '@/components/ui/CoordRow';
import { PORTFOLIO_DATA } from '@/data/portfolio';

export const metadata: Metadata = {
  title: 'เกี่ยวกับโรงเรียน — สถาบันเทคโนโลยีจิตรลดา',
};

// A short stepped course of glass blocks rising from one lower corner.
const VISION_STEPS = [1, 2, 3, 4];

function VisionCourse({ side }: { side: 'left' | 'right' }) {
  return (
    <div aria-hidden="true" className="vision-course" data-side={side}>
      {VISION_STEPS.map((count, row) => (
        <div key={row} className="flex gap-1.5" style={{ justifyContent: side === 'left' ? 'flex-start' : 'flex-end' }}>
          {Array.from({ length: count }, (_, i) => (
            <span
              key={i}
              className="vision-tile"
              data-tint={(i + row) % 3 === 0 ? (side === 'left' ? 'sky' : 'gold') : undefined}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default function SchoolPage() {
  const { school } = PORTFOLIO_DATA;
  const symbolIcons = [Palette, TreeDeciduous, Crown];
  const halves = school.visionQuote.trim().split(' ');
  const mottoHalves = halves.length === 2 ? halves : null;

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
              className="mx-auto mt-6 justify-center md:mx-0 md:justify-start"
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

      {/* Vision: a symmetric band. The motto mirrors itself, so its two halves
          sit either side of a centre column of glass blocks. */}
      <Reveal as="section" className="mt-12">
        <div className="vision-band relative overflow-hidden rounded-[2rem] px-6 pb-28 pt-12 text-center sm:px-12 sm:py-16">
          <VisionCourse side="left" />
          <VisionCourse side="right" />

          <div className="relative z-10 mx-auto max-w-3xl">
            <h2 className="font-display text-lg font-semibold text-sky-100 sm:text-xl">วิสัยทัศน์และปรัชญา</h2>

            {mottoHalves ? (
              <p className="vision-motto mt-8">
                <span className="vision-motto-half text-right">{mottoHalves[0]}</span>
                <span aria-hidden="true" className="vision-motto-axis">
                  <span />
                  <span />
                  <span />
                </span>
                <span className="vision-motto-half text-left">{mottoHalves[1]}</span>
              </p>
            ) : (
              <p className="vision-motto-single mt-8">{school.visionQuote}</p>
            )}

            <p className="mx-auto mt-9 max-w-[56ch] text-base leading-relaxed text-sky-100/90 sm:text-lg">
              {school.visionDescription}
            </p>
          </div>
        </div>
      </Reveal>

      {/* Institutional symbols: the emblem itself on backlit glass, then the symbols */}
      <Reveal as="section" className="mt-10">
        <div className="glass-pane grid grid-cols-1 gap-8 rounded-3xl p-6 sm:p-9 lg:grid-cols-12 lg:items-center lg:gap-12">
          <figure className="lg:col-span-5">
            <div className="emblem-stage">
              <span aria-hidden="true" className="emblem-tile emblem-tile--a" />
              <span aria-hidden="true" className="emblem-tile emblem-tile--b" />
              <span aria-hidden="true" className="emblem-tile emblem-tile--c" />
              <span aria-hidden="true" className="emblem-tile emblem-tile--d" />
              <div className="emblem-plate">
                <DriveImage
                  fileId={school.logoId}
                  alt="ตราสัญลักษณ์สถาบันเทคโนโลยีจิตรลดา"
                  width={800}
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
            <figcaption className="mt-5 flex items-center justify-center gap-3">
              <span className="emblem-swatch" data-tone="gold">
                <span aria-hidden="true" className="emblem-swatch-chip" />
                สีเหลือง · วันจันทร์
              </span>
              <span className="emblem-swatch" data-tone="sky">
                <span aria-hidden="true" className="emblem-swatch-chip" />
                สีฟ้า · วันศุกร์
              </span>
            </figcaption>
          </figure>

          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">สัญลักษณ์ประจำสถาบัน</h2>
            <ul className="mt-5 divide-y divide-hairline">
              {school.symbols.map((symbol, idx) => {
                const Icon = symbolIcons[idx] ?? Palette;
                return (
                  <li key={symbol.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 py-5">
                    <Icon className="mt-1 h-5 w-5 text-gold-ink" strokeWidth={1.75} aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-lg font-bold text-ink">{symbol.title}</h3>
                      <p className="mt-1 text-base leading-relaxed text-ink-2">{symbol.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Reveal>

      {/* Chronological History Timeline */}
      <section id="history" className="mt-14 scroll-mt-24">
        <Reveal variant="fade" className="mb-6">
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            ประวัติความเป็นมาสังเขป
          </h2>
        </Reveal>

        <HistoryRoadmap items={school.timeline} />
      </section>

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
