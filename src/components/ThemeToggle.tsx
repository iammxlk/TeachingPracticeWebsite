'use client';

import { useEffect, useState, type MouseEvent } from 'react';
import { Moon, Sun } from 'lucide-react';

const STORAGE_KEY = 'cdti-theme';

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);
  // Counts user toggles so the icon turns on click, not on every page load.
  const [turns, setTurns] = useState(0);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
    setMounted(true);
  }, []);

  function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
    const nextDark = !isDark;
    const root = document.documentElement;
    const apply = () => root.classList.toggle('dark', nextDark);
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (doc.startViewTransition && !reduced) {
      // The new theme spreads as a circle of light from the button.
      const r = event.currentTarget.getBoundingClientRect();
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      root.style.setProperty('--theme-x', `${x}px`);
      root.style.setProperty('--theme-y', `${y}px`);
      root.style.setProperty('--theme-r', `${Math.ceil(radius)}px`);
      doc.startViewTransition(apply);
    } else {
      apply();
    }

    setIsDark(nextDark);
    setTurns((n) => n + 1);
    try {
      localStorage.setItem(STORAGE_KEY, nextDark ? 'dark' : 'light');
    } catch {
      // Ignore private-browsing storage errors
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'สลับเป็นโหมดสว่าง (Light Mode)' : 'สลับเป็นโหมดมืด (Dark Mode)'}
      title={isDark ? 'โหมดสว่าง' : 'โหมดมืด'}
      className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-pane text-navy shadow-[0_6px_14px_-10px_rgba(14,42,92,0.4)] transition-colors hover:border-hairline-strong hover:bg-pane-strong dark:text-gold"
    >
      <span
        key={turns}
        className={`inline-flex ${turns > 0 ? 'theme-icon' : ''}`}
      >
        {mounted && isDark ? (
          <Sun className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <Moon
            className={`h-4 w-4 ${mounted ? '' : 'opacity-70'}`}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        )}
      </span>
    </button>
  );
}
