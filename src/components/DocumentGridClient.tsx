'use client';

import { useState } from 'react';
import {
  BookMarked,
  Code2,
  ExternalLink,
  Eye,
  FileText,
  UserCheck,
  UsersRound,
} from 'lucide-react';
import { PdfViewerModal } from '@/components/PdfViewerModal';
import { getDriveViewUrl } from '@/lib/google-drive';
import type { EvaluationBook, LessonPlanUnit } from '@/data/portfolio';

interface ActivePdf {
  title: string;
  subtitle?: string;
  fileId: string;
}

interface LessonPlansClientProps {
  fullBundle: {
    title: string;
    subtitle: string;
    fileId: string;
  };
  units: readonly LessonPlanUnit[];
}

export function LessonPlansClient({ fullBundle, units }: LessonPlansClientProps) {
  const [activePdf, setActivePdf] = useState<ActivePdf | null>(null);

  return (
    <>
      {/* Featured Complete Bundle */}
      <div className="glass-pane glass-pane-interactive mb-8 rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#f0b429]/40 bg-[#f0b429]/18 text-[#8f6000] dark:border-[#f0b429]/35 dark:text-[#f0b429]">
              <BookMarked className="h-7 w-7" aria-hidden="true" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-xl font-bold text-[#0b1f44] dark:text-[#f2f6fc] sm:text-2xl">
                  {fullBundle.title}
                </h3>
                <span className="rounded-full border border-[#1652b8]/25 bg-[#1652b8]/10 px-3 py-0.5 font-display text-xs font-semibold text-[#1652b8] dark:border-sky-300/25 dark:bg-sky-400/15 dark:text-[#bae0ff]">
                  ฉบับสมบูรณ์
                </span>
              </div>
              <p className="mt-1 text-sm text-[#526c8f] dark:text-[#9cb4d4] sm:text-base">
                {fullBundle.subtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                setActivePdf({
                  title: fullBundle.title,
                  subtitle: fullBundle.subtitle,
                  fileId: fullBundle.fileId,
                })
              }
              className="btn-cdti-primary inline-flex items-center gap-2 rounded-full px-6 py-3 font-display text-sm font-semibold"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              เปิดดูไฟล์รวมเล่ม
            </button>
            <a
              href={getDriveViewUrl(fullBundle.fileId)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="เปิดไฟล์รวมเล่มใน Google Drive"
              className="btn-cdti-glass inline-flex h-11 w-11 items-center justify-center rounded-full"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Individual Lesson Plan Units */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {units.map((unit, idx) => (
          <div
            key={unit.id}
            className={`glass-pane glass-pane-interactive flex flex-col justify-between rounded-2xl p-5 ${
              unit.isProject
                ? 'bg-gradient-to-br from-white/90 via-white/80 to-[#fff3cf]/75 dark:from-[#12274c]/85 dark:via-[#102447]/80 dark:to-[#3b2d0a]/65'
                : ''
            }`}
          >
            <div>
              <div className="mb-4 flex items-center justify-between gap-2">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                    unit.isProject
                      ? 'border-[#f0b429]/40 bg-[#f0b429]/20 text-[#8f6000] dark:border-[#f0b429]/35 dark:text-[#f0b429]'
                      : 'border-[#1652b8]/18 bg-[#1652b8]/10 text-[#1652b8] dark:border-sky-300/20 dark:bg-sky-400/15 dark:text-[#64b2f6]'
                  }`}
                >
                  {unit.isProject ? (
                    <Code2 className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  )}
                </span>
                <span className="font-display text-xs font-semibold text-[#526c8f] tabular-nums dark:text-[#8ea7c9]">
                  {String(idx + 1).padStart(2, '0')} / {String(units.length).padStart(2, '0')}
                </span>
              </div>

              <h4 className="font-display text-base font-bold text-[#0b1f44] dark:text-[#f2f6fc]">
                {unit.title}
              </h4>
              <p className="mt-1 text-sm text-[#526c8f] dark:text-[#9cb4d4]">
                {unit.subtitle}
              </p>
            </div>

            <div className="mt-5 flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActivePdf({
                    title: unit.title,
                    subtitle: unit.subtitle,
                    fileId: unit.fileId,
                  })
                }
                className="btn-cdti-glass inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-3.5 py-2 font-display text-xs font-semibold"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                เปิดดูเอกสาร
              </button>
              <a
                href={getDriveViewUrl(unit.fileId)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`เปิด ${unit.title} ในแท็บใหม่`}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#0e2a5c]/12 bg-white/75 text-[#334e73] transition-colors hover:border-[#1652b8]/35 hover:text-[#1652b8] dark:border-sky-200/18 dark:bg-[#102447]/80 dark:text-[#c2d4ee] dark:hover:border-sky-300/40 dark:hover:text-[#64b2f6]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        ))}
      </div>

      <PdfViewerModal
        isOpen={activePdf !== null}
        title={activePdf?.title ?? ''}
        subtitle={activePdf?.subtitle}
        fileId={activePdf?.fileId ?? null}
        onClose={() => setActivePdf(null)}
      />
    </>
  );
}

interface EvaluationBooksClientProps {
  books: readonly EvaluationBook[];
}

export function EvaluationBooksClient({ books }: EvaluationBooksClientProps) {
  const [activePdf, setActivePdf] = useState<ActivePdf | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {books.map((book, idx) => {
          const isMentor = idx === 0;
          return (
            <div
              key={book.id}
              className="glass-pane glass-pane-interactive flex flex-col justify-between rounded-3xl p-6 sm:p-8"
            >
              <div>
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${
                      isMentor
                        ? 'border-[#1652b8]/22 bg-[#1652b8]/12 text-[#1652b8] dark:border-sky-300/22 dark:bg-sky-400/15 dark:text-[#64b2f6]'
                        : 'border-[#f0b429]/40 bg-[#f0b429]/18 text-[#8f6000] dark:border-[#f0b429]/35 dark:text-[#f0b429]'
                    }`}
                  >
                    {isMentor ? (
                      <UsersRound className="h-6 w-6" aria-hidden="true" />
                    ) : (
                      <UserCheck className="h-6 w-6" aria-hidden="true" />
                    )}
                  </span>
                  <span className="rounded-full border border-[#0e2a5c]/14 bg-white/80 px-3 py-1 font-display text-xs font-semibold text-[#0e2a5c] dark:border-sky-200/20 dark:bg-[#102447]/85 dark:text-[#e2eeff]">
                    {book.bookLabel} · ดำเนินการแล้ว
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#0b1f44] dark:text-[#f2f6fc]">
                  {book.title}
                </h3>

                <div className="mt-4 rounded-2xl border border-[#0e2a5c]/10 bg-[#f2f6fd]/80 p-4 dark:border-sky-200/12 dark:bg-[#102447]/70">
                  <p className="font-display text-sm font-semibold text-[#0e2a5c] dark:text-[#f2f6fc]">
                    ผู้ประเมิน: {book.evaluatorRole}
                  </p>
                  <p className="mt-0.5 text-sm text-[#526c8f] dark:text-[#9cb4d4]">
                    {book.evaluatorName}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    setActivePdf({
                      title: `${book.title} (${book.evaluatorRole})`,
                      subtitle: book.evaluatorName,
                      fileId: book.fileId,
                    })
                  }
                  className="btn-cdti-primary inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 font-display text-sm font-semibold"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  เปิดดูเอกสารแบบประเมิน
                </button>
                <a
                  href={getDriveViewUrl(book.fileId)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`เปิด${book.bookLabel}ในแท็บใหม่`}
                  className="btn-cdti-glass inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      <PdfViewerModal
        isOpen={activePdf !== null}
        title={activePdf?.title ?? ''}
        subtitle={activePdf?.subtitle}
        fileId={activePdf?.fileId ?? null}
        onClose={() => setActivePdf(null)}
      />
    </>
  );
}
