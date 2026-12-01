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
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-hairline bg-pane text-ink-2 transition-colors hover:border-hairline-strong hover:text-accent"
    >
      {copied ? (
        <Check className="h-4 w-4 text-teal-600 dark:text-teal-300" strokeWidth={1.75} aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
      )}
    </button>
  );
}
