import type { Metadata } from 'next';
import { Reveal } from '@/components/motion/Reveal';
import { Clock, Hourglass } from 'lucide-react';
import { PageBanner } from '@/components/PageBanner';
import { TimetablePlate } from '@/components/RouteEvidence';
import { ScheduleViewerClient } from '@/components/ScheduleViewerClient';
import { PORTFOLIO_DATA } from '@/data/portfolio';

export const metadata: Metadata = {
  title: 'ตารางปฏิบัติการสอน',
};

export default function SchedulePage() {
  const { schedule } = PORTFOLIO_DATA;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-8 pt-6 sm:px-6 sm:pt-10 lg:px-8">
      {/* Page Header */}
      <PageBanner
        title="ตารางปฏิบัติการสอน"
        description="ตารางคาบสอนและการปฏิบัติหน้าที่ในสถานศึกษา โรงเรียนจิตรลดาวิชาชีพ ปีการศึกษา 2569"
        aside={
          <TimetablePlate
            imageId={schedule.semester1.imageId}
            alt={schedule.semester1.alt}
            label={schedule.semester1.label}
          />
        }
      />

      {/* Semester 1/2569 */}
      <Reveal as="section" id="semester-1" className="mt-10 scroll-mt-24">
        <div className="glass-pane rounded-3xl p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cobalt/12 text-accent dark:bg-sky-400/15">
                <Clock className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
                {schedule.semester1.label}
              </h2>
            </div>
            <span className="rounded-full border border-hairline-strong bg-cobalt/10 px-3.5 py-1 font-display text-xs font-semibold text-accent">
              ข้อมูลปัจจุบัน
            </span>
          </div>

          <ScheduleViewerClient
            imageId={schedule.semester1.imageId}
            alt={schedule.semester1.alt}
            label={schedule.semester1.label}
          />
        </div>
      </Reveal>

      {/* Semester 2/2569 Upcoming Frosted Pane */}
      <Reveal as="section" className="mt-8">
        <div className="glass-pane-quiet rounded-3xl p-6 sm:p-10">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-5">
            <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
              {schedule.semester2.label}
            </h2>
            <span className="rounded-full border border-gold/45 bg-gold-soft px-3.5 py-1 font-display text-xs font-semibold text-gold-ink">
              รอการอัปเดต
            </span>
          </div>

          <div className="flex flex-col items-center justify-center py-10 text-center">
            <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-hairline bg-pane text-ink-3">
              <Hourglass className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <h3 className="font-display text-xl font-bold text-ink">
              {schedule.semester2.placeholderTitle}
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-3 sm:text-base">
              {schedule.semester2.placeholderDescription}
            </p>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
