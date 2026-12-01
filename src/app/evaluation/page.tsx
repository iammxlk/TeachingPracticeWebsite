import type { Metadata } from 'next';
import { ClipboardCheck, Clock } from 'lucide-react';
import { EvaluationBooksClient } from '@/components/DocumentGridClient';
import { GlassTileBackdrop } from '@/components/GlassTileBackdrop';
import { PORTFOLIO_DATA } from '@/data/portfolio';

export const metadata: Metadata = {
  title: 'แบบประเมินสมรรถนะวิชาชีพครู',
};

export default function EvaluationPage() {
  const semester1Books = PORTFOLIO_DATA.evaluations.semester1;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-8 pt-6 sm:px-6 sm:pt-10 lg:px-8">
      {/* Header */}
      <section className="relative overflow-hidden rounded-[2rem] border border-[#0e2a5c]/14 p-6 dark:border-sky-200/16 sm:p-10">
        <GlassTileBackdrop variant="banner" />
        <div className="relative z-10 flex items-start gap-4">
          <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-white/80 bg-[#0e2a5c] text-[#f0b429] shadow-sm dark:border-sky-200/25 dark:bg-[#1652b8]">
            <ClipboardCheck className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h1 className="font-display text-3xl font-extrabold text-[#0b1f44] dark:text-[#f4f8ff] sm:text-4xl">
              แบบประเมินสมรรถนะวิชาชีพครู
            </h1>
            <p className="mt-1.5 text-base text-[#223a5e] dark:text-[#d5e3f7]">
              เอกสารผลการประเมินการปฏิบัติการสอนในสถานศึกษาจากครูพี่เลี้ยงและอาจารย์นิเทศก์
            </p>
          </div>
        </div>
      </section>

      {/* Semester 1/2569 */}
      <section className="mt-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-bold text-[#0b1f44] dark:text-[#f2f6fc] sm:text-3xl">
            ภาคเรียนที่ 1 / 2569
          </h2>
          <span className="rounded-full border border-[#1652b8]/22 bg-[#1652b8]/10 px-4 py-1 font-display text-xs font-semibold text-[#1652b8] dark:border-sky-300/25 dark:bg-sky-400/15 dark:text-[#bae0ff]">
            ประเมินครบทั้ง 2 เล่ม
          </span>
        </div>

        <EvaluationBooksClient books={semester1Books} />
      </section>

      {/* Semester 2/2569 Upcoming */}
      <section className="mt-12">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-bold text-[#0b1f44] dark:text-[#f2f6fc] sm:text-3xl">
            ภาคเรียนที่ 2 / 2569
          </h2>
          <span className="rounded-full border border-[#f0b429]/40 bg-[#fff8e1] px-4 py-1 font-display text-xs font-semibold text-[#7a5200] dark:border-[#f0b429]/30 dark:bg-[#f0b429]/16 dark:text-[#fde68a]">
            รอการประเมินปลายภาคเรียน
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {[
            {
              title: 'แบบประเมินจากครูพี่เลี้ยง',
              desc: 'แบบประเมินผลการปฏิบัติการสอนโดยครูพี่เลี้ยง ประจำภาคเรียนที่ 2/2569 จะแสดงผลที่นี่เมื่อเสร็จสิ้นการฝึกสอน',
            },
            {
              title: 'แบบประเมินจากอาจารย์นิเทศก์',
              desc: 'แบบประเมินผลการปฏิบัติการสอนโดยอาจารย์นิเทศก์ ประจำภาคเรียนที่ 2/2569 จะแสดงผลที่นี่เมื่อเสร็จสิ้นการฝึกสอน',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="glass-pane-upcoming flex flex-col items-center justify-center rounded-3xl p-8 text-center"
            >
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#0e2a5c]/12 bg-white/80 text-[#526c8f] dark:border-sky-200/15 dark:bg-[#102447]/80 dark:text-[#96b0d2]">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-lg font-bold text-[#0b1f44] dark:text-[#f2f6fc]">
                {item.title}
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#526c8f] dark:text-[#9cb4d4]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
