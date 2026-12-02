import type { Metadata } from 'next';
import { Reveal } from '@/components/motion/Reveal';
import { Clock } from 'lucide-react';
import { PageBanner } from '@/components/PageBanner';
import { CourseMark, PlanShelf } from '@/components/RouteEvidence';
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
      <PageBanner
        title="แผนการจัดการเรียนรู้"
        description="รวบรวมเอกสารแผนการสอนฉบับรวมเล่มและรายหน่วย เปิดอ่านไฟล์ PDF ได้โดยตรงภายในหน้าเว็บ"
        aside={<CourseMark code={semester1.courseCode} name={semester1.courseName} />}
        foot={<PlanShelf units={semester1.units} bundleLabel={semester1.fullBundle.title} />}
      />

      {/* Semester 1/2569 */}
      <Reveal as="section" className="mt-10">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              {semester1.label}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-hairline bg-pane-strong px-3.5 py-1 font-display text-xs font-semibold text-ink tabular-nums">
                รหัสวิชา {semester1.courseCode}
              </span>
              <span className="font-display text-base font-semibold text-accent">
                {semester1.courseName}
              </span>
            </div>
          </div>
          <span className="self-start rounded-full border border-hairline-strong bg-cobalt/10 px-4 py-1.5 font-display text-xs font-semibold text-accent sm:self-auto">
            พร้อมเปิดอ่านครบ {semester1.units.length} เล่ม + ฉบับรวมเล่ม
          </span>
        </div>

        <LessonPlansClient
          fullBundle={semester1.fullBundle}
          units={semester1.units}
        />
      </Reveal>

      {/* Semester 2/2569 Upcoming */}
      <Reveal as="section" className="mt-12">
        <div className="glass-pane-quiet rounded-3xl p-6 sm:p-10">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-5">
            <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
              {semester2.label}
            </h2>
            <span className="rounded-full border border-gold/45 bg-gold-soft px-3.5 py-1 font-display text-xs font-semibold text-gold-ink">
              กำลังรออัปเดต
            </span>
          </div>

          <div className="flex flex-col items-center justify-center py-8 text-center">
            <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-hairline bg-pane text-ink-3">
              <Clock className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <h3 className="font-display text-xl font-bold text-ink">
              {semester2.placeholderTitle}
            </h3>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink-3 sm:text-base">
              {semester2.placeholderDescription}
            </p>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
