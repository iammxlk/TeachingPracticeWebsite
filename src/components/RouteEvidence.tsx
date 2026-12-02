import type { CSSProperties } from 'react';
import { ArrowDown, ClipboardCheck } from 'lucide-react';
import { DriveImage } from '@/components/DriveImage';
import type { EvaluationBook, LessonPlanUnit } from '@/data/portfolio';
import type { WeeklyFolderGroup } from '@/lib/teaching-log-parser';

/**
 * Evidence pieces that give each inner route its own header. Each one shows a
 * real artifact of that route, not an icon standing in for it.
 */

/** /schedule: the actual timetable, pinned to the facade like a sheet. */
export function TimetablePlate({ imageId, alt, label }: { imageId: string; alt: string; label: string }) {
  return (
    <a href="#semester-1" className="timetable-plate group block">
      <figure className="timetable-plate-sheet">
        <div className="aspect-[16/10] overflow-hidden rounded-[10px] border border-hairline bg-pane-solid">
          <DriveImage
            fileId={imageId}
            alt={alt}
            width={900}
            priority
            className="h-full w-full object-cover object-left-top"
          />
        </div>
        <figcaption className="mt-3 flex items-center justify-between gap-3 px-1 text-sm">
          <span className="font-display font-semibold text-ink">{label}</span>
          <span className="inline-flex items-center gap-1 font-display font-semibold text-accent">
            ดูฉบับเต็ม
            <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          </span>
        </figcaption>
      </figure>
    </a>
  );
}

/** /lesson-plans: the course code at display size, as it is printed on the plans. */
export function CourseMark({ code, name }: { code: string; name: string }) {
  return (
    <div className="banner-plate lg:ml-auto lg:w-fit lg:text-right">
      <p className="course-code tabular-nums">{code}</p>
      <p className="mt-2 font-display text-lg font-semibold text-accent">{name}</p>
    </div>
  );
}

// Spine heights in px: books of a set are never all the same height.
const SPINE_HEIGHTS = [88, 76, 82, 72, 86, 78, 74, 84, 80];

/** /lesson-plans: the set of plans as a shelf of glass spines, each one a jump link. */
export function PlanShelf({ units, bundleLabel }: { units: readonly LessonPlanUnit[]; bundleLabel: string }) {
  return (
    <nav aria-label="ไปยังแผนการสอนรายเล่ม" className="banner-plate w-full !pb-0 sm:w-fit">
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
