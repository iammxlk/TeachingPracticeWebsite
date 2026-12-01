import type { Metadata } from 'next';
import { Reveal } from '@/components/motion/Reveal';
import { ClipboardCheck, Clock } from 'lucide-react';
import { EvaluationBooksClient } from '@/components/DocumentGridClient';
import { PageBanner } from '@/components/PageBanner';
import { PORTFOLIO_DATA } from '@/data/portfolio';

export const metadata: Metadata = {
  title: 'แบบประเมินสมรรถนะวิชาชีพครู',
};

export default function EvaluationPage() {
  const semester1Books = PORTFOLIO_DATA.evaluations.semester1;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-8 pt-6 sm:px-6 sm:pt-10 lg:px-8">
      {/* Header */}
      <PageBanner
        title="แบบประเมินสมรรถนะวิชาชีพครู"
        icon={ClipboardCheck}
        description="เอกสารผลการประเมินการปฏิบัติการสอนในสถานศึกษาจากครูพี่เลี้ยงและอาจารย์นิเทศก์"
        coords={['Mentor teacher', 'University supervisor', `Academic Year ${PORTFOLIO_DATA.academicYear}`]}
      />

      {/* Semester 1/2569 */}
      <Reveal as="section" className="mt-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            ภาคเรียนที่ 1 / 2569
          </h2>
          <span className="rounded-full border border-hairline-strong bg-cobalt/10 px-4 py-1 font-display text-xs font-semibold text-accent">
            ประเมินครบทั้ง 2 เล่ม
          </span>
        </div>

        <EvaluationBooksClient books={semester1Books} />
      </Reveal>

      {/* Semester 2/2569 Upcoming */}
      <Reveal as="section" className="mt-12">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            ภาคเรียนที่ 2 / 2569
          </h2>
          <span className="rounded-full border border-gold/45 bg-gold-soft px-4 py-1 font-display text-xs font-semibold text-gold-ink">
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
              className="glass-pane-quiet flex flex-col items-center justify-center rounded-3xl p-8 text-center"
            >
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-hairline bg-pane text-ink-3">
                <Clock className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h3 className="font-display text-lg font-bold text-ink">
                {item.title}
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-3">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
