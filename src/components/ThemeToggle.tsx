'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

const STORAGE_KEY = 'cdti-theme';

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
    setMounted(true);
  }, []);

  function toggleTheme() {
    const nextDark = !isDark;
    setIsDark(nextDark);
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
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0e2a5c]/14 bg-white/80 text-[#0e2a5c] shadow-sm transition-colors hover:border-[#1652b8]/35 hover:bg-[#1652b8]/10 dark:border-sky-200/20 dark:bg-[#102447]/80 dark:text-[#f0b429] dark:hover:border-sky-300/40 dark:hover:bg-[#183466]"
    >
      {mounted ? (
        isDark ? (
          <Sun className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Moon className="h-4 w-4" aria-hidden="true" />
        )
      ) : (
        <Moon className="h-4 w-4 opacity-70" aria-hidden="true" />
      )}
    </button>
  );
}
