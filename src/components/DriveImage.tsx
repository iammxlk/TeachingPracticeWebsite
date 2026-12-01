'use client';

import { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';
import { getDriveThumbnailUrl } from '@/lib/google-drive';

interface DriveImageProps {
  fileId?: string;
  src?: string;
  alt: string;
  width?: number;
  className?: string;
  priority?: boolean;
}

export function DriveImage({
  fileId,
  src,
  alt,
  width = 1000,
  className = 'h-full w-full object-cover',
  priority = false,
}: DriveImageProps) {
  const resolvedSrc = src ?? (fileId ? getDriveThumbnailUrl(fileId, width) : '');
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [resolvedSrc]);

  if (!resolvedSrc || hasError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#eaf1fb] p-4 text-center text-[#526c8f] dark:bg-[#102447] dark:text-[#96b0d2]">
        <ImageOff className="h-6 w-6 stroke-[1.75]" aria-hidden="true" />
        <span className="text-xs font-medium">ไม่สามารถโหลดภาพจาก Google Drive ได้</span>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#e7effa] dark:bg-[#0f2244]">
      {/* Standard img ensures Google Drive thumbnail redirects & cached SSR images always render immediately */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={resolvedSrc}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    </div>
  );
}
