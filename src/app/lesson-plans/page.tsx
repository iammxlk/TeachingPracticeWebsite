import type { Metadata } from 'next';
import { BookOpen, Clock } from 'lucide-react';
import { GlassTileBackdrop } from '@/components/GlassTileBackdrop';
import { LessonPlansClient } from '@/components/DocumentGridClient';
import { PORTFOLIO_DATA } from '@/data/portfolio';

export const metadata: Metadata = {
  title: 'แผนการจัดการเรียนรู้',
};

export default function LessonPlansPage() {
  const { semester1, semester2 } = PORTFOLIO_DATA.lessonPlans;

  return (
    <div className="mx-auto max-w-7xl px-4 pb-8 pt-6 sm:px-6 sm:pt-10 lg:px-8">
      {/* Header */}
      <section className="relative overflow-hidden rounded-[2rem] border border-[#0e2a5c]/14 p-6 sm:p-10">
        <GlassTileBackdrop variant="banner" />
        <div className="relative z-10 flex items-start gap-4">
          <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-white/80 bg-[#0e2a5c] text-[#f0b429] shadow-sm">
            <BookOpen className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h1 className="font-display text-3xl font-extrabold text-[#0b1f44] sm:text-4xl">
              แผนการจัดการเรียนรู้
            </h1>
            <p className="mt-1.5 text-base text-[#223a5e]">
              รวบรวมเอกสารแผนการสอนฉบับรวมเล่มและรายหน่วย เปิดอ่านไฟล์ PDF ได้โดยตรงภายในหน้าเว็บ
            </p>
          </div>
        </div>
      </section>

      {/* Semester 1/2569 */}
      <section className="mt-10">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#0b1f44] sm:text-3xl">
              {semester1.label}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-[#0e2a5c]/14 bg-white/85 px-3.5 py-1 font-display text-xs font-semibold text-[#0e2a5c] tabular-nums">
                รหัสวิชา {semester1.courseCode}
              </span>
              <span className="font-display text-base font-semibold text-[#1652b8]">
                {semester1.courseName}
              </span>
            </div>
          </div>
          <span className="self-start rounded-full border border-[#1652b8]/22 bg-[#1652b8]/10 px-4 py-1.5 font-display text-xs font-semibold text-[#1652b8] sm:self-auto">
            พร้อมเปิดอ่านครบ {semester1.units.length} เล่ม + ฉบับรวมเล่ม
          </span>
        </div>

        <LessonPlansClient
          fullBundle={semester1.fullBundle}
          units={semester1.units}
        />
      </section>

      {/* Semester 2/2569 Upcoming */}
      <section className="mt-12">
        <div className="glass-pane-upcoming rounded-3xl p-6 sm:p-10">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#0e2a5c]/8 pb-5">
            <h2 className="font-display text-xl font-bold text-[#0b1f44] sm:text-2xl">
              {semester2.label}
            </h2>
            <span className="rounded-full border border-[#f0b429]/40 bg-[#fff8e1] px-3.5 py-1 font-display text-xs font-semibold text-[#7a5200]">
              กำลังรออัปเดต
            </span>
          </div>

          <div className="flex flex-col items-center justify-center py-8 text-center">
            <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#0e2a5c]/12 bg-white/80 text-[#526c8f]">
              <Clock className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="font-display text-xl font-bold text-[#0b1f44]">
              {semester2.placeholderTitle}
            </h3>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#526c8f] sm:text-base">
              {semester2.placeholderDescription}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
