'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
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
import { SoundToggle } from '@/components/ClickSound';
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

const isActiveHref = (href: string, pathname: string) =>
  href === '/' ? pathname === '/' : pathname.startsWith(href);

/** One navy pill that slides to whichever desktop link is current. */
function useSlidingPill(pathname: string) {
  const navRef = useRef<HTMLElement>(null);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
  const [animate, setAnimate] = useState(false);

  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const measure = () => {
      const active = nav.querySelector<HTMLElement>('[aria-current="page"]');
      setPill(active ? { left: active.offsetLeft, width: active.offsetWidth } : null);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(nav);
    // Fonts swapping in change link widths after first paint.
    document.fonts?.ready.then(measure).catch(() => {});
    return () => observer.disconnect();
  }, [pathname]);

  // Skip the slide on first placement so the pill never flies in from 0.
  useEffect(() => {
    if (pill && !animate) {
      const id = requestAnimationFrame(() => setAnimate(true));
      return () => cancelAnimationFrame(id);
    }
  }, [pill, animate]);

  return { navRef, pill, animate };
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const logoSrc = getDriveThumbnailUrl(PORTFOLIO_DATA.school.logoId, 256);
  const { navRef, pill, animate } = useSlidingPill(pathname);

  // Close the drawer on navigation: reset during render, not in an effect
  const [openedOn, setOpenedOn] = useState(pathname);
  if (openedOn !== pathname) {
    setOpenedOn(pathname);
    setMobileOpen(false);
  }

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      data-scrolled={scrolled || mobileOpen ? '' : undefined}
      className="site-header sticky top-0 z-40 border-b backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand: CDTI crest + owner */}
        <Link
          href="/"
          className="group flex min-h-11 min-w-0 items-center gap-3 rounded-full py-1 pr-2"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-hairline bg-white p-1 shadow-[0_4px_10px_-6px_rgba(14,42,92,0.35)] transition-transform duration-300 group-hover:-translate-y-px">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoSrc}
              alt="โลโก้โรงเรียนจิตรลดาวิชาชีพ สถาบันเทคโนโลยีจิตรลดา"
              referrerPolicy="no-referrer"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-sm font-semibold text-ink sm:text-base">
              อนุพงศ์ พลายรักษา
            </span>
            <span className="block truncate text-xs text-ink-3">
              ฝึกสอน CDTI · ปีการศึกษา 2569
            </span>
          </span>
        </Link>

        {/* Desktop navigation + theme toggle */}
        <div className="hidden items-center gap-2 xl:flex">
          <nav ref={navRef} aria-label="เมนูหลัก" className="relative flex items-center gap-1">
            {pill ? (
              <span
                aria-hidden="true"
                className="nav-pill absolute top-0 h-full rounded-full"
                style={{
                  transform: `translateX(${pill.left}px)`,
                  width: pill.width,
                  transitionProperty: animate ? 'transform, width' : 'none',
                }}
              />
            ) : null}
            {PORTFOLIO_DATA.navigation.map((item) => {
              const isActive = isActiveHref(item.href, pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`hit-44 relative z-10 inline-flex min-h-10 items-center rounded-full px-3.5 font-display text-sm font-medium transition-colors duration-300 ${
                    isActive
                      ? 'text-white'
                      : 'text-ink-2 hover:bg-cobalt/8 hover:text-ink'
                  }`}
                >
                  {item.shortLabel}
                </Link>
              );
            })}
          </nav>

          <div className="ml-1 flex items-center gap-2 border-l border-hairline pl-2">
            <SoundToggle />
            <ThemeToggle />
          </div>
        </div>

        {/* Tablet / mobile quick controls */}
        <div className="flex items-center gap-2 xl:hidden">
          <Link
            href="/teaching-log"
            className={`hidden min-h-11 rounded-full border px-3.5 font-display text-xs font-semibold transition-colors sm:inline-flex sm:items-center sm:gap-1.5 ${
              pathname.startsWith('/teaching-log')
                ? 'border-navy bg-navy text-white dark:border-cobalt dark:bg-cobalt'
                : 'border-hairline-strong bg-pane-quiet text-ink hover:bg-pane-strong'
            }`}
          >
            <CalendarCheck2 className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            บันทึกการฝึกสอน
          </Link>

          <span className="hidden sm:inline-flex">
            <SoundToggle />
          </span>
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'ปิดเมนูนำทาง' : 'เปิดเมนูนำทาง'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-hairline bg-pane text-ink shadow-[0_6px_14px_-10px_rgba(14,42,92,0.4)] transition-colors hover:border-hairline-strong hover:bg-pane-strong"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & tablet drawer */}
      {mobileOpen ? (
        <div
          id="mobile-navigation-drawer"
          className="drawer-enter border-t border-hairline bg-pane-strong backdrop-blur-2xl xl:hidden"
        >
          <nav
            aria-label="เมนูนำทางสำหรับมือถือ"
            className="mx-auto grid max-w-7xl grid-cols-1 gap-1.5 px-4 py-4 sm:grid-cols-2 sm:px-6"
          >
            {PORTFOLIO_DATA.navigation.map((item) => {
              const Icon = NAV_ICONS[item.iconName];
              const isActive = isActiveHref(item.href, pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center gap-3 rounded-2xl border px-3.5 py-3 transition-colors ${
                    isActive
                      ? 'border-navy bg-navy text-white dark:border-cobalt dark:bg-cobalt'
                      : 'border-hairline bg-pane text-ink hover:border-hairline-strong hover:bg-pane-strong'
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      isActive ? 'bg-white/15 text-gold' : 'bg-cobalt/10 text-accent'
                    }`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-sm font-semibold">
                      {item.label}
                    </span>
                    <span
                      className={`block truncate text-xs ${
                        isActive ? 'text-sky-100' : 'text-ink-3'
                      }`}
                    >
                      {item.description}
                    </span>
                  </span>
                </Link>
              );
            })}
          </nav>
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 border-t border-hairline px-4 py-3 sm:hidden">
            <span className="font-display text-sm font-semibold text-ink-2">เสียงคลิก</span>
            <SoundToggle />
          </div>
        </div>
      ) : null}
    </header>
  );
}
