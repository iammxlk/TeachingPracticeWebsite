'use client';

import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { DriveImage } from '@/components/DriveImage';

export interface LightboxItem {
  id: string;
  fileId?: string;
  fullUrl?: string;
  viewUrl?: string;
  caption: string;
  meta?: string;
}

interface ImageLightboxProps {
  items: LightboxItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function ImageLightbox({
  items,
  currentIndex,
  onClose,
  onNavigate,
}: ImageLightboxProps) {
  const isOpen = currentIndex !== null && items[currentIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && items.length > 1) {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      } else if (e.key === 'ArrowRight' && items.length > 1) {
        onNavigate((currentIndex + 1) % items.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, currentIndex, items.length, onClose, onNavigate]);

  if (!isOpen || currentIndex === null) return null;

  const active = items[currentIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={active.caption}
      className="lightbox-enter fixed inset-0 z-50 flex flex-col justify-between bg-[#0b1f44]/85 p-4 backdrop-blur-xl sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Top Bar */}
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
        <div className="min-w-0 text-white">
          <p className="truncate font-display text-sm font-semibold sm:text-base">
            {active.caption}
          </p>
          <p className="text-xs text-sky-200 tabular-nums">
            {active.meta ? `${active.meta} · ` : ''}
            ภาพที่ {currentIndex + 1} จาก {items.length}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {active.viewUrl ? (
            <a
              href={active.viewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-11 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/20"
            >
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              เปิดต้นฉบับ
            </a>
          ) : null}
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่างแสดงภาพ"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/12 text-white transition-colors hover:bg-white/25"
          >
            <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Image Frame */}
      <div className="relative mx-auto my-4 flex min-h-0 w-full max-w-6xl flex-1 items-center justify-center">
        {items.length > 1 ? (
          <button
            type="button"
            onClick={() =>
              onNavigate((currentIndex - 1 + items.length) % items.length)
            }
            aria-label="ภาพก่อนหน้า"
            className="absolute left-0 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#0b1f44]/70 text-white backdrop-blur-md transition-colors hover:bg-cobalt sm:left-2"
          >
            <ChevronLeft className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
          </button>
        ) : null}

        <div className="flex h-full max-h-[76vh] w-full max-w-4xl items-center justify-center overflow-hidden rounded-3xl border border-white/20 bg-[#08152e]/70 p-2">
          <DriveImage
            fileId={active.fileId}
            src={active.fullUrl}
            alt={active.caption}
            width={1600}
            priority
            className="h-full max-h-[72vh] w-full object-contain"
          />
        </div>

        {items.length > 1 ? (
          <button
            type="button"
            onClick={() => onNavigate((currentIndex + 1) % items.length)}
            aria-label="ภาพถัดไป"
            className="absolute right-0 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#0b1f44]/70 text-white backdrop-blur-md transition-colors hover:bg-cobalt sm:right-2"
          >
            <ChevronRight className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
          </button>
        ) : null}
      </div>

      {/* Bottom Dot Progress */}
      {items.length > 1 && items.length <= 24 ? (
        <div className="mx-auto flex flex-wrap items-center justify-center gap-1.5">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(idx)}
              aria-label={`ไปยังภาพที่ ${idx + 1}`}
              className={`h-2 rounded-full transition-[width,background-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                idx === currentIndex
                  ? 'w-7 bg-gold'
                  : 'w-2 bg-white/35 hover:bg-white/65'
              }`}
            />
          ))}
        </div>
      ) : (
        <div className="h-2" />
      )}
    </div>
  );
}
