'use client';

import { useState } from 'react';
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
  // A new source gets a fresh attempt: reset during render, not in an effect
  const [shownSrc, setShownSrc] = useState(resolvedSrc);
  if (shownSrc !== resolvedSrc) {
    setShownSrc(resolvedSrc);
    setHasError(false);
  }

  if (!resolvedSrc || hasError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-ice p-4 text-center text-ink-3">
        <ImageOff className="h-6 w-6 stroke-[1.75]" strokeWidth={1.75} aria-hidden="true" />
        <span className="text-xs font-medium">ไม่สามารถโหลดภาพจาก Google Drive ได้</span>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-ice">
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
