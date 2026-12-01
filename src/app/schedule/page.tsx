import type { Metadata } from 'next';
import { CalendarDays, Clock, Hourglass } from 'lucide-react';
import { GlassTileBackdrop } from '@/components/GlassTileBackdrop';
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
      <section className="relative overflow-hidden rounded-[2rem] border border-[#0e2a5c]/14 p-6 sm:p-10">
        <GlassTileBackdrop variant="banner" />
        <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex items-start gap-4">
            <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-white/80 bg-[#0e2a5c] text-[#f0b429] shadow-sm">
              <CalendarDays className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h1 className="font-display text-3xl font-extrabold text-[#0b1f44] sm:text-4xl">
                ตารางปฏิบัติการสอน
              </h1>
              <p className="mt-1.5 text-base text-[#223a5e]">
                ตารางคาบสอนและการปฏิบัติหน้าที่ในสถานศึกษา โรงเรียนจิตรลดาวิชาชีพ ปีการศึกษา 2569
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Semester 1/2569 */}
      <section className="mt-10">
        <div className="glass-pane rounded-3xl p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#0e2a5c]/10 pb-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1652b8]/12 text-[#1652b8]">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="font-display text-xl font-bold text-[#0b1f44] sm:text-2xl">
                {schedule.semester1.label}
              </h2>
            </div>
            <span className="rounded-full border border-[#1652b8]/22 bg-[#1652b8]/10 px-3.5 py-1 font-display text-xs font-semibold text-[#1652b8]">
              ข้อมูลปัจจุบัน
            </span>
          </div>

          <ScheduleViewerClient
            imageId={schedule.semester1.imageId}
            alt={schedule.semester1.alt}
            label={schedule.semester1.label}
          />
        </div>
      </section>

      {/* Semester 2/2569 Upcoming Frosted Pane */}
      <section className="mt-8">
        <div className="glass-pane-upcoming rounded-3xl p-6 sm:p-10">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#0e2a5c]/8 pb-5">
            <h2 className="font-display text-xl font-bold text-[#0b1f44] sm:text-2xl">
              {schedule.semester2.label}
            </h2>
            <span className="rounded-full border border-[#f0b429]/40 bg-[#fff8e1] px-3.5 py-1 font-display text-xs font-semibold text-[#7a5200]">
              รอการอัปเดต
            </span>
          </div>

          <div className="flex flex-col items-center justify-center py-10 text-center">
            <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#0e2a5c]/12 bg-white/80 text-[#526c8f]">
              <Hourglass className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="font-display text-xl font-bold text-[#0b1f44]">
              {schedule.semester2.placeholderTitle}
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[#526c8f] sm:text-base">
              {schedule.semester2.placeholderDescription}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
