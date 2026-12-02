import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import { Reveal } from '@/components/motion/Reveal';
import { PageBanner } from '@/components/PageBanner';
import { CourseRegister, PlanShelf, courseAnchor, type CourseEntry } from '@/components/RouteEvidence';
import { LessonPlansClient } from '@/components/DocumentGridClient';
import { PORTFOLIO_DATA } from '@/data/portfolio';

export const metadata: Metadata = {
  title: 'แผนการจัดการเรียนรู้',
};

/** Semester divider: the label on a hairline that runs to the container edge. */
function SemesterRule({ label }: { label: string }) {
  return (
    <div className="mb-8 flex items-center gap-5">
      <h2 className="shrink-0 font-display text-2xl font-bold text-ink sm:text-3xl">{label}</h2>
      <span aria-hidden="true" className="h-px flex-1 bg-hairline-strong" />
    </div>
  );
}

/** Course heading shared by every course block: code above, name below. */
function CourseHead({ code, name }: { code: string; name: string }) {
  return (
    <div className="min-w-0">
      <p className="course-code-md tabular-nums">{code}</p>
      <h3 className="mt-1.5 font-display text-xl font-bold leading-[1.35] text-ink sm:text-2xl">{name}</h3>
    </div>
  );
}

export default function LessonPlansPage() {
  const { semester1, semester2 } = PORTFOLIO_DATA.lessonPlans;

  const register: CourseEntry[] = [
    {
      code: semester1.courseCode,
      name: semester1.courseName,
      semester: 'ภาค 1/2569',
      status: `แผน ${semester1.units.length} เล่ม + ฉบับรวมเล่ม`,
      ready: true,
    },
    ...semester2.courses.map((course) => ({
      code: course.code,
      name: course.name,
      semester: 'ภาค 2/2569',
      status: semester2.status,
      ready: false,
    })),
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 pb-8 pt-6 sm:px-6 sm:pt-10 lg:px-8">
      <PageBanner
        title="แผนการจัดการเรียนรู้"
        description="รวบรวมเอกสารแผนการสอนฉบับรวมเล่มและรายหน่วย เปิดอ่านไฟล์ PDF ได้โดยตรงภายในหน้าเว็บ"
        aside={<CourseRegister courses={register} />}
      />

      {/* Semester 1/2569 */}
      <Reveal as="section" className="mt-14">
        <SemesterRule label={semester1.label} />

        <div id={courseAnchor(semester1.courseCode)} className="scroll-mt-24">
          <div className="mb-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <CourseHead code={semester1.courseCode} name={semester1.courseName} />
            <PlanShelf units={semester1.units} bundleLabel={semester1.fullBundle.title} />
          </div>

          <LessonPlansClient fullBundle={semester1.fullBundle} units={semester1.units} />
        </div>
      </Reveal>

      {/* Semester 2/2569: assigned courses whose plans are still being written */}
      <Reveal as="section" className="mt-16">
        <SemesterRule label={semester2.label} />

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {semester2.courses.map((course) => (
            <li
              key={course.code}
              id={courseAnchor(course.code)}
              className="plan-draft glass-pane-quiet scroll-mt-24 rounded-3xl p-6 sm:p-8"
            >
              <div className="flex items-end justify-between gap-6">
                <div className="min-w-0">
                  <CourseHead code={course.code} name={course.name} />
                  <p className="mt-4 inline-flex items-center gap-2 font-display text-sm font-semibold text-gold-ink">
                    <span aria-hidden="true" className="h-2.5 w-2.5 rounded-[2px] bg-gold" />
                    {semester2.status}
                  </p>
                </div>
                {/* Empty spines: the shelf this course's plans will fill */}
                <div className="ghost-shelf hidden sm:flex" aria-hidden="true">
                  {[60, 48, 54, 42].map((h, i) => (
                    <span key={i} className="ghost-spine" style={{ '--spine-h': `${h}px` } as CSSProperties} />
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
