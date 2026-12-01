'use client';

import { useState } from 'react';
import { ExternalLink, ZoomIn } from 'lucide-react';
import { DriveImage } from '@/components/DriveImage';
import { ImageLightbox, type LightboxItem } from '@/components/ImageLightbox';
import { getDriveViewUrl } from '@/lib/google-drive';

interface ScheduleViewerClientProps {
  imageId: string;
  alt: string;
  label: string;
}

export function ScheduleViewerClient({
  imageId,
  alt,
  label,
}: ScheduleViewerClientProps) {
  const [open, setOpen] = useState(false);

  const items: LightboxItem[] = [
    {
      id: imageId,
      fileId: imageId,
      viewUrl: getDriveViewUrl(imageId),
      caption: alt,
      meta: label,
    },
  ];

  return (
    <>
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group relative block w-full overflow-hidden rounded-2xl border border-[#0e2a5c]/14 bg-white text-left dark:border-sky-200/18 dark:bg-[#0b1a36]"
        >
          <div className="aspect-[16/10] w-full bg-[#f0f5fc] dark:bg-[#0e2245]">
            <DriveImage
              fileId={imageId}
              alt={alt}
              width={1600}
              priority
              className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.015]"
            />
          </div>
          <div className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full border border-white/40 bg-[#0e2a5c]/85 px-4 py-2 font-display text-xs font-medium text-white backdrop-blur-md transition-colors group-hover:bg-[#1652b8]">
            <ZoomIn className="h-4 w-4" aria-hidden="true" />
            คลิกเพื่อขยายตารางเต็มจอ
          </div>
        </button>

        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-[#526c8f] dark:text-[#96b0d2]">
          <p>แนะนำให้คลิกขยายภาพหรือเปิดในแท็บใหม่เพื่อดูรายละเอียดรหัสวิชาและห้องเรียนบนมือถือได้ชัดเจนยิ่งขึ้น</p>
          <a
            href={getDriveViewUrl(imageId)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cdti-glass inline-flex items-center gap-2 rounded-full px-4 py-2 font-display text-xs font-semibold"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            เปิดไฟล์ต้นฉบับใน Google Drive
          </a>
        </div>
      </div>

      <ImageLightbox
        items={items}
        currentIndex={open ? 0 : null}
        onClose={() => setOpen(false)}
        onNavigate={() => {}}
      />
    </>
  );
}
