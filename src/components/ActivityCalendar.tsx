'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  CATEGORY_META,
  THAI_MONTHS_FULL,
  type ActivityCategory,
  type TeachingLogEntry,
} from '@/lib/teaching-log-parser';

interface MonthOption {
  yearCe: number;
  month: number; // 1-12
}

interface ActivityCalendarProps {
  activeMonth: MonthOption;
  availableMonths: MonthOption[];
  entriesByDate: Map<string, TeachingLogEntry[]>;
  selectedDateIso: string | null;
  onSelectDate: (dateIso: string) => void;
  onChangeMonth: (month: MonthOption) => void;
}

const WEEKDAYS_TH = ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'];

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function ActivityCalendar({
  activeMonth,
  availableMonths,
  entriesByDate,
  selectedDateIso,
  onSelectDate,
  onChangeMonth,
}: ActivityCalendarProps) {
  const { yearCe, month } = activeMonth;
  const firstDayOfWeek = new Date(Date.UTC(yearCe, month - 1, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(yearCe, month, 0)).getUTCDate();

  const currentIdx = availableMonths.findIndex(
    (m) => m.yearCe === yearCe && m.month === month,
  );
  const canPrev = currentIdx > 0;
  const canNext = currentIdx >= 0 && currentIdx < availableMonths.length - 1;

  const cells: Array<{ day: number; iso: string } | null> = [];
  for (let i = 0; i < firstDayOfWeek; i += 1) {
    cells.push(null);
  }
  for (let d = 1; d <= daysInMonth; d += 1) {
    cells.push({
      day: d,
      iso: `${yearCe}-${pad2(month)}-${pad2(d)}`,
    });
  }

  return (
    <div className="glass-pane rounded-3xl p-5 sm:p-6">
      {/* Calendar Header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-bold text-[#0b1f44] tabular-nums dark:text-[#f2f6fc] sm:text-xl">
            {THAI_MONTHS_FULL[month - 1]} {yearCe + 543}
          </h3>
          <p className="text-xs text-[#526c8f] dark:text-[#96b0d2]">
            คลิกวันที่มีจุดสีเพื่อดูรายละเอียดการปฏิบัติงานและภาพถ่ายประจำวัน
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={!canPrev}
            onClick={() => canPrev && onChangeMonth(availableMonths[currentIdx - 1])}
            aria-label="เดือนก่อนหน้า"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0e2a5c]/14 bg-white/80 text-[#0e2a5c] transition-colors hover:bg-[#1652b8]/10 disabled:cursor-not-allowed disabled:opacity-35 dark:border-sky-200/18 dark:bg-[#102447]/80 dark:text-[#f2f6fc] dark:hover:bg-[#183466]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            disabled={!canNext}
            onClick={() => canNext && onChangeMonth(availableMonths[currentIdx + 1])}
            aria-label="เดือนถัดไป"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0e2a5c]/14 bg-white/80 text-[#0e2a5c] transition-colors hover:bg-[#1652b8]/10 disabled:cursor-not-allowed disabled:opacity-35 dark:border-sky-200/18 dark:bg-[#102447]/80 dark:text-[#f2f6fc] dark:hover:bg-[#183466]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Quick Month Jump Pills */}
      {availableMonths.length > 1 ? (
        <div className="mb-4 flex gap-1.5 overflow-x-auto pb-1">
          {availableMonths.map((m) => {
            const active = m.yearCe === yearCe && m.month === month;
            return (
              <button
                key={`${m.yearCe}-${m.month}`}
                type="button"
                onClick={() => onChangeMonth(m)}
                className={`shrink-0 rounded-full border px-3 py-1 font-display text-xs font-medium transition-colors tabular-nums ${
                  active
                    ? 'border-[#0e2a5c] bg-[#0e2a5c] text-white dark:border-[#1652b8] dark:bg-[#1652b8]'
                    : 'border-[#0e2a5c]/12 bg-white/75 text-[#334e73] hover:border-[#1652b8]/35 hover:text-[#0e2a5c] dark:border-sky-200/15 dark:bg-[#102447]/70 dark:text-[#b4c8e4] dark:hover:border-sky-300/40 dark:hover:text-white'
                }`}
              >
                {THAI_MONTHS_FULL[m.month - 1].slice(0, 6)} {String(m.yearCe + 543).slice(-2)}
              </button>
            );
          })}
        </div>
      ) : null}

      {/* Weekday Row */}
      <div className="mb-2 grid grid-cols-7 gap-1 text-center">
        {WEEKDAYS_TH.map((label, idx) => (
          <div
            key={label}
            className={`py-1 font-display text-xs font-semibold ${
              idx === 0 || idx === 6
                ? 'text-[#8499b5] dark:text-[#6680a6]'
                : 'text-[#526c8f] dark:text-[#96b0d2]'
            }`}
          >
            {label}
          </div>
        ))}
      </div>

      {/* Day Grid */}
      <div className="grid grid-cols-7 gap-1.5">
        {cells.map((cell, idx) => {
          if (!cell) {
            return <div key={`empty-${idx}`} className="aspect-square" />;
          }

          const dayEntries = entriesByDate.get(cell.iso) ?? [];
          const hasLogs = dayEntries.length > 0;
          const isSelected = selectedDateIso === cell.iso;
          const categories = Array.from(
            new Set(dayEntries.map((e) => e.category)),
          ) as ActivityCategory[];

          return (
            <button
              key={cell.iso}
              type="button"
              onClick={() => hasLogs && onSelectDate(cell.iso)}
              disabled={!hasLogs}
              aria-pressed={isSelected}
              aria-label={
                hasLogs
                  ? `วันที่ ${cell.day} ${THAI_MONTHS_FULL[month - 1]} ${yearCe + 543} มี ${dayEntries.length} บันทึก`
                  : `วันที่ ${cell.day} ไม่มีบันทึก`
              }
              className={`relative flex aspect-square flex-col items-center justify-center rounded-2xl border text-sm transition-all tabular-nums ${
                isSelected
                  ? 'border-[#0e2a5c] bg-[#0e2a5c] font-bold text-white shadow-md dark:border-[#64b2f6] dark:bg-[#1652b8]'
                  : hasLogs
                    ? 'border-[#1652b8]/20 bg-white/90 font-semibold text-[#0b1f44] hover:border-[#1652b8] hover:bg-[#eaf3ff] dark:border-sky-300/20 dark:bg-[#12274c]/85 dark:text-[#f2f6fc] dark:hover:border-[#64b2f6] dark:hover:bg-[#1a396e]'
                    : 'border-transparent bg-white/35 text-[#93a7c2] dark:bg-[#0b1933]/40 dark:text-[#4b6489]'
              }`}
            >
              <span>{cell.day}</span>
              {hasLogs ? (
                <span className="mt-1 flex items-center gap-0.5">
                  {categories.slice(0, 3).map((cat) => (
                    <span
                      key={cat}
                      className={`h-1.5 w-1.5 rounded-full ${
                        isSelected
                          ? cat === 'activity'
                            ? 'bg-[#f0b429]'
                            : 'bg-sky-200'
                          : CATEGORY_META[cat].dotClass
                      }`}
                    />
                  ))}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-[#0e2a5c]/10 pt-4 text-xs text-[#526c8f] dark:border-sky-200/12 dark:text-[#96b0d2]">
        {(['teaching', 'prep', 'activity', 'meeting', 'holiday'] as ActivityCategory[]).map(
          (cat) => (
            <span key={cat} className="inline-flex items-center gap-1.5">
              <span className={`h-2 w-2 rounded-full ${CATEGORY_META[cat].dotClass}`} />
              {CATEGORY_META[cat].shortLabel}
            </span>
          ),
        )}
      </div>
    </div>
  );
}
