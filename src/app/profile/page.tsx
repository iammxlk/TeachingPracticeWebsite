import type { Metadata } from 'next';
import {
  Building2,
  Cake,
  GraduationCap,
  Mail,
  Phone,
  UserRound,
} from 'lucide-react';
import { CopyButton } from '@/components/CopyButton';
import { DriveImage } from '@/components/DriveImage';
import { GlassTileBackdrop } from '@/components/GlassTileBackdrop';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { calculateThaiAge } from '@/lib/google-drive';

export const metadata: Metadata = {
  title: 'ข้อมูลนักศึกษาฝึกสอน',
};

export default function ProfilePage() {
  const { student } = PORTFOLIO_DATA;
  const currentAge = calculateThaiAge(student.birthDateIso);

  return (
    <div className="mx-auto max-w-5xl px-4 pb-8 pt-6 sm:px-6 sm:pt-10 lg:px-8">
      {/* Header */}
      <section className="relative overflow-hidden rounded-[2rem] border border-[#0e2a5c]/14 p-6 dark:border-sky-200/16 sm:p-10">
        <GlassTileBackdrop variant="banner" />
        <div className="relative z-10 flex items-start gap-4">
          <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-white/80 bg-[#0e2a5c] text-[#f0b429] shadow-sm dark:border-sky-200/25 dark:bg-[#1652b8]">
            <UserRound className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h1 className="font-display text-3xl font-extrabold text-[#0b1f44] dark:text-[#f4f8ff] sm:text-4xl">
              ข้อมูลนักศึกษาฝึกสอน
            </h1>
            <p className="mt-1.5 text-base text-[#223a5e] dark:text-[#d5e3f7]">
              ประวัติการศึกษา สถานที่ปฏิบัติการสอน และช่องทางการติดต่อ
            </p>
          </div>
        </div>
      </section>

      {/* Main Profile Pane */}
      <section className="mt-10">
        <div className="glass-pane rounded-3xl p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
            {/* Portrait Column */}
            <div className="flex flex-col items-center md:col-span-4">
              <div className="w-56 rounded-3xl border border-white/85 bg-white/85 p-2.5 shadow-[0_20px_40px_-20px_rgba(14,42,92,0.3)] backdrop-blur-md dark:border-sky-200/20 dark:bg-[#102447]/85 sm:w-64">
                <div className="aspect-square overflow-hidden rounded-2xl border border-[#0e2a5c]/10 dark:border-sky-200/15">
                  <DriveImage
                    fileId={student.portraitId}
                    alt={student.fullName}
                    width={900}
                    priority
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#0d9488]/30 bg-[#0d9488]/10 px-4 py-1.5 font-display text-xs font-semibold text-[#0f5b56] dark:border-[#2dd4bf]/35 dark:bg-[#2dd4bf]/15 dark:text-[#99f6e4]">
                <span className="h-2 w-2 rounded-full bg-[#0d9488] dark:bg-[#2dd4bf]" />
                อยู่ระหว่างปฏิบัติการสอน {student.academicYearLabel}
              </span>
            </div>

            {/* Details Column */}
            <div className="space-y-6 md:col-span-8">
              <div className="border-b border-[#0e2a5c]/10 pb-5 dark:border-sky-200/12">
                <div className="flex flex-wrap items-baseline gap-3">
                  <h2 className="font-display text-3xl font-extrabold text-[#0b1f44] dark:text-[#f2f6fc] sm:text-4xl">
                    {student.fullName}
                  </h2>
                  <span className="rounded-full border border-[#f0b429]/45 bg-[#fff8e1] px-4 py-1 font-display text-base font-semibold text-[#7a5200] dark:border-[#f0b429]/35 dark:bg-[#f0b429]/16 dark:text-[#fde68a]">
                    {student.nickname}
                  </span>
                </div>
                <p className="mt-2 text-base text-[#334e73] dark:text-[#c2d4ee]">
                  {student.intro}
                </p>
              </div>

              {/* Personal & Placement Grid */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#0e2a5c]/10 bg-white/75 p-4 dark:border-sky-200/12 dark:bg-[#102447]/65">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#526c8f] dark:text-[#96b0d2]">
                    <Cake
                      className="h-4 w-4 text-[#b87e00] dark:text-[#f0b429]"
                      aria-hidden="true"
                    />
                    วันเกิดและอายุ
                  </div>
                  <p className="mt-1.5 font-display text-lg font-bold text-[#0b1f44] dark:text-[#f2f6fc]">
                    {student.birthDateThai}
                  </p>
                  <p className="text-sm text-[#526c8f] tabular-nums dark:text-[#96b0d2]">
                    อายุ {currentAge} ปี
                  </p>
                </div>

                <div className="rounded-2xl border border-[#0e2a5c]/10 bg-white/75 p-4 dark:border-sky-200/12 dark:bg-[#102447]/65">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#526c8f] dark:text-[#96b0d2]">
                    <Building2
                      className="h-4 w-4 text-[#1652b8] dark:text-[#64b2f6]"
                      aria-hidden="true"
                    />
                    สถานที่ฝึกประสบการณ์
                  </div>
                  <p className="mt-1.5 font-display text-lg font-bold text-[#0b1f44] dark:text-[#f2f6fc]">
                    {student.placementShort}
                  </p>
                  <p className="text-sm text-[#526c8f] dark:text-[#96b0d2]">
                    แผนกเทคโนโลยีสารสนเทศ ({student.academicYearLabel})
                  </p>
                </div>
              </div>

              {/* Education */}
              <div className="rounded-2xl border border-[#0e2a5c]/12 bg-white/80 p-5 dark:border-sky-200/15 dark:bg-[#102447]/70">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0e2a5c] text-[#f0b429] dark:bg-[#1652b8]">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0b1f44] dark:text-[#f2f6fc]">
                      {student.university}
                    </h3>
                    <p className="mt-0.5 text-base text-[#334e73] dark:text-[#c2d4ee]">
                      {student.department}
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Actions */}
              <div>
                <h3 className="mb-3 font-display text-sm font-semibold text-[#526c8f] dark:text-[#96b0d2]">
                  ช่องทางการติดต่อ
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#0e2a5c]/12 bg-white/80 px-4 py-3 dark:border-sky-200/15 dark:bg-[#102447]/70">
                    <a
                      href={student.phoneHref}
                      className="flex min-w-0 items-center gap-3 text-[#0b1f44] hover:text-[#1652b8] dark:text-[#f2f6fc] dark:hover:text-[#64b2f6]"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1652b8]/10 text-[#1652b8] dark:bg-sky-400/15 dark:text-[#64b2f6]">
                        <Phone className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="truncate font-display text-base font-bold tabular-nums">
                        {student.phone}
                      </span>
                    </a>
                    <CopyButton value={student.phone} label="เบอร์โทรศัพท์" />
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#0e2a5c]/12 bg-white/80 px-4 py-3 dark:border-sky-200/15 dark:bg-[#102447]/70">
                    <a
                      href={`mailto:${student.email}`}
                      className="flex min-w-0 items-center gap-3 text-[#0b1f44] hover:text-[#1652b8] dark:text-[#f2f6fc] dark:hover:text-[#64b2f6]"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f0b429]/20 text-[#8f6000] dark:bg-[#f0b429]/18 dark:text-[#f0b429]">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="truncate font-display text-sm font-semibold">
                        {student.email}
                      </span>
                    </a>
                    <CopyButton value={student.email} label="อีเมล" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
