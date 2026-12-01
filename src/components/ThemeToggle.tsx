'use client';

import { useEffect, useState } from 'react';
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

  function toggleTheme() {
    const nextDark = !isDark;
    setIsDark(nextDark);
    setTurns((n) => n + 1);
    document.documentElement.classList.toggle('dark', nextDark);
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
