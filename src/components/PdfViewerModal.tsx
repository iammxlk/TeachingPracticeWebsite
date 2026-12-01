'use client';

import { useEffect } from 'react';
import { ExternalLink, FileText, X } from 'lucide-react';
import { getDrivePdfPreviewUrl, getDriveViewUrl } from '@/lib/google-drive';

interface PdfViewerModalProps {
  isOpen: boolean;
  title: string;
  subtitle?: string;
  fileId: string | null;
  onClose: () => void;
}

export function PdfViewerModal({
  isOpen,
  title,
  subtitle,
  fileId,
  onClose,
}: PdfViewerModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !fileId) return null;

  const previewUrl = getDrivePdfPreviewUrl(fileId);
  const directUrl = getDriveViewUrl(fileId);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b1f44]/72 p-3 backdrop-blur-md sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/30 bg-white/95 shadow-2xl backdrop-blur-2xl">
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0e2a5c]/10 bg-[#0e2a5c] px-4 py-3.5 text-white sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/12 text-[#f0b429]">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3
                id="pdf-modal-title"
                className="truncate font-display text-base font-semibold text-white sm:text-lg"
              >
                {title}
              </h3>
              {subtitle ? (
                <p className="truncate text-xs text-sky-200">{subtitle}</p>
              ) : null}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={directUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/12 px-3.5 py-1.5 font-display text-xs font-medium text-white transition-colors hover:bg-white/22"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              เปิดในแท็บใหม่
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="ปิดหน้าต่างเอกสาร"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/25"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Embedded Drive PDF Frame */}
        <div className="relative flex-grow bg-[#eef4fc] p-2 dark:bg-[#09172f] sm:p-4">
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm font-medium text-[#526c8f] dark:text-[#96b0d2]">
            กำลังโหลดเอกสาร PDF จาก Google Drive...
          </div>
          <iframe
            src={previewUrl}
            title={title}
            allow="autoplay"
            className="relative z-10 h-full w-full rounded-2xl border border-[#0e2a5c]/12 bg-white dark:border-sky-200/20"
          />
        </div>
      </div>
    </div>
  );
}
