'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { ExternalLink, ZoomIn } from 'lucide-react';
import { DriveImage } from '@/components/DriveImage';
import { ImageLightbox, type LightboxItem } from '@/components/ImageLightbox';
import { getDriveViewUrl } from '@/lib/google-drive';

interface ScheduleViewerClientProps {
  imageId: string;
  alt: string;
  label: string;
}

/** True on devices with a precise hovering pointer. */
function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const q = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setFine(q.matches);
    update();
    q.addEventListener('change', update);
    return () => q.removeEventListener('change', update);
  }, []);
  return fine;
}

export function ScheduleViewerClient({
  imageId,
  alt,
  label,
}: ScheduleViewerClientProps) {
  const [open, setOpen] = useState(false);
  const [lensOn, setLensOn] = useState(false);
  const lensHost = useRef<HTMLDivElement>(null);
  const finePointer = useFinePointer();

  const items: LightboxItem[] = [
    {
      id: imageId,
      fileId: imageId,
      viewUrl: getDriveViewUrl(imageId),
      caption: alt,
      meta: label,
    },
  ];

  // A glass magnifier follows the pointer over the timetable.
  const moveLens = (e: PointerEvent<HTMLButtonElement>) => {
    const host = lensHost.current;
    if (!host || !finePointer) return;
    const r = host.getBoundingClientRect();
    host.style.setProperty('--mx', `${e.clientX - r.left}px`);
    host.style.setProperty('--my', `${e.clientY - r.top}px`);
    host.style.setProperty('--cw', `${r.width}px`);
    host.style.setProperty('--ch', `${r.height}px`);
  };

  return (
    <>
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setOpen(true)}
          onPointerMove={moveLens}
          onPointerEnter={() => setLensOn(true)}
          onPointerLeave={() => setLensOn(false)}
          className="group relative block w-full overflow-hidden rounded-2xl border border-hairline bg-pane-strong text-left"
        >
          <div ref={lensHost} className="relative aspect-[16/10] w-full bg-canvas-tint">
            <DriveImage
              fileId={imageId}
              alt={alt}
              width={1600}
              priority
              className="h-full w-full object-contain p-2"
            />
            {finePointer ? (
              <span className="schedule-lens" data-on={lensOn ? '' : undefined} aria-hidden="true">
                <span className="schedule-lens-img">
                  <DriveImage fileId={imageId} alt="" width={1600} className="h-full w-full object-contain p-2" />
                </span>
              </span>
            ) : null}
          </div>
          <div className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full border border-white/40 bg-[#0e2a5c]/85 px-4 py-2 font-display text-xs font-medium text-white backdrop-blur-md transition-colors group-hover:bg-cobalt">
            <ZoomIn className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            คลิกเพื่อขยายตารางเต็มจอ
          </div>
        </button>

        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-ink-3">
          <p>แนะนำให้คลิกขยายภาพหรือเปิดในแท็บใหม่เพื่อดูรายละเอียดรหัสวิชาและห้องเรียนบนมือถือได้ชัดเจนยิ่งขึ้น</p>
          <a
            href={getDriveViewUrl(imageId)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glass inline-flex items-center gap-2 rounded-full px-4 py-2 font-display text-xs font-semibold"
          >
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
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
