import type { Metadata } from 'next';
import { PageBanner } from '@/components/PageBanner';
import { WeekStrip } from '@/components/RouteEvidence';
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
      <PageBanner
        title="บันทึกผลการฝึกสอนและสถิติปฏิทิน"
        description="ซิงก์ข้อมูลบันทึกการปฏิบัติงานจริงจาก Google Sheet ครบทั้ง 2 ภาคเรียน พร้อมคลังภาพถ่ายแยกตามโฟลเดอร์รายสัปดาห์ใน Google Drive"
        foot={<WeekStrip folders={data.weeklyFolders} />}
      />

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
