'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import {
  AlertCircle,
  Expand,
  ExternalLink,
  FolderOpen,
  Image as ImageIcon,
  RefreshCw,
} from 'lucide-react';
import { DriveImage } from '@/components/DriveImage';
import { EvidenceField } from '@/components/EvidenceField';
import type {
  DrivePhotoFile,
  WeeklyFolderGroup,
} from '@/lib/teaching-log-parser';

interface WeeklyGalleryPanelProps {
  weeks: WeeklyFolderGroup[];
  selectedWeek: number | null;
  photosByWeek: Record<number, DrivePhotoFile[]>;
  loadingWeek: number | null;
  errorWeek: string | null;
  onSelectWeek: (week: number) => void;
  onRetryWeek: (week: number) => void;
  onOpenLightbox: (photos: DrivePhotoFile[], index: number, weekLabel: string) => void;
}

export function WeeklyGalleryPanel({
  weeks,
  selectedWeek,
  photosByWeek,
  loadingWeek,
  errorWeek,
  onSelectWeek,
  onRetryWeek,
  onOpenLightbox,
}: WeeklyGalleryPanelProps) {
  // Swap motion only follows the visitor's own week picks, never first load.
  const userPick = useRef(false);
  const activeWeekObj = weeks.find((w) => w.week === selectedWeek) ?? weeks[0] ?? null;

  useEffect(() => {
    if (activeWeekObj && selectedWeek !== activeWeekObj.week) {
      onSelectWeek(activeWeekObj.week);
    }
  }, [activeWeekObj, selectedWeek, onSelectWeek]);

  if (weeks.length === 0) {
    return (
      <div className="glass-pane-quiet rounded-3xl p-8 text-center text-ink-3">
        ไม่พบรายการโฟลเดอร์ภาพรายสัปดาห์ในภาคเรียนที่เลือก
      </div>
    );
  }

  const currentPhotos = activeWeekObj ? (photosByWeek[activeWeekObj.week] ?? []) : [];
  const isLoading = activeWeekObj !== null && loadingWeek === activeWeekObj.week;

  return (
    <div className="glass-pane glass-pane--clear relative isolate overflow-hidden rounded-3xl p-5 sm:p-8">
      {/* Light and a glass course in the header band, beside the title */}
      <EvidenceField side="right" className="archive-field inset-x-0 top-0 h-44 sm:h-40" />

      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
            คลังภาพถ่ายแยกตามโฟลเดอร์รายสัปดาห์
          </h3>
          <p className="mt-1 text-sm text-ink-3">
            ดึงภาพอัตโนมัติจากโฟลเดอร์ Google Drive ของแต่ละสัปดาห์ (รองรับภาพ JPG, PNG และ HEIC จากมือถือ)
          </p>
        </div>

        {activeWeekObj && activeWeekObj.folderUrls[0] ? (
          <a
            href={activeWeekObj.folderUrls[0]}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glass inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 font-display text-xs font-semibold"
          >
            <FolderOpen
              className="h-4 w-4 text-accent" strokeWidth={1.75} aria-hidden="true"
            />
            เปิดโฟลเดอร์ {activeWeekObj.label} ใน Drive
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          </a>
        ) : null}
      </div>

      {/* Week Selector Strip */}
      <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
        {weeks.map((week) => {
          const isActive = activeWeekObj?.week === week.week;
          return (
            <button
              key={week.week}
              type="button"
              onClick={() => {
                userPick.current = true;
                onSelectWeek(week.week);
              }}
              className={`flex shrink-0 flex-col items-start rounded-[7px] border px-3.5 py-2 text-left transition-[background-color,border-color,box-shadow] duration-300 ${
                isActive
                  ? 'border-navy bg-navy text-white shadow-[0_8px_16px_-10px_rgba(14,42,92,0.7)] dark:border-sky dark:bg-cobalt'
                  : 'border-hairline bg-pane text-ink hover:border-hairline-strong hover:bg-pane-strong'
              }`}
            >
              <span className="font-coord text-xs font-semibold tracking-[0.05em] tabular-nums [font-stretch:87.5%]">
                W{String(week.week).padStart(2, '0')}
              </span>
              <span
                className={`mt-0.5 text-[11px] tabular-nums ${
                  isActive
                    ? 'text-sky-200'
                    : 'text-ink-3'
                }`}
              >
                {week.dateRangeLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Week Metadata */}
      {activeWeekObj ? (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-hairline bg-canvas-tint/80 px-4 py-3 text-sm">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-cobalt px-3 py-0.5 font-display text-xs font-semibold text-white tabular-nums">
              W{String(activeWeekObj.week).padStart(2, '0')}
            </span>
            <span className="font-display font-bold text-ink">
              {activeWeekObj.label}
            </span>
            <span className="text-ink-3 tabular-nums">
              ({activeWeekObj.dateRangeLabel})
            </span>
          </div>
          <span className="font-display text-xs font-semibold text-accent tabular-nums">
            {isLoading ? 'กำลังโหลดภาพ...' : `${currentPhotos.length} ภาพ`}
          </span>
        </div>
      ) : null}

      {/* Photo Grid / States */}
      {isLoading ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div
              key={idx}
              className="aspect-[4/3] animate-pulse rounded-2xl border border-hairline bg-ice"
            />
          ))}
        </div>
      ) : errorWeek && activeWeekObj ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-hairline bg-pane-quiet py-12 text-center">
          <AlertCircle
            className="mb-3 h-7 w-7 text-gold-ink" strokeWidth={1.75} aria-hidden="true"
          />
          <p className="font-display text-base font-semibold text-ink">
            {errorWeek}
          </p>
          <button
            type="button"
            onClick={() => onRetryWeek(activeWeekObj.week)}
            className="btn-glass mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 font-display text-xs font-semibold"
          >
            <RefreshCw className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            ลองโหลดใหม่
          </button>
        </div>
      ) : currentPhotos.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-hairline bg-pane-quiet py-12 text-center">
          <ImageIcon
            className="mb-3 h-7 w-7 text-ink-3" strokeWidth={1.75} aria-hidden="true"
          />
          <p className="font-display text-base font-semibold text-ink">
            ยังไม่มีไฟล์ภาพในโฟลเดอร์ {activeWeekObj?.label}
          </p>
          <p className="mt-1 text-sm text-ink-3">
            เมื่ออัปโหลดภาพลงโฟลเดอร์ Google Drive ระบบจะซิงก์มาแสดงที่นี่อัตโนมัติ
          </p>
        </div>
      ) : (
        <div
          key={activeWeekObj?.week}
          className={`grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 ${userPick.current ? 'flip-grid' : ''}`}
        >
          {currentPhotos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              style={{ '--d': idx * 3 } as CSSProperties}
              onClick={() =>
                onOpenLightbox(
                  currentPhotos,
                  idx,
                  activeWeekObj
                    ? `${activeWeekObj.label} (${activeWeekObj.dateRangeLabel})`
                    : '',
                )
              }
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-hairline bg-ice text-left"
            >
              <DriveImage
                src={photo.thumbnailUrl}
                alt={photo.name}
                className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1f44]/72 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-2.5 opacity-0 transition-opacity group-hover:opacity-100">
                <span className="truncate text-[11px] font-medium text-white">
                  {photo.name}
                </span>
                <Expand className="h-3.5 w-3.5 shrink-0 text-white" strokeWidth={1.75} aria-hidden="true" />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
