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
      <section className="relative overflow-hidden rounded-[2rem] border border-[#0e2a5c]/14 p-6 sm:p-10">
        <GlassTileBackdrop variant="banner" />
        <div className="relative z-10 flex items-start gap-4">
          <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-white/80 bg-[#0e2a5c] text-[#f0b429] shadow-sm">
            <ClipboardCheck className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h1 className="font-display text-3xl font-extrabold text-[#0b1f44] sm:text-4xl">
              แบบประเมินสมรรถนะวิชาชีพครู
            </h1>
            <p className="mt-1.5 text-base text-[#223a5e]">
              เอกสารผลการประเมินการปฏิบัติการสอนในสถานศึกษาจากครูพี่เลี้ยงและอาจารย์นิเทศก์
            </p>
          </div>
        </div>
      </section>

      {/* Semester 1/2569 */}
      <section className="mt-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-bold text-[#0b1f44] sm:text-3xl">
            ภาคเรียนที่ 1 / 2569
          </h2>
          <span className="rounded-full border border-[#1652b8]/22 bg-[#1652b8]/10 px-4 py-1 font-display text-xs font-semibold text-[#1652b8]">
            ประเมินครบทั้ง 2 เล่ม
          </span>
        </div>

        <EvaluationBooksClient books={semester1Books} />
      </section>

      {/* Semester 2/2569 Upcoming */}
      <section className="mt-12">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-bold text-[#0b1f44] sm:text-3xl">
            ภาคเรียนที่ 2 / 2569
          </h2>
          <span className="rounded-full border border-[#f0b429]/40 bg-[#fff8e1] px-4 py-1 font-display text-xs font-semibold text-[#7a5200]">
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
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#0e2a5c]/12 bg-white/80 text-[#526c8f]">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-lg font-bold text-[#0b1f44]">
                {item.title}
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#526c8f]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
