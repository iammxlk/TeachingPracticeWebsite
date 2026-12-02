import type { CSSProperties } from 'react';
import { ClipboardCheck } from 'lucide-react';
import type { EvaluationBook, LessonPlanUnit } from '@/data/portfolio';
import type { WeeklyFolderGroup } from '@/lib/teaching-log-parser';

/**
 * Evidence pieces that give each inner route its own header. Each one shows a
 * real artifact of that route, not an icon standing in for it.
 */

// The school day as printed on the CDTI timetable: eight periods with a
// lunch break between the fourth and the fifth.
const DAYS = ['จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.'];
const PERIODS = [1, 2, 3, 4, 5, 6, 7, 8];

/**
 * /schedule: the shape of the teaching week as glass blocks, five days by
 * eight periods with the lunch break as a gap. The cells claim no lessons;
 * a pointer lights them one block at a time.
 */
export function WeekGrid() {
  return (
    <figure className="banner-plate lg:ml-auto lg:w-fit">
      <div className="week-grid" aria-hidden="true">
        <span />
        {PERIODS.map((p) => (
          <span key={p} className="week-grid-head tabular-nums" data-after-lunch={p === 5 ? '' : undefined}>
            {p}
          </span>
        ))}
        {DAYS.map((day) => (
          <div key={day} className="week-grid-row">
            <span className="week-grid-day">{day}</span>
            {PERIODS.map((p) => (
              <span
                key={p}
                className="week-grid-cell"
                data-after-lunch={p === 5 ? '' : undefined}
                data-pm={p >= 5 ? '' : undefined}
                style={{ '--p': p - 1 } as CSSProperties}
              />
            ))}
          </div>
        ))}
      </div>
      <figcaption className="mt-4 text-sm leading-relaxed text-ink-2">
        <span className="font-display font-semibold text-ink">คาบที่ 1–8</span>{' '}
        <span className="tabular-nums">08.30–17.30 น.</span>
        <span className="block tabular-nums">พักกลางวัน 12.30–13.30 น.</span>
      </figcaption>
    </figure>
  );
}

export interface CourseEntry {
  code: string;
  name: string;
  semester: string;
  status: string;
  ready: boolean;
}

/** Anchor id for a course section on /lesson-plans. */
export const courseAnchor = (code: string) => `course-${code}`;

/** /lesson-plans: the register of courses taught, by code, as a school prints it. */
export function CourseRegister({ courses }: { courses: readonly CourseEntry[] }) {
  return (
    <nav aria-label="รายวิชาที่รับผิดชอบสอน" className="banner-plate !py-2">
      <ol className="divide-y divide-hairline">
        {courses.map((course) => (
          <li key={course.code}>
            <a href={`#${courseAnchor(course.code)}`} className="course-row group">
              <span className="course-code-sm tabular-nums">{course.code}</span>
              <span className="min-w-0">
                <span className="block font-display text-sm font-semibold leading-snug text-ink group-hover:text-accent">
                  {course.name}
                </span>
                <span className="mt-0.5 flex items-center gap-2 text-xs text-ink-2">
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-[2px] ${course.ready ? 'bg-sky' : 'bg-gold'}`}
                  />
                  {course.semester} · {course.status}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

// Spine heights in px: books of a set are never all the same height.
const SPINE_HEIGHTS = [88, 76, 82, 72, 86, 78, 74, 84, 80];

/** /lesson-plans: the set of plans as a shelf of glass spines, each one a jump link. */
export function PlanShelf({ units, bundleLabel }: { units: readonly LessonPlanUnit[]; bundleLabel: string }) {
  return (
    <nav aria-label="ไปยังแผนการสอนรายเล่ม">
      <ol className="plan-shelf">
        <li>
          <a href="#plan-bundle" className="plan-spine plan-spine--bundle" style={{ '--spine-h': '96px' } as CSSProperties}>
            <span className="plan-spine-label">รวม</span>
            <span className="sr-only">{bundleLabel}</span>
          </a>
        </li>
        {units.map((unit, i) => (
          <li key={unit.id}>
            <a
              href={`#${unit.id}`}
              className="plan-spine"
              data-project={unit.isProject ? '' : undefined}
              style={{ '--spine-h': `${SPINE_HEIGHTS[i % SPINE_HEIGHTS.length]}px` } as CSSProperties}
            >
              <span className="plan-spine-label tabular-nums" aria-hidden="true">
                {unit.isProject ? 'MP' : String(i + 1).padStart(2, '0')}
              </span>
              <span className="sr-only">
                {unit.title} {unit.subtitle}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** /evaluation: the two evaluators' seals, which are what the page certifies. */
export function EvaluatorSeals({ books }: { books: readonly EvaluationBook[] }) {
  return (
    <ul className="banner-plate flex justify-center gap-x-6 sm:gap-x-10 lg:ml-auto lg:w-fit">
      {books.map((book, i) => (
        <li key={book.id}>
          <a href={`#${book.id}`} className="group flex w-32 flex-col items-center gap-4 text-center sm:w-36">
            <span className="eval-seal eval-seal--lg" data-tilt={i % 2 ? 'right' : undefined} aria-hidden="true">
              <ClipboardCheck className="h-8 w-8" strokeWidth={1.75} />
            </span>
            <span>
              <span className="block font-display text-base font-bold text-ink group-hover:text-accent">
                {book.evaluatorRole}
              </span>
              <span className="mt-0.5 block text-sm text-ink-2">{book.bookLabel} · ประเมินแล้ว</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** /teaching-log: every practicum week as one glass cell, lit where a photo folder exists. */
export function WeekStrip({ folders }: { folders: readonly WeeklyFolderGroup[] }) {
  const byWeek = new Map(folders.map((f) => [f.week, f]));
  const total = Math.max(48, ...folders.map((f) => f.week));
  const withPhotos = folders.filter((f) => f.folderIds.length > 0).length;
  const weeks = Array.from({ length: total }, (_, i) => i + 1);

  return (
    <figure className="banner-plate">
      <div
        role="img"
        aria-label={`สัปดาห์ที่มีโฟลเดอร์ภาพถ่าย ${withPhotos} จาก ${total} สัปดาห์`}
        className="week-strip"
        style={{ '--weeks': total } as CSSProperties}
      >
        {weeks.map((w) => {
          const folder = byWeek.get(w);
          const lit = folder && folder.folderIds.length > 0;
          return (
            <span
              key={w}
              className="week-cell"
              data-lit={lit ? folder.semester : undefined}
              title={folder ? `${folder.label} · ${folder.dateRangeLabel}` : `สัปดาห์ที่ ${w}`}
            />
          );
        })}
      </div>
      <figcaption className="mt-3 flex items-center justify-center gap-4 text-sm text-ink-2 sm:justify-between">
        <span className="hidden tabular-nums sm:inline">สัปดาห์ที่ 1</span>
        <span className="font-display font-semibold text-ink tabular-nums">
          มีภาพถ่าย {withPhotos} จาก {total} สัปดาห์
        </span>
        <span className="hidden tabular-nums sm:inline">สัปดาห์ที่ {total}</span>
      </figcaption>
    </figure>
  );
}
