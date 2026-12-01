import Link from 'next/link';
import { GraduationCap, Mail, MapPin, Phone } from 'lucide-react';
import { CoordRow } from '@/components/ui/CoordRow';
import { PORTFOLIO_DATA } from '@/data/portfolio';

export function Footer() {
  const { student, school, navigation } = PORTFOLIO_DATA;

  return (
    <footer className="site-footer relative mt-24 overflow-hidden text-white">
      {/* Foundation course: one row of glass blocks along the top edge */}
      <div aria-hidden="true" className="footer-course absolute inset-x-0 top-0 h-3" />

      <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Author & affiliation */}
          <div className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-gold backdrop-blur-md">
                <GraduationCap className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-white">
                  {student.fullName}
                </h2>
                <p className="text-sm text-sky-200">{student.yearLevel}</p>
              </div>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-sky-100/85">
              {student.university} · ปฏิบัติการสอน ณ {student.placement} ({school.institution})
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a href={student.phoneHref} className="footer-chip">
                <Phone className="h-4 w-4 text-gold" strokeWidth={1.75} aria-hidden="true" />
                <span className="tabular-nums">{student.phone}</span>
              </a>
              <a href={`mailto:${student.email}`} className="footer-chip">
                <Mail className="h-4 w-4 text-sky" strokeWidth={1.75} aria-hidden="true" />
                <span className="break-all">{student.email}</span>
              </a>
            </div>
          </div>

          {/* Quick navigation */}
          <div className="lg:col-span-4">
            <h3 className="mb-4 font-display text-sm font-semibold text-gold">
              หน้าหลักในพอร์ตโฟลิโอ
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-sky-100/85 underline-offset-4 transition-colors hover:text-white hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* School location */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 font-display text-sm font-semibold text-gold">
              สถานศึกษาที่ปฏิบัติการสอน
            </h3>
            <div className="rounded-2xl border border-white/14 bg-white/[0.07] p-4 backdrop-blur-md">
              <p className="flex items-start gap-2 text-sm font-medium text-white">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-sky"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{school.name}</span>
              </p>
              <p className="mt-2 text-xs leading-relaxed text-sky-100/80">
                {school.addressLine1} {school.addressLine2}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/12 pt-6 text-xs text-sky-200/75 sm:flex-row sm:items-center">
          <p>
            รายงานผลการฝึกประสบการณ์วิชาชีพครู ปีการศึกษา {PORTFOLIO_DATA.academicYear} · {student.fullName}
          </p>
          <p>จัดทำเพื่อการนิเทศและประเมินผลการปฏิบัติการสอน</p>
        </div>

        <CoordRow
          items={['CDTI · Bangkok', `Academic Year ${PORTFOLIO_DATA.academicYear}`, 'KMUTNB · Computer Education']}
          className="mt-5 !text-sky-200/60"
        />
      </div>
    </footer>
  );
}
