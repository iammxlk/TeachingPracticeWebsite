import type { Metadata } from 'next';
import { CalendarCheck2 } from 'lucide-react';
import { GlassTileBackdrop } from '@/components/GlassTileBackdrop';
import { TeachingLogDashboard } from '@/components/TeachingLogDashboard';
import { getTeachingLogData } from '@/lib/teaching-log';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'บันทึกผลการฝึกสอนและสถิติปฏิทิน',
};

export default async function TeachingLogPage() {
  const data = await getTeachingLogData();

  return (
    <div className="mx-auto max-w-7xl px-4 pb-8 pt-6 sm:px-6 sm:pt-10 lg:px-8">
      {/* Page Header */}
      <section className="relative overflow-hidden rounded-[2rem] border border-[#0e2a5c]/14 p-6 dark:border-sky-200/16 sm:p-10">
        <GlassTileBackdrop variant="banner" />
        <div className="relative z-10 flex items-start gap-4">
          <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-white/80 bg-[#0e2a5c] text-[#f0b429] shadow-sm dark:border-sky-200/25 dark:bg-[#1652b8]">
            <CalendarCheck2 className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h1 className="font-display text-3xl font-extrabold text-[#0b1f44] dark:text-[#f4f8ff] sm:text-4xl">
              บันทึกผลการฝึกสอนและสถิติปฏิทิน
            </h1>
            <p className="mt-1.5 max-w-[68ch] text-base text-[#223a5e] dark:text-[#d5e3f7]">
              ซิงก์ข้อมูลบันทึกการปฏิบัติงานจริงจาก Google Sheet ครบทั้ง 2 ภาคเรียน พร้อมคลังภาพถ่ายแยกตามโฟลเดอร์รายสัปดาห์ใน Google Drive
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Dashboard */}
      <div className="mt-10">
        <TeachingLogDashboard
          entries={data.entries}
          weeklyFolders={data.weeklyFolders}
          source={data.source}
          error={data.error}
        />
      </div>
    </div>
  );
}
