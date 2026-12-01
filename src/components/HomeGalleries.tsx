'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Expand, Images, Sparkles, Users } from 'lucide-react';
import { DriveImage } from '@/components/DriveImage';
import { ImageLightbox, type LightboxItem } from '@/components/ImageLightbox';
import { getDriveViewUrl } from '@/lib/google-drive';
import { PORTFOLIO_DATA } from '@/data/portfolio';

type TabKey = 'teaching' | 'activities';

export function HomeGalleries() {
  const [activeTab, setActiveTab] = useState<TabKey>('teaching');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const semester1 = PORTFOLIO_DATA.homeGalleries.semester1;
  const currentPhotos =
    activeTab === 'teaching' ? semester1.teaching : semester1.activities;

  const lightboxItems: LightboxItem[] = currentPhotos.map((photo) => ({
    id: photo.id,
    fileId: photo.fileId,
    viewUrl: getDriveViewUrl(photo.fileId),
    caption: photo.caption,
    meta:
      activeTab === 'teaching'
        ? `${semester1.label} · บรรยากาศการสอน`
        : `${semester1.label} · กิจกรรมสถานศึกษา`,
  }));

  return (
    <div className="space-y-8">
      {/* Semester 1 Showcase */}
      <div className="glass-pane glass-pane--clear rounded-3xl p-5 sm:p-8">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
              {semester1.label}
            </h3>
            <p className="mt-1 text-sm text-ink-3">
              คลิกที่ภาพใดก็ได้เพื่อขยายดูเต็มหน้าจอและเลื่อนชมภาพทั้งหมด
            </p>
          </div>

          <div
            role="tablist"
            aria-label="หมวดประมวลภาพภาคเรียนที่ 1/2569"
            className="inline-flex rounded-full border border-hairline bg-canvas-tint/85 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'teaching'}
              onClick={() => {
                setActiveTab('teaching');
                setLightboxIndex(null);
              }}
              className={`inline-flex items-center gap-2 min-h-11 rounded-full px-4 py-2 font-display text-xs font-semibold transition-all sm:text-sm ${
                activeTab === 'teaching'
                  ? 'bg-navy text-white shadow-[0_6px_14px_-8px_rgba(14,42,92,0.6)] dark:bg-cobalt'
                  : 'text-ink-2 hover:text-ink'
              }`}
            >
              <Images className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              บรรยากาศการสอน ({semester1.teaching.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'activities'}
              onClick={() => {
                setActiveTab('activities');
                setLightboxIndex(null);
              }}
              className={`inline-flex items-center gap-2 min-h-11 rounded-full px-4 py-2 font-display text-xs font-semibold transition-all sm:text-sm ${
                activeTab === 'activities'
                  ? 'bg-navy text-white shadow-[0_6px_14px_-8px_rgba(14,42,92,0.6)] dark:bg-cobalt'
                  : 'text-ink-2 hover:text-ink'
              }`}
            >
              <Users className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              กิจกรรมสถานศึกษา ({semester1.activities.length})
            </button>
          </div>
        </div>

        {/* Asymmetric Editorial Photo Mosaic */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {currentPhotos.map((photo, idx) => {
            const spanClass =
              idx === 0
                ? 'sm:col-span-2 lg:col-span-6 aspect-[16/10]'
                : idx === 1
                  ? 'lg:col-span-6 aspect-[16/10]'
                  : 'lg:col-span-3 aspect-[4/3]';

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group relative min-h-11 overflow-hidden rounded-2xl border border-hairline bg-ice text-left ${spanClass}`}
              >
                <DriveImage
                  fileId={photo.fileId}
                  alt={photo.caption}
                  width={1000}
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1f44]/75 via-[#0b1f44]/10 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                  <span className="font-display text-sm font-medium text-white">
                    {photo.caption}
                  </span>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md transition-transform group-hover:scale-105">
                    <Expand className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Semester 2 Frosted Upcoming Banner + Direct Link to 48-Week Live Archive */}
      <div className="glass-pane-quiet flex flex-col justify-between gap-6 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-gold/40 bg-gold-soft text-gold-ink">
            <Sparkles className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
              ภาคเรียนที่ 2 / 2569 และคลังภาพรายสัปดาห์ฉบับเต็ม
            </h3>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-ink-3">
              ภาพคัดสรรสำหรับหน้าแรกของภาคเรียนที่ 2/2569 กำลังทยอยรวบรวม โดยสามารถเปิดชมภาพการปฏิบัติงานจริงแยกตามสัปดาห์ (48 สัปดาห์) พร้อมบันทึกประจำวันได้ทันทีในหน้าบันทึกการฝึกสอน
            </p>
          </div>
        </div>
        <Link
          href="/teaching-log"
          className="btn-primary inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-5 py-3 font-display text-sm font-semibold"
        >
          เปิดคลังภาพ 48 สัปดาห์
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </div>

      <ImageLightbox
        items={lightboxItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </div>
  );
}
