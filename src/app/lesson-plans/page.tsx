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
      <section className="relative overflow-hidden rounded-[2rem] border border-[#0e2a5c]/14 p-6 dark:border-sky-200/16 sm:p-10">
        <GlassTileBackdrop variant="banner" />
        <div className="relative z-10 flex items-start gap-4">
          <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-white/80 bg-[#0e2a5c] text-[#f0b429] shadow-sm dark:border-sky-200/25 dark:bg-[#1652b8]">
            <BookOpen className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h1 className="font-display text-3xl font-extrabold text-[#0b1f44] dark:text-[#f4f8ff] sm:text-4xl">
              แผนการจัดการเรียนรู้
            </h1>
            <p className="mt-1.5 text-base text-[#223a5e] dark:text-[#d5e3f7]">
              รวบรวมเอกสารแผนการสอนฉบับรวมเล่มและรายหน่วย เปิดอ่านไฟล์ PDF ได้โดยตรงภายในหน้าเว็บ
            </p>
          </div>
        </div>
      </section>

      {/* Semester 1/2569 */}
      <section className="mt-10">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#0b1f44] dark:text-[#f2f6fc] sm:text-3xl">
              {semester1.label}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-[#0e2a5c]/14 bg-white/85 px-3.5 py-1 font-display text-xs font-semibold text-[#0e2a5c] tabular-nums dark:border-sky-200/20 dark:bg-[#102447]/85 dark:text-[#f2f6fc]">
                รหัสวิชา {semester1.courseCode}
              </span>
              <span className="font-display text-base font-semibold text-[#1652b8] dark:text-[#64b2f6]">
                {semester1.courseName}
              </span>
            </div>
          </div>
          <span className="self-start rounded-full border border-[#1652b8]/22 bg-[#1652b8]/10 px-4 py-1.5 font-display text-xs font-semibold text-[#1652b8] dark:border-sky-300/25 dark:bg-sky-400/15 dark:text-[#bae0ff] sm:self-auto">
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
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#0e2a5c]/8 pb-5 dark:border-sky-200/10">
            <h2 className="font-display text-xl font-bold text-[#0b1f44] dark:text-[#f2f6fc] sm:text-2xl">
              {semester2.label}
            </h2>
            <span className="rounded-full border border-[#f0b429]/40 bg-[#fff8e1] px-3.5 py-1 font-display text-xs font-semibold text-[#7a5200] dark:border-[#f0b429]/30 dark:bg-[#f0b429]/16 dark:text-[#fde68a]">
              กำลังรออัปเดต
            </span>
          </div>

          <div className="flex flex-col items-center justify-center py-8 text-center">
            <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#0e2a5c]/12 bg-white/80 text-[#526c8f] dark:border-sky-200/15 dark:bg-[#102447]/80 dark:text-[#96b0d2]">
              <Clock className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="font-display text-xl font-bold text-[#0b1f44] dark:text-[#f2f6fc]">
              {semester2.placeholderTitle}
            </h3>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#526c8f] dark:text-[#9cb4d4] sm:text-base">
              {semester2.placeholderDescription}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
