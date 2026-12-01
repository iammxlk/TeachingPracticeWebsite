'use client';

import { useEffect } from 'react';
import {
  AlertCircle,
  Expand,
  ExternalLink,
  FolderOpen,
  Image as ImageIcon,
  RefreshCw,
} from 'lucide-react';
import { DriveImage } from '@/components/DriveImage';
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
  const activeWeekObj = weeks.find((w) => w.week === selectedWeek) ?? weeks[0] ?? null;

  useEffect(() => {
    if (activeWeekObj && selectedWeek !== activeWeekObj.week) {
      onSelectWeek(activeWeekObj.week);
    }
  }, [activeWeekObj, selectedWeek, onSelectWeek]);

  if (weeks.length === 0) {
    return (
      <div className="glass-pane-upcoming rounded-3xl p-8 text-center text-[#526c8f] dark:text-[#96b0d2]">
        ไม่พบรายการโฟลเดอร์ภาพรายสัปดาห์ในภาคเรียนที่เลือก
      </div>
    );
  }

  const currentPhotos = activeWeekObj ? (photosByWeek[activeWeekObj.week] ?? []) : [];
  const isLoading = activeWeekObj !== null && loadingWeek === activeWeekObj.week;

  return (
    <div className="glass-pane rounded-3xl p-5 sm:p-8">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h3 className="font-display text-xl font-bold text-[#0b1f44] dark:text-[#f2f6fc] sm:text-2xl">
            คลังภาพถ่ายแยกตามโฟลเดอร์รายสัปดาห์
          </h3>
          <p className="mt-1 text-sm text-[#526c8f] dark:text-[#96b0d2]">
            ดึงภาพอัตโนมัติจากโฟลเดอร์ Google Drive ของแต่ละสัปดาห์ (รองรับภาพ JPG, PNG และ HEIC จากมือถือ)
          </p>
        </div>

        {activeWeekObj && activeWeekObj.folderUrls[0] ? (
          <a
            href={activeWeekObj.folderUrls[0]}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cdti-glass inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 font-display text-xs font-semibold"
          >
            <FolderOpen
              className="h-4 w-4 text-[#1652b8] dark:text-[#64b2f6]"
              aria-hidden="true"
            />
            เปิดโฟลเดอร์ {activeWeekObj.label} ใน Drive
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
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
              onClick={() => onSelectWeek(week.week)}
              className={`flex shrink-0 flex-col items-start rounded-2xl border px-3.5 py-2 text-left transition-all ${
                isActive
                  ? 'border-[#0e2a5c] bg-[#0e2a5c] text-white shadow-sm dark:border-[#64b2f6] dark:bg-[#1652b8]'
                  : 'border-[#0e2a5c]/12 bg-white/80 text-[#0b1f44] hover:border-[#1652b8]/35 hover:bg-[#eaf3ff] dark:border-sky-200/15 dark:bg-[#102447]/75 dark:text-[#f2f6fc] dark:hover:border-sky-300/40 dark:hover:bg-[#183466]'
              }`}
            >
              <span className="font-display text-xs font-bold tabular-nums">
                W{String(week.week).padStart(2, '0')}
              </span>
              <span
                className={`mt-0.5 text-[11px] tabular-nums ${
                  isActive
                    ? 'text-sky-200'
                    : 'text-[#526c8f] dark:text-[#8ea7c9]'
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
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#0e2a5c]/10 bg-[#f2f6fd]/80 px-4 py-3 text-sm dark:border-sky-200/12 dark:bg-[#102447]/75">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-[#1652b8] px-3 py-0.5 font-display text-xs font-semibold text-white tabular-nums">
              W{String(activeWeekObj.week).padStart(2, '0')}
            </span>
            <span className="font-display font-bold text-[#0b1f44] dark:text-[#f2f6fc]">
              {activeWeekObj.label}
            </span>
            <span className="text-[#526c8f] tabular-nums dark:text-[#96b0d2]">
              ({activeWeekObj.dateRangeLabel})
            </span>
          </div>
          <span className="font-display text-xs font-semibold text-[#1652b8] tabular-nums dark:text-[#64b2f6]">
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
              className="aspect-[4/3] animate-pulse rounded-2xl border border-[#0e2a5c]/8 bg-[#e5eefb] dark:border-sky-200/10 dark:bg-[#102447]"
            />
          ))}
        </div>
      ) : errorWeek && activeWeekObj ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#0e2a5c]/10 bg-white/75 py-12 text-center dark:border-sky-200/12 dark:bg-[#102447]/70">
          <AlertCircle
            className="mb-3 h-7 w-7 text-[#b87e00] dark:text-[#f0b429]"
            aria-hidden="true"
          />
          <p className="font-display text-base font-semibold text-[#0b1f44] dark:text-[#f2f6fc]">
            {errorWeek}
          </p>
          <button
            type="button"
            onClick={() => onRetryWeek(activeWeekObj.week)}
            className="btn-cdti-glass mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 font-display text-xs font-semibold"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            ลองโหลดใหม่
          </button>
        </div>
      ) : currentPhotos.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#0e2a5c]/10 bg-white/65 py-12 text-center dark:border-sky-200/12 dark:bg-[#102447]/60">
          <ImageIcon
            className="mb-3 h-7 w-7 text-[#526c8f] dark:text-[#96b0d2]"
            aria-hidden="true"
          />
          <p className="font-display text-base font-semibold text-[#0b1f44] dark:text-[#f2f6fc]">
            ยังไม่มีไฟล์ภาพในโฟลเดอร์ {activeWeekObj?.label}
          </p>
          <p className="mt-1 text-sm text-[#526c8f] dark:text-[#96b0d2]">
            เมื่ออัปโหลดภาพลงโฟลเดอร์ Google Drive ระบบจะซิงก์มาแสดงที่นี่อัตโนมัติ
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {currentPhotos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() =>
                onOpenLightbox(
                  currentPhotos,
                  idx,
                  activeWeekObj
                    ? `${activeWeekObj.label} (${activeWeekObj.dateRangeLabel})`
                    : '',
                )
              }
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#0e2a5c]/12 bg-[#e8f0fc] text-left dark:border-sky-200/15 dark:bg-[#102447]"
            >
              <DriveImage
                src={photo.thumbnailUrl}
                alt={photo.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1f44]/72 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-2.5 opacity-0 transition-opacity group-hover:opacity-100">
                <span className="truncate text-[11px] font-medium text-white">
                  {photo.name}
                </span>
                <Expand className="h-3.5 w-3.5 shrink-0 text-white" aria-hidden="true" />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
