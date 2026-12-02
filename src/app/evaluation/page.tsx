import type { Metadata } from 'next';
import { Reveal } from '@/components/motion/Reveal';
import { EvaluationBooksClient } from '@/components/DocumentGridClient';
import { PageBanner } from '@/components/PageBanner';
import { EvaluatorSeals } from '@/components/RouteEvidence';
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
        description="เอกสารผลการประเมินการปฏิบัติการสอนในสถานศึกษาจากครูพี่เลี้ยงและอาจารย์นิเทศก์"
        aside={<EvaluatorSeals books={semester1Books} />}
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
          <p className="inline-flex items-center gap-2 font-display text-sm font-semibold text-gold-ink">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-[2px] bg-gold" />
            รอการประเมินปลายภาคเรียน
          </p>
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
              className="plan-draft glass-pane-quiet flex items-start justify-between gap-6 rounded-3xl p-6 sm:p-8"
            >
              <div className="min-w-0">
                <h3 className="font-display text-xl font-bold text-ink">{item.title}</h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-2 sm:text-base">{item.desc}</p>
              </div>
              {/* The seal that will be pressed here at the end of the semester */}
              <span aria-hidden="true" className="ghost-seal" />
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
