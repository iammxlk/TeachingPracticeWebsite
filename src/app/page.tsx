import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Building2,
  CalendarCheck2,
  CalendarDays,
  ClipboardCheck,
  FlaskConical,
  GraduationCap,
  MapPin,
  UserRound,
} from 'lucide-react';
import { DriveImage } from '@/components/DriveImage';
import { GlassTileBackdrop } from '@/components/GlassTileBackdrop';
import { HomeGalleries } from '@/components/HomeGalleries';
import { PORTFOLIO_DATA } from '@/data/portfolio';

export default function HomePage() {
  const { student, mentor } = PORTFOLIO_DATA;

  const secondaryRoutes = [
    {
      href: '/school',
      title: 'เกี่ยวกับโรงเรียน',
      description: 'วิสัยทัศน์ "เรียนคู่งาน งานคู่เรียน" สัญลักษณ์ และประวัติสถาบันเทคโนโลยีจิตรลดา',
      icon: Building2,
    },
    {
      href: '/schedule',
      title: 'ตารางปฏิบัติการสอน',
      description: 'ตารางสอนประจำภาคเรียนที่ 1 และ 2/2569 พร้อมระบบขยายเต็มหน้าจอ',
      icon: CalendarDays,
    },
    {
      href: '/evaluation',
      title: 'แบบประเมินสมรรถนะ',
      description: 'เอกสารประเมินผลการปฏิบัติการสอนจากครูพี่เลี้ยงและอาจารย์นิเทศก์',
      icon: ClipboardCheck,
    },
    {
      href: '/profile',
      title: 'ข้อมูลนักศึกษาฝึกสอน',
      description: 'ประวัติส่วนตัว การศึกษา มจพ. และช่องทางการติดต่อโดยตรง',
      icon: UserRound,
    },
    {
      href: '/research',
      title: 'วิจัยในชั้นเรียน',
      description: 'พื้นที่เผยแพร่งานวิจัยพัฒนาการเรียนรู้ (กำลังพัฒนาและปรับปรุง)',
      icon: FlaskConical,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 pb-8 pt-6 sm:px-6 sm:pt-10 lg:px-8">
      {/* ================================================= */}
      {/* 1. Architectural Tiled Glassmorphism Hero         */}
      {/* ================================================= */}
      <section className="relative overflow-hidden rounded-[2rem] border border-[#0e2a5c]/14 shadow-[0_28px_60px_-28px_rgba(14,42,92,0.28)] dark:border-sky-200/16 dark:shadow-[0_32px_70px_-28px_rgba(2,6,18,0.85)]">
        <GlassTileBackdrop variant="hero" />

        <div className="relative z-10 grid grid-cols-1 items-center gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
          {/* Left Content Column */}
          <div className="animate-glass-settle order-2 lg:order-1 lg:col-span-7">
            <h1 className="font-display text-3xl font-extrabold leading-[1.18] tracking-tight text-[#0b1f44] dark:text-[#f4f8ff] sm:text-5xl lg:text-[3.35rem]">
              รายงานผลการฝึกประสบการณ์
              <span className="mt-1 block text-[#1652b8] dark:text-[#64b2f6]">
                วิชาชีพครู
              </span>
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#0e2a5c]/15 bg-white/85 px-4 py-1.5 font-display text-sm font-semibold text-[#0b1f44] backdrop-blur-md dark:border-sky-200/20 dark:bg-[#0e2245]/80 dark:text-[#f2f6fc]">
                <GraduationCap
                  className="h-4 w-4 text-[#1652b8] dark:text-[#64b2f6]"
                  aria-hidden="true"
                />
                {student.fullName} ({student.nickname})
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#f0b429]/45 bg-[#fff8e1]/90 px-4 py-1.5 font-display text-xs font-semibold text-[#7a5200] backdrop-blur-md dark:border-[#f0b429]/35 dark:bg-[#f0b429]/16 dark:text-[#fde68a] sm:text-sm">
                <MapPin
                  className="h-4 w-4 text-[#b87e00] dark:text-[#f0b429]"
                  aria-hidden="true"
                />
                {student.placement}
              </span>
            </div>

            <p className="mt-6 max-w-[65ch] text-base leading-relaxed text-[#223a5e] dark:text-[#d5e3f7] sm:text-lg">
              {student.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/teaching-log"
                className="btn-cdti-primary inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 font-display text-sm font-semibold sm:text-base"
              >
                <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
                ดูบันทึกการฝึกสอนและสถิติ
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/lesson-plans"
                className="btn-cdti-glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-display text-sm font-semibold sm:text-base"
              >
                <BookOpen
                  className="h-4 w-4 text-[#1652b8] dark:text-[#64b2f6]"
                  aria-hidden="true"
                />
                เปิดแผนการสอน
              </Link>
            </div>
          </div>

          {/* Right Framed Portrait Tile */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <div className="relative w-64 sm:w-72 lg:w-80">
              <div
                aria-hidden="true"
                className="glass-tile absolute -inset-3 rounded-[2rem]"
              />
              <div className="relative overflow-hidden rounded-[1.5rem] border border-white/80 bg-white/75 p-2.5 shadow-[0_24px_48px_-18px_rgba(14,42,92,0.34)] backdrop-blur-xl dark:border-sky-200/22 dark:bg-[#0e2245]/80 dark:shadow-[0_28px_56px_-18px_rgba(2,6,18,0.75)]">
                <div className="aspect-square overflow-hidden rounded-2xl border border-[#0e2a5c]/10 dark:border-sky-200/15">
                  <DriveImage
                    fileId={student.portraitId}
                    alt={student.fullName}
                    width={900}
                    priority
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between gap-2 px-1.5 pb-0.5 text-xs">
                  <span className="font-display font-semibold text-[#0b1f44] dark:text-[#f2f6fc]">
                    {student.academicYearLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1652b8]/10 px-2.5 py-0.5 font-display font-medium text-[#1652b8] dark:bg-[#3498f0]/18 dark:text-[#bae0ff]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#3498f0]" />
                    คอมพิวเตอร์ศึกษา มจพ.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* 2. Asymmetric Bento Portfolio Directory           */}
      {/* ================================================= */}
      <section className="mt-16 sm:mt-20">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <h2 className="font-display text-2xl font-bold text-[#0b1f44] dark:text-[#f2f6fc] sm:text-3xl">
            สารบัญหลักฐานการฝึกประสบการณ์
          </h2>
          <p className="text-sm text-[#526c8f] dark:text-[#8ea7c9]">
            เลือกหมวดเอกสารและบันทึกการปฏิบัติการสอนทั้งหมด 8 ส่วน
          </p>
        </div>

        {/* Two Highlighted Feature Panes */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Link
            href="/teaching-log"
            className="glass-pane glass-pane-interactive group relative overflow-hidden rounded-3xl p-7 sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#3498f0]/18 blur-2xl transition-opacity group-hover:opacity-100 dark:bg-[#3498f0]/24"
            />
            <div className="relative flex h-full flex-col justify-between gap-6">
              <div>
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#1652b8]/20 bg-[#1652b8] text-white shadow-sm">
                    <CalendarCheck2 className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-[#1652b8]/20 bg-[#1652b8]/10 px-3 py-1 font-display text-xs font-semibold text-[#1652b8] dark:border-sky-300/25 dark:bg-sky-400/15 dark:text-[#bae0ff]">
                    เชื่อมต่อ Google Sheet & Drive สด
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#0b1f44] dark:text-[#f2f6fc] sm:text-2xl">
                  บันทึกผลการฝึกสอนและคลังภาพรายสัปดาห์
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#526c8f] dark:text-[#b4c8e4] sm:text-base">
                  ปฏิทินสถิติการปฏิบัติงานครบทั้งภาคเรียนที่ 1 และ 2/2569 แยกหมวดหมู่กิจกรรมอัตโนมัติ พร้อมจับคู่ภาพถ่ายจากโฟลเดอร์ Google Drive ครบทั้ง 48 สัปดาห์
                </p>
              </div>
              <span className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[#1652b8] transition-transform group-hover:translate-x-1 dark:text-[#64b2f6]">
                เปิดปฏิทินและคลังภาพ
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </Link>

          <Link
            href="/lesson-plans"
            className="glass-pane glass-pane-interactive group relative overflow-hidden rounded-3xl p-7 sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#f0b429]/22 blur-2xl transition-opacity group-hover:opacity-100 dark:bg-[#f0b429]/20"
            />
            <div className="relative flex h-full flex-col justify-between gap-6">
              <div>
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#f0b429]/45 bg-[#f0b429]/22 text-[#8f6000] dark:border-[#f0b429]/35 dark:bg-[#f0b429]/18 dark:text-[#f0b429]">
                    <BookOpen className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-[#f0b429]/40 bg-[#fff8e1] px-3 py-1 font-display text-xs font-semibold text-[#7a5200] tabular-nums dark:border-[#f0b429]/30 dark:bg-[#f0b429]/16 dark:text-[#fde68a]">
                    รหัสวิชา 21901-2002 · 8 เล่ม + รวมเล่ม
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#0b1f44] dark:text-[#f2f6fc] sm:text-2xl">
                  แผนการจัดการเรียนรู้ วิชาการสร้างเว็บไซต์
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#526c8f] dark:text-[#b4c8e4] sm:text-base">
                  รวมเอกสารแผนการสอนฉบับสมบูรณ์ หน่วยที่ 1.1–3.2 และแผนมินิโปรเจกต์นักเรียน พร้อมตัวอ่านไฟล์ PDF ในเว็บทันที
                </p>
              </div>
              <span className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[#0e2a5c] transition-transform group-hover:translate-x-1 dark:text-[#f0b429]">
                เปิดคลังแผนการสอน
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </div>

        {/* Supporting Directory Strip */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {secondaryRoutes.map((route) => {
            const Icon = route.icon;
            return (
              <Link
                key={route.href}
                href={route.href}
                className="glass-pane glass-pane-interactive group flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-[#0e2a5c]/12 bg-[#eef4fc] text-[#1652b8] transition-colors group-hover:bg-[#0e2a5c] group-hover:text-white dark:border-sky-200/15 dark:bg-[#12274c] dark:text-[#64b2f6] dark:group-hover:bg-[#1652b8] dark:group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-base font-bold text-[#0b1f44] dark:text-[#f2f6fc]">
                    {route.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#526c8f] dark:text-[#9cb4d4]">
                    {route.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 font-display text-xs font-semibold text-[#1652b8] dark:text-[#64b2f6]">
                  เข้าชม
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ================================================= */}
      {/* 3. Mentor Teacher Spotlight                       */}
      {/* ================================================= */}
      <section className="mt-16 sm:mt-20">
        <div className="glass-pane relative overflow-hidden rounded-3xl p-6 sm:p-10">
          <GlassTileBackdrop variant="subtle" />

          <div className="relative z-10 flex flex-col items-center gap-8 md:flex-row">
            <div className="w-40 shrink-0 sm:w-44">
              <div className="rounded-3xl border border-white/85 bg-white/80 p-2 shadow-[0_16px_36px_-18px_rgba(14,42,92,0.3)] backdrop-blur-md dark:border-sky-200/20 dark:bg-[#102447]/85">
                <div className="aspect-square overflow-hidden rounded-2xl border border-[#0e2a5c]/10 dark:border-sky-200/15">
                  <DriveImage
                    fileId={mentor.portraitId}
                    alt={mentor.fullName}
                    width={800}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="text-center md:text-left">
              <div className="flex flex-wrap items-center justify-center gap-2.5 md:justify-start">
                <h2 className="font-display text-2xl font-bold text-[#0b1f44] dark:text-[#f2f6fc] sm:text-3xl">
                  {mentor.fullName}
                </h2>
                <span className="rounded-full border border-[#f0b429]/40 bg-[#fff8e1] px-3.5 py-1 font-display text-sm font-semibold text-[#7a5200] dark:border-[#f0b429]/35 dark:bg-[#f0b429]/16 dark:text-[#fde68a]">
                  {mentor.nickname}
                </span>
              </div>
              <p className="mt-2 font-display text-base font-medium text-[#1652b8] dark:text-[#64b2f6]">
                ครูพี่เลี้ยง · {mentor.department}
              </p>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#334e73] dark:text-[#c2d4ee]">
                {mentor.role}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* 4. Practicum Photo Galleries                      */}
      {/* ================================================= */}
      <section className="mt-16 sm:mt-20">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <h2 className="font-display text-2xl font-bold text-[#0b1f44] dark:text-[#f2f6fc] sm:text-3xl">
            ประมวลภาพการฝึกสอน
          </h2>
          <p className="text-sm text-[#526c8f] dark:text-[#8ea7c9]">
            ภาพบรรยากาศการจัดการเรียนการสอนและกิจกรรมในสถานศึกษา
          </p>
        </div>

        <HomeGalleries />
      </section>
    </div>
  );
}
