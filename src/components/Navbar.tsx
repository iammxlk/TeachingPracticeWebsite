'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Building2,
  CalendarCheck2,
  CalendarDays,
  ClipboardCheck,
  FlaskConical,
  Home,
  Menu,
  UserRound,
  X,
} from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { PORTFOLIO_DATA, type NavItem } from '@/data/portfolio';
import { getDriveThumbnailUrl } from '@/lib/google-drive';

const NAV_ICONS: Record<NavItem['iconName'], typeof Home> = {
  Home,
  Building2,
  CalendarDays,
  BookOpen,
  CalendarCheck2,
  UserRound,
  ClipboardCheck,
  FlaskConical,
};

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const logoSrc = getDriveThumbnailUrl(PORTFOLIO_DATA.school.logoId, 256);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#0e2a5c]/10 bg-white/75 backdrop-blur-xl transition-colors supports-[backdrop-filter]:bg-white/65 dark:border-sky-200/12 dark:bg-[#09172f]/80 dark:supports-[backdrop-filter]:bg-[#09172f]/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Identity with CDTI School Logo */}
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-3 rounded-full py-1 pr-2 transition-opacity hover:opacity-90"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#0e2a5c]/12 bg-white p-1 shadow-sm dark:border-sky-200/25">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoSrc}
              alt="โลโก้โรงเรียนจิตรลดาวิชาชีพ สถาบันเทคโนโลยีจิตรลดา"
              referrerPolicy="no-referrer"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-sm font-semibold text-[#0b1f44] dark:text-[#f2f6fc] sm:text-base">
              อนุพงศ์ พลายรักษา
            </span>
            <span className="block truncate text-xs text-[#526c8f] dark:text-[#96b0d2]">
              ฝึกสอน CDTI · ปีการศึกษา 2569
            </span>
          </span>
        </Link>

        {/* Desktop Navigation + Theme Toggle */}
        <div className="hidden items-center gap-2 xl:flex">
          <nav aria-label="เมนูหลัก" className="flex items-center gap-1">
            {PORTFOLIO_DATA.navigation.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-full px-3.5 py-2 font-display text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-[#0e2a5c] text-white shadow-sm dark:bg-[#1652b8] dark:text-white'
                      : 'text-[#334e73] hover:bg-[#1652b8]/10 hover:text-[#0e2a5c] dark:text-[#c2d4ee] dark:hover:bg-sky-300/12 dark:hover:text-white'
                  }`}
                >
                  {item.shortLabel}
                </Link>
              );
            })}
          </nav>

          <div className="ml-1 pl-2 border-l border-[#0e2a5c]/12 dark:border-sky-200/15">
            <ThemeToggle />
          </div>
        </div>

        {/* Tablet/Mobile Quick Controls */}
        <div className="flex items-center gap-2 xl:hidden">
          <Link
            href="/teaching-log"
            className={`hidden rounded-full border px-3.5 py-1.5 font-display text-xs font-semibold transition-colors sm:inline-flex sm:items-center sm:gap-1.5 ${
              pathname.startsWith('/teaching-log')
                ? 'border-[#0e2a5c] bg-[#0e2a5c] text-white dark:border-[#1652b8] dark:bg-[#1652b8]'
                : 'border-[#1652b8]/25 bg-[#1652b8]/10 text-[#0e2a5c] hover:bg-[#1652b8]/18 dark:border-sky-300/25 dark:bg-sky-400/12 dark:text-sky-100 dark:hover:bg-sky-400/20'
            }`}
          >
            <CalendarCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
            บันทึกการฝึกสอน
          </Link>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'ปิดเมนูนำทาง' : 'เปิดเมนูนำทาง'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#0e2a5c]/15 bg-white/80 text-[#0e2a5c] shadow-sm transition-colors hover:bg-[#1652b8]/10 dark:border-sky-200/20 dark:bg-[#102447]/80 dark:text-[#f2f6fc] dark:hover:bg-[#183466]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Frosted Glass Navigation Drawer */}
      {mobileOpen ? (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#0e2a5c]/10 bg-white/94 backdrop-blur-2xl dark:border-sky-200/12 dark:bg-[#09172f]/95 xl:hidden"
        >
          <nav
            aria-label="เมนูนำทางสำหรับมือถือ"
            className="mx-auto grid max-w-7xl grid-cols-1 gap-1.5 px-4 py-4 sm:grid-cols-2 sm:px-6"
          >
            {PORTFOLIO_DATA.navigation.map((item) => {
              const Icon = NAV_ICONS[item.iconName];
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center gap-3 rounded-2xl border px-3.5 py-3 transition-all ${
                    isActive
                      ? 'border-[#0e2a5c] bg-[#0e2a5c] text-white shadow-sm dark:border-[#1652b8] dark:bg-[#1652b8]'
                      : 'border-[#0e2a5c]/10 bg-white/75 text-[#0b1f44] hover:border-[#1652b8]/30 hover:bg-[#1652b8]/8 dark:border-sky-200/12 dark:bg-[#102447]/70 dark:text-[#f2f6fc] dark:hover:border-sky-300/35 dark:hover:bg-[#163160]'
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      isActive
                        ? 'bg-white/15 text-[#f0b429]'
                        : 'bg-[#1652b8]/10 text-[#1652b8] dark:bg-sky-400/15 dark:text-[#64b2f6]'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-sm font-semibold">
                      {item.label}
                    </span>
                    <span
                      className={`block truncate text-xs ${
                        isActive
                          ? 'text-sky-100'
                          : 'text-[#526c8f] dark:text-[#96b0d2]'
                      }`}
                    >
                      {item.description}
                    </span>
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
