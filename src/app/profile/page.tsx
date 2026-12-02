import type { Metadata } from 'next';
import { Reveal } from '@/components/motion/Reveal';
import { CopyButton } from '@/components/CopyButton';
import { DriveImage } from '@/components/DriveImage';
import { GlassTileBackdrop } from '@/components/GlassTileBackdrop';
import { TiltHolo } from '@/components/motion/TiltHolo';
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
      {/* Header and identity are one piece: the student card on the facade */}
      <section className="relative overflow-hidden rounded-[2rem] border border-hairline shadow-[0_24px_54px_-30px_rgba(14,42,92,0.3)] dark:shadow-[0_28px_60px_-28px_rgba(2,6,18,0.8)]">
        <GlassTileBackdrop variant="banner" />

        <div className="relative z-10 grid grid-cols-1 items-center gap-8 p-6 sm:p-10 md:grid-cols-12">
          <div className="flex justify-center md:col-span-4 md:justify-start">
            <TiltHolo className="w-52 rounded-3xl border border-white/85 bg-pane-strong p-2.5 shadow-[0_20px_40px_-20px_rgba(14,42,92,0.3)] backdrop-blur-md dark:border-sky-200/20 sm:w-60">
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
          </div>

          <div className="text-center md:col-span-8 md:text-left">
            <h1 className="font-display text-3xl font-extrabold leading-[1.22] tracking-[-0.015em] text-ink sm:text-[2.6rem]">
              {student.fullName}
              <span className="ml-3 align-middle font-display text-xl font-semibold text-gold-ink sm:text-2xl">
                ({student.nickname})
              </span>
            </h1>
            <p className="mt-3 inline-flex items-center gap-2.5 font-display text-sm font-semibold text-ink">
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-[2px] bg-gold" />
              อยู่ระหว่างปฏิบัติการสอน {student.academicYearLabel}
            </p>
            <p className="mx-auto mt-4 max-w-[60ch] text-left text-base leading-relaxed text-ink-2 md:mx-0">
              {student.intro}
            </p>
          </div>
        </div>
      </section>

      {/* The details read as a record, not as a stack of cards */}
      <Reveal as="section" className="mt-10">
        <div className="glass-pane rounded-3xl px-6 py-2 sm:px-10">
          <dl className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-10">
            <div className="border-b border-hairline py-5">
              <dt className="text-sm font-semibold text-ink-3">วันเกิดและอายุ</dt>
              <dd className="mt-1">
                <span className="block font-display text-lg font-bold text-ink">{student.birthDateThai}</span>
                <span className="block text-sm text-ink-2 tabular-nums">อายุ {currentAge} ปี</span>
              </dd>
            </div>

            <div className="border-b border-hairline py-5">
              <dt className="text-sm font-semibold text-ink-3">สถานที่ฝึกประสบการณ์</dt>
              <dd className="mt-1">
                <span className="block font-display text-lg font-bold text-ink">{student.placementShort}</span>
                <span className="block text-sm text-ink-2">
                  แผนกเทคโนโลยีสารสนเทศ ({student.academicYearLabel})
                </span>
              </dd>
            </div>

            <div className="border-b border-hairline py-5 sm:col-span-2">
              <dt className="text-sm font-semibold text-ink-3">การศึกษา</dt>
              <dd className="mt-1">
                <span className="block font-display text-lg font-bold text-ink">{student.university}</span>
                <span className="block text-base text-ink-2">{student.department}</span>
              </dd>
            </div>

            <div className="border-b border-hairline py-5 sm:border-b-0">
              <dt className="text-sm font-semibold text-ink-3">โทรศัพท์</dt>
              <dd className="mt-1 flex items-center justify-between gap-3">
                <a
                  href={student.phoneHref}
                  className="font-display text-lg font-bold text-ink tabular-nums underline-offset-4 hover:text-accent hover:underline"
                >
                  {student.phone}
                </a>
                <CopyButton value={student.phone} label="เบอร์โทรศัพท์" />
              </dd>
            </div>

            <div className="py-5">
              <dt className="text-sm font-semibold text-ink-3">อีเมล</dt>
              <dd className="mt-1 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${student.email}`}
                  className="min-w-0 break-all font-display text-base font-semibold text-ink underline-offset-4 hover:text-accent hover:underline"
                >
                  {student.email}
                </a>
                <CopyButton value={student.email} label="อีเมล" />
              </dd>
            </div>
          </dl>
        </div>
      </Reveal>
    </div>
  );
}
