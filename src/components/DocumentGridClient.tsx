'use client';

import { useState } from 'react';
import {
  BookMarked,
  ClipboardCheck,
  Code2,
  ExternalLink,
  Eye,
  FileText,
} from 'lucide-react';
import { EvidenceField } from '@/components/EvidenceField';
import { Reveal } from '@/components/motion/Reveal';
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
      <div id="plan-bundle" className="glass-pane glass-pane-interactive mb-8 scroll-mt-24 rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-gold/45 bg-gold-soft text-gold-ink">
              <BookMarked className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
                  {fullBundle.title}
                </h3>
                <span className="rounded-full border border-hairline-strong bg-cobalt/10 px-3 py-0.5 font-display text-xs font-semibold text-accent">
                  ฉบับสมบูรณ์
                </span>
              </div>
              <p className="mt-1 text-sm text-ink-3 sm:text-base">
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
              className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 font-display text-sm font-semibold"
            >
              <Eye className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              เปิดดูไฟล์รวมเล่ม
            </button>
            <a
              href={getDriveViewUrl(fullBundle.fileId)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="เปิดไฟล์รวมเล่มใน Google Drive"
              className="btn-glass inline-flex h-11 w-11 items-center justify-center rounded-full"
            >
              <ExternalLink className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Individual lesson plans: one glass panel, cells divided by hairlines */}
      <div className="relative isolate">
      <EvidenceField side="left" className="inset-x-0 bottom-6 -top-6" />
      <div className="glass-pane glass-pane--clear grid grid-cols-1 overflow-hidden rounded-3xl sm:grid-cols-2">
        {units.map((unit, idx) => (
          <Reveal
            key={unit.id}
            id={unit.id}
            variant="deal"
            delay={idx * 60}
            className={`block-cell flex scroll-mt-24 flex-wrap items-center gap-x-4 gap-y-3 p-5 transition-colors duration-300 hover:bg-pane-strong ${
              unit.isProject ? 'bg-gold-soft/60' : ''
            }`}
          >
            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[7px] border ${
                unit.isProject
                  ? 'border-gold/45 bg-gold-soft text-gold-ink'
                  : 'border-hairline-strong bg-cobalt/10 text-accent'
              }`}
            >
              {unit.isProject ? (
                <Code2 className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <FileText className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              )}
            </span>

            <div className="min-w-[12rem] flex-1">
              <h4 className="font-display text-base font-bold leading-[1.35] text-ink">
                {unit.title}
              </h4>
              <p className="mt-0.5 text-sm text-ink-3">{unit.subtitle}</p>
            </div>

            <div className="ml-auto flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActivePdf({
                    title: unit.title,
                    subtitle: unit.subtitle,
                    fileId: unit.fileId,
                  })
                }
                className="btn-glass inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 font-display text-xs font-semibold"
              >
                <Eye className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                เปิดดูเอกสาร
              </button>
              <a
                href={getDriveViewUrl(unit.fileId)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`เปิด ${unit.title} ในแท็บใหม่`}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-hairline bg-pane text-ink-2 transition-colors hover:border-hairline-strong hover:text-accent"
              >
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        ))}
      </div>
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
          return (
            <div
              key={book.id}
              id={book.id}
              className="glass-pane glass-pane-interactive relative scroll-mt-24 flex flex-col justify-between overflow-clip rounded-3xl p-6 sm:p-8"
            >
              <Reveal
                variant="stamp"
                delay={250 + idx * 150}
                className="pointer-events-none absolute right-5 top-5 sm:right-7 sm:top-7"
              >
                <span className="eval-seal" aria-hidden="true">
                  <ClipboardCheck className="h-6 w-6" strokeWidth={1.75} />
                </span>
              </Reveal>
              <div className="pr-20">
                <h3 className="font-display text-2xl font-bold leading-[1.25] text-ink">
                  {book.evaluatorRole}
                </h3>
                <p className="mt-1 text-base text-ink-2">{book.evaluatorName}</p>
                <p className="mt-4 text-sm text-ink-3">
                  {book.bookLabel} · {book.title}
                </p>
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
                  className="btn-primary inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 font-display text-sm font-semibold"
                >
                  <Eye className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  เปิดดูเอกสารแบบประเมิน
                </button>
                <a
                  href={getDriveViewUrl(book.fileId)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`เปิด${book.bookLabel}ในแท็บใหม่`}
                  className="btn-glass inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
                >
                  <ExternalLink className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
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
