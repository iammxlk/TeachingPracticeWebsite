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
import Link from 'next/link';
import { DriveImage } from '@/components/DriveImage';
import { EvidenceField } from '@/components/EvidenceField';
import { GlassTileBackdrop } from '@/components/GlassTileBackdrop';
import { HomeGalleries } from '@/components/HomeGalleries';
import { DepthLayer } from '@/components/motion/DepthLayer';
import { Reveal } from '@/components/motion/Reveal';
import { CoordRow } from '@/components/ui/CoordRow';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { PORTFOLIO_DATA } from '@/data/portfolio';

const ICON = { strokeWidth: 1.75, 'aria-hidden': true } as const;

export default function HomePage() {
  const { student, mentor, academicYear } = PORTFOLIO_DATA;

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
      {/* 1. Glass-block facade hero */}
      <section className="relative overflow-hidden rounded-[2rem] border border-hairline shadow-[0_30px_64px_-32px_rgba(14,42,92,0.34)] dark:shadow-[0_32px_70px_-28px_rgba(2,6,18,0.85)]">
        <GlassTileBackdrop variant="hero" />

        <div className="relative z-10 grid grid-cols-1 gap-8 p-6 sm:gap-10 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14 lg:pb-10">
          <div className="animate-glass-settle order-2 flex flex-col lg:order-1 lg:col-span-7">
            <h1 className="font-display text-[2rem] font-extrabold leading-[1.2] tracking-[-0.015em] sm:text-5xl lg:text-[3.6rem]">
              <span className="line-rise block text-ink">รายงานผลการ</span>
              <span className="line-rise block text-ink/80" style={{ animationDelay: '110ms' }}>
                ฝึกประสบการณ์
              </span>
              <span className="line-rise block text-accent" style={{ animationDelay: '220ms' }}>
                วิชาชีพครู
              </span>
            </h1>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <span className="chip-outline">
                <GraduationCap className="h-4 w-4 text-accent" {...ICON} />
                {student.fullName} ({student.nickname})
              </span>
              <span className="chip-outline chip-outline--gold">
                <MapPin className="h-4 w-4" {...ICON} />
                {student.placement}
              </span>
            </div>

            <p className="order-last mt-6 max-w-[65ch] text-base leading-relaxed text-ink-2 sm:order-none sm:text-lg">
              {student.intro}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
              <Link
                href="/teaching-log"
                className="btn-primary group inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 font-display text-sm font-semibold sm:text-base"
              >
                <CalendarCheck2 className="h-4 w-4" {...ICON} />
                ดูบันทึกการฝึกสอนและสถิติ
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" {...ICON} />
              </Link>
              <Link
                href="/lesson-plans"
                className="btn-glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-display text-sm font-semibold sm:text-base"
              >
                <BookOpen className="h-4 w-4 text-accent" {...ICON} />
                เปิดแผนการสอน
              </Link>
            </div>
          </div>

          {/* Portrait seated on the lower-right steps */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:items-end lg:justify-end">
            <DepthLayer>
            <figure className="portrait-frame float-soft w-56 sm:w-72 lg:w-80">
              <div className="aspect-square overflow-hidden rounded-[1.1rem]">
                <DriveImage
                  fileId={student.portraitId}
                  alt={student.fullName}
                  width={900}
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 px-1.5 pb-0.5 text-xs [&>span]:whitespace-nowrap">
                <span className="font-display font-semibold text-ink">
                  {student.academicYearLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-cobalt/10 px-2.5 py-0.5 font-display font-medium text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky" />
                  คอมพิวเตอร์ศึกษา มจพ.
                </span>
              </figcaption>
            </figure>
            </DepthLayer>
          </div>

          <CoordRow onGlass
            items={[`Semester 1–2 / ${academicYear}`, 'W01–W48', 'CDTI · Bangkok']}
            className="order-3 lg:col-span-12"
          />
        </div>
      </section>

      {/* 2. Evidence directory */}
      <section className="relative isolate mt-20 sm:mt-24">
        <EvidenceField side="left" className="inset-x-0 bottom-6 top-16" />
        <Reveal variant="fade" className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <h2 className="font-display text-2xl font-bold leading-[1.25] text-ink sm:text-3xl">
            สารบัญหลักฐานการฝึกประสบการณ์
          </h2>
          <p className="text-sm text-ink-3">
            เลือกหมวดเอกสารและบันทึกการปฏิบัติการสอนทั้งหมด 8 ส่วน
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <SpotlightCard
              href="/teaching-log"
              tone="sky"
              className="tilt-3d glass-pane glass-pane--clear glass-pane-interactive flex h-full flex-col justify-between gap-8 rounded-3xl p-7 sm:p-9"
            >
              <div>
                <div className="mb-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cobalt text-white shadow-[0_10px_20px_-10px_rgba(22,82,184,0.7)]">
                    <CalendarCheck2 className="h-6 w-6" {...ICON} />
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold leading-[1.3] text-ink sm:text-2xl">
                  <span className="whitespace-nowrap">บันทึกผลการฝึกสอน</span>
                  <span className="whitespace-nowrap">และคลังภาพรายสัปดาห์</span>
                </h3>
                <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-ink-2 sm:text-base">
                  ปฏิทินสถิติการปฏิบัติงานครบทั้งภาคเรียนที่ 1 และ 2/2569 แยกหมวดหมู่กิจกรรมอัตโนมัติ พร้อมจับคู่ภาพถ่ายจากโฟลเดอร์ Google Drive ครบทั้ง 48 สัปดาห์
                </p>
                <span className="chip-outline mt-4 !min-h-0 !py-1 text-xs">
                  เชื่อมต่อ Google Sheet & Drive สด
                </span>
              </div>
              <div className="flex items-end justify-between gap-4">
                <span className="inline-flex items-center gap-2 font-display text-sm font-semibold text-accent">
                  เปิดปฏิทินและคลังภาพ
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" {...ICON} />
                </span>
                <span className="coord">W01–W48</span>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={80}>
            <SpotlightCard
              href="/lesson-plans"
              tone="gold"
              className="tilt-3d glass-pane glass-pane--clear glass-pane-interactive flex h-full flex-col justify-between gap-8 rounded-3xl p-7 sm:p-9"
            >
              <div>
                <div className="mb-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/45 bg-gold-soft text-gold-ink">
                    <BookOpen className="h-6 w-6" {...ICON} />
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold leading-[1.3] text-ink sm:text-2xl">
                  <span className="whitespace-nowrap">แผนการจัดการเรียนรู้</span>{' '}
                  <span className="whitespace-nowrap">วิชาการสร้างเว็บไซต์</span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-2 sm:text-base">
                  รวมเอกสารแผนการสอนฉบับสมบูรณ์ หน่วยที่ 1.1–3.2 และแผนมินิโปรเจกต์นักเรียน พร้อมตัวอ่านไฟล์ PDF ในเว็บทันที
                </p>
                <span className="chip-outline chip-outline--gold mt-4 !min-h-0 !py-1 text-xs tabular-nums">
                  รหัสวิชา 21901-2002 · 8 เล่ม + รวมเล่ม
                </span>
              </div>
              <span className="inline-flex items-center gap-2 font-display text-sm font-semibold text-ink">
                เปิดคลังแผนการสอน
                <ArrowRight className="h-4 w-4 text-gold-ink transition-transform duration-300 group-hover:translate-x-1" {...ICON} />
              </span>
            </SpotlightCard>
          </Reveal>
        </div>

        {/* Supporting routes as one row of glass blocks */}
        <div className="mt-5">
          <nav
            aria-label="หมวดหลักฐานอื่น"
            className="glass-pane glass-pane--clear grid grid-cols-1 overflow-hidden rounded-3xl sm:grid-cols-2 lg:grid-cols-5"
          >
            {secondaryRoutes.map((route, idx) => {
              const Icon = route.icon;
              return (
                <Reveal key={route.href} delay={idx * 70} className="block-cell flex">
                <SpotlightCard
                  href={route.href}
                  className="flex w-full flex-col justify-between gap-5 p-5 transition-colors duration-300 hover:bg-pane-strong"
                >
                  <div>
                    <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-hairline bg-ice text-accent transition-colors duration-300 group-hover:border-transparent group-hover:bg-navy group-hover:text-white dark:group-hover:bg-cobalt">
                      <Icon className="h-5 w-5" {...ICON} />
                    </span>
                    <h3 className="font-display text-base font-bold leading-[1.35] text-ink">
                      {route.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-3">
                      {route.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 font-display text-xs font-semibold text-accent">
                    เข้าชม
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" {...ICON} />
                  </span>
                </SpotlightCard>
                </Reveal>
              );
            })}
          </nav>
        </div>
      </section>

      {/* 3. Mentor teacher */}
      <Reveal as="section" variant="fade" className="mt-20 sm:mt-24">
        <div className="glass-pane relative overflow-hidden rounded-3xl p-6 sm:p-10">
          <GlassTileBackdrop variant="subtle" />

          <div className="relative z-10 flex flex-col items-center gap-8 md:flex-row">
            <div className="portrait-frame w-40 shrink-0 sm:w-44">
              <div className="aspect-square overflow-hidden rounded-[1.1rem]">
                <DriveImage
                  fileId={mentor.portraitId}
                  alt={mentor.fullName}
                  width={800}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="text-center md:text-left">
              <div className="flex flex-wrap items-center justify-center gap-2.5 md:justify-start">
                <h2 className="font-display text-2xl font-bold leading-[1.25] text-ink sm:text-3xl">
                  {mentor.fullName}
                </h2>
                <span className="chip-outline chip-outline--gold">{mentor.nickname}</span>
              </div>
              <p className="mt-2 font-display text-base font-medium text-accent">
                ครูพี่เลี้ยง · {mentor.department}
              </p>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-2">
                {mentor.role}
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      {/* 4. Practicum galleries */}
      <section className="relative isolate mt-20 sm:mt-24">
        <EvidenceField side="right" className="inset-x-0 bottom-6 top-16" />
        <Reveal variant="fade" className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <h2 className="font-display text-2xl font-bold leading-[1.25] text-ink sm:text-3xl">
            ประมวลภาพการฝึกสอน
          </h2>
          <p className="text-sm text-ink-3">
            ภาพบรรยากาศการจัดการเรียนการสอนและกิจกรรมในสถานศึกษา
          </p>
        </Reveal>

        <Reveal delay={60}>
          <HomeGalleries />
        </Reveal>
      </section>
    </div>
  );
}
