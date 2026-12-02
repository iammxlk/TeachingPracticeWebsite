import type { Metadata } from 'next';
import { Reveal } from '@/components/motion/Reveal';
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
import { TiltHolo } from '@/components/motion/TiltHolo';
import { PageBanner } from '@/components/PageBanner';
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
      <PageBanner
        title="ข้อมูลนักศึกษาฝึกสอน"
        icon={UserRound}
        description="ประวัติการศึกษา สถานที่ปฏิบัติการสอน และช่องทางการติดต่อ"
        coords={['KMUTNB · Computer Education', 'Practicum · CDTI', `Academic Year ${PORTFOLIO_DATA.academicYear}`]}
      />

      {/* Main Profile Pane */}
      <Reveal as="section" className="mt-10">
        <div className="glass-pane rounded-3xl p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
            {/* Portrait Column */}
            <div className="flex flex-col items-center md:col-span-4">
              <TiltHolo className="w-56 rounded-3xl border border-white/85 bg-pane-strong p-2.5 shadow-[0_20px_40px_-20px_rgba(14,42,92,0.3)] backdrop-blur-md dark:border-sky-200/20 sm:w-64">
                <div className="aspect-square overflow-hidden rounded-2xl border border-hairline">
                  <DriveImage
                    fileId={student.portraitId}
                    alt={student.fullName}
                    width={900}
                    priority
                    className="h-full w-full object-cover"
                  />
                </div>
              </TiltHolo>

              <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-teal-600/30 bg-teal-600/10 px-4 py-1.5 font-display text-xs font-semibold text-teal-800 dark:text-teal-200 dark:border-teal-400/35 dark:bg-teal-400/15">
                <span className="h-2 w-2 rounded-full bg-teal-600 dark:bg-teal-400" />
                อยู่ระหว่างปฏิบัติการสอน {student.academicYearLabel}
              </span>
            </div>

            {/* Details Column */}
            <div className="space-y-6 md:col-span-8">
              <div className="border-b border-hairline pb-5">
                <div className="flex flex-wrap items-baseline gap-3">
                  <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
                    {student.fullName}
                  </h2>
                  <span className="rounded-full border border-gold/45 bg-gold-soft px-4 py-1 font-display text-base font-semibold text-gold-ink">
                    {student.nickname}
                  </span>
                </div>
                <p className="mt-2 text-base text-ink-2">
                  {student.intro}
                </p>
              </div>

              {/* Personal & Placement Grid */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-hairline bg-pane p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-ink-3">
                    <Cake
                      className="h-4 w-4 text-gold-ink" strokeWidth={1.75} aria-hidden="true"
                    />
                    วันเกิดและอายุ
                  </div>
                  <p className="mt-1.5 font-display text-lg font-bold text-ink">
                    {student.birthDateThai}
                  </p>
                  <p className="text-sm text-ink-3 tabular-nums">
                    อายุ {currentAge} ปี
                  </p>
                </div>

                <div className="rounded-2xl border border-hairline bg-pane p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-ink-3">
                    <Building2
                      className="h-4 w-4 text-accent"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    สถานที่ฝึกประสบการณ์
                  </div>
                  <p className="mt-1.5 font-display text-lg font-bold text-ink">
                    {student.placementShort}
                  </p>
                  <p className="text-sm text-ink-3">
                    แผนกเทคโนโลยีสารสนเทศ ({student.academicYearLabel})
                  </p>
                </div>
              </div>

              {/* Education */}
              <div className="rounded-2xl border border-hairline bg-pane p-5">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-gold dark:bg-cobalt">
                    <GraduationCap className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink">
                      {student.university}
                    </h3>
                    <p className="mt-0.5 text-base text-ink-2">
                      {student.department}
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Actions */}
              <div>
                <h3 className="mb-3 font-display text-sm font-semibold text-ink-3">
                  ช่องทางการติดต่อ
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="flex items-center justify-between gap-2 rounded-2xl border border-hairline bg-pane px-4 py-3">
                    <a
                      href={student.phoneHref}
                      className="flex min-w-0 items-center gap-3 text-ink hover:text-accent"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cobalt/10 text-accent dark:bg-sky-400/15">
                        <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <span className="truncate font-display text-base font-bold tabular-nums">
                        {student.phone}
                      </span>
                    </a>
                    <CopyButton value={student.phone} label="เบอร์โทรศัพท์" />
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-2xl border border-hairline bg-pane px-4 py-3">
                    <a
                      href={`mailto:${student.email}`}
                      className="flex min-w-0 items-center gap-3 text-ink hover:text-accent"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold-soft text-gold-ink">
                        <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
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
      </Reveal>
    </div>
  );
}
