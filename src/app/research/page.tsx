import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, CalendarCheck2, FlaskConical } from 'lucide-react';
import { GlassTileBackdrop } from '@/components/GlassTileBackdrop';

export const metadata: Metadata = {
  title: 'วิจัยในชั้นเรียน',
};

export default function ResearchPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pb-8 pt-10 sm:px-6 sm:pt-16 lg:px-8">
      <section className="relative overflow-hidden rounded-[2rem] border border-hairline p-8 text-center shadow-[0_24px_54px_-28px_rgba(14,42,92,0.25)] sm:p-14">
        <GlassTileBackdrop variant="hero" className="facade--centered" />

        <div className="relative z-10 mx-auto max-w-xl">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/85 bg-navy text-gold shadow-md dark:border-sky-200/25 dark:bg-cobalt">
            <FlaskConical className="h-8 w-8" strokeWidth={1.75} aria-hidden="true" />
          </div>

          <h1 className="font-display text-3xl font-extrabold leading-[1.22] tracking-[-0.015em] text-ink sm:text-4xl">
            วิจัยในชั้นเรียน
          </h1>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/45 bg-gold-soft px-5 py-2 font-display text-sm font-bold text-gold-ink shadow-sm">
            <span className="h-2 w-2 rounded-full bg-gold" />
            กำลังพัฒนาและปรับปรุง
          </div>

          <p className="mt-5 text-base leading-relaxed text-ink-2 sm:text-lg">
            ส่วนนำเสนอเล่มรายงานวิจัยในชั้นเรียนและเครื่องมือพัฒนาการเรียนรู้กำลังอยู่ในระหว่างการดำเนินการจัดทำและรวบรวมผล เมื่อเสร็จสมบูรณ์จะนำมาเผยแพร่ในหน้านี้
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 font-display text-sm font-semibold"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              กลับสู่หน้าแรก
            </Link>
            <Link
              href="/teaching-log"
              className="btn-glass inline-flex items-center gap-2 rounded-full px-6 py-3 font-display text-sm font-semibold"
            >
              <CalendarCheck2 className="h-4 w-4 text-accent" strokeWidth={1.75} aria-hidden="true" />
              ดูบันทึกการฝึกสอน
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
