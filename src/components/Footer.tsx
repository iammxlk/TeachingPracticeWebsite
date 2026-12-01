import Link from 'next/link';
import { GraduationCap, Mail, MapPin, Phone } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';

export function Footer() {
  const { student, school, navigation } = PORTFOLIO_DATA;

  return (
    <footer className="relative mt-20 overflow-hidden border-t border-[#0e2a5c]/15 bg-[#0b1f44] text-white">
      {/* Subtle architectural glass grid and CDTI gold/sky glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(48% 80% at 12% 100%, rgba(52, 152, 240, 0.25) 0%, transparent 72%), radial-gradient(36% 70% at 92% 0%, rgba(240, 180, 41, 0.2) 0%, transparent 70%), linear-gradient(90deg, rgba(255, 255, 255, 0.045) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 100% 100%, 96px 100%',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Author & Academic Affiliation */}
          <div className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[#f0b429] backdrop-blur-md">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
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
              <a
                href={student.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-md transition-colors hover:bg-white/18"
              >
                <Phone className="h-4 w-4 text-[#f0b429]" aria-hidden="true" />
                <span className="tabular-nums">{student.phone}</span>
              </a>
              <a
                href={`mailto:${student.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-md transition-colors hover:bg-white/18"
              >
                <Mail className="h-4 w-4 text-[#3498f0]" aria-hidden="true" />
                <span className="break-all">{student.email}</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-4">
            <h3 className="mb-4 font-display text-sm font-semibold text-[#f0b429]">
              หน้าหลักในพอร์ตโฟลิโอ
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sky-100/85 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* School Location */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 font-display text-sm font-semibold text-[#f0b429]">
              สถานศึกษาที่ปฏิบัติการสอน
            </h3>
            <div className="rounded-2xl border border-white/14 bg-white/8 p-4 backdrop-blur-md">
              <p className="flex items-start gap-2 text-sm font-medium text-white">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#3498f0]"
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

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/12 pt-6 text-xs text-sky-200/75 sm:flex-row sm:items-center">
          <p>
            รายงานผลการฝึกประสบการณ์วิชาชีพครู ปีการศึกษา {PORTFOLIO_DATA.academicYear} · {student.fullName}
          </p>
          <p>จัดทำเพื่อการนิเทศและประเมินผลการปฏิบัติการสอน</p>
        </div>
      </div>
    </footer>
  );
}
