'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyButtonProps {
  value: string;
  label: string;
}

export function CopyButton({ value, label }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`คัดลอก${label}`}
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#0e2a5c]/14 bg-white/80 text-[#334e73] transition-colors hover:border-[#1652b8]/35 hover:text-[#1652b8] dark:border-sky-200/20 dark:bg-[#12274c]/80 dark:text-[#c2d4ee] dark:hover:border-sky-300/45 dark:hover:text-[#64b2f6]"
    >
      {copied ? (
        <Check className="h-4 w-4 text-[#0d9488]" aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}
