'use client';

import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import {
  SOUND_CHANGE_EVENT,
  SOUND_TARGETS,
  isSoundEnabled,
  playClick,
  setSoundEnabled,
} from '@/lib/click-sound';

/**
 * Plays a soft tap whenever the visitor activates a link, button or control
 * anywhere on the site. Mounted once in the root layout.
 */
export function ClickSound() {
  useEffect(() => {
    let enabled = isSoundEnabled();
    const onChange = (e: Event) => {
      enabled = (e as CustomEvent<boolean>).detail;
    };
    const onClick = (e: MouseEvent) => {
      if (!enabled) return;
      const target = (e.target as Element | null)?.closest?.(SOUND_TARGETS);
      if (!target || target.closest('[data-no-click-sound]')) return;
      if ((target as HTMLButtonElement).disabled || target.getAttribute('aria-disabled') === 'true') return;
      playClick();
    };
    window.addEventListener(SOUND_CHANGE_EVENT, onChange);
    document.addEventListener('click', onClick, true);
    return () => {
      window.removeEventListener(SOUND_CHANGE_EVENT, onChange);
      document.removeEventListener('click', onClick, true);
    };
  }, []);

  return null;
}

/** On/off control for the click sound; answers with a higher tap when turned on. */
export function SoundToggle({ className = '' }: { className?: string }) {
  const [on, setOn] = useState(true);

  useEffect(() => {
    setOn(isSoundEnabled());
    const onChange = (e: Event) => setOn((e as CustomEvent<boolean>).detail);
    window.addEventListener(SOUND_CHANGE_EVENT, onChange);
    return () => window.removeEventListener(SOUND_CHANGE_EVENT, onChange);
  }, []);

  const toggle = () => {
    const next = !on;
    setSoundEnabled(next);
    if (next) playClick(1.25);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      data-no-click-sound
      aria-pressed={on}
      aria-label={on ? 'ปิดเสียงคลิก' : 'เปิดเสียงคลิก'}
      title={on ? 'ปิดเสียงคลิก' : 'เปิดเสียงคลิก'}
      className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-pane text-navy shadow-[0_6px_14px_-10px_rgba(14,42,92,0.4)] transition-colors hover:border-hairline-strong hover:bg-pane-strong dark:text-gold ${className}`}
    >
      {on ? (
        <Volume2 className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
      ) : (
        <VolumeX className="h-4 w-4 opacity-70" strokeWidth={1.75} aria-hidden="true" />
      )}
    </button>
  );
}
