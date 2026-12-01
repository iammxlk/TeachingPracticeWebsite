'use client';

import { useRef, type CSSProperties } from 'react';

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

  // Swap motion only follows the visitor's own month changes, never first load.
  const userNav = useRef(false);

  return (
    <div className="glass-pane rounded-3xl p-5 sm:p-6">
      {/* Calendar Header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-bold text-ink tabular-nums sm:text-xl">
            {THAI_MONTHS_FULL[month - 1]} {yearCe + 543}
          </h3>
          <p className="text-xs text-ink-3">
            คลิกวันที่มีจุดสีเพื่อดูรายละเอียดการปฏิบัติงานและภาพถ่ายประจำวัน
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={!canPrev}
            onClick={() => {
              userNav.current = true;
              if (canPrev) onChangeMonth(availableMonths[currentIdx - 1]);
            }}
            aria-label="เดือนก่อนหน้า"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-pane text-ink transition-colors hover:border-hairline-strong hover:bg-pane-strong disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
          <button
            type="button"
            disabled={!canNext}
            onClick={() => {
              userNav.current = true;
              if (canNext) onChangeMonth(availableMonths[currentIdx + 1]);
            }}
            aria-label="เดือนถัดไป"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-pane text-ink transition-colors hover:border-hairline-strong hover:bg-pane-strong disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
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
                onClick={() => {
                  userNav.current = true;
                  onChangeMonth(m);
                }}
                className={`hit-44 min-h-9 shrink-0 rounded-full border px-3 py-1 font-display text-xs font-medium transition-colors tabular-nums ${
                  active
                    ? 'border-navy bg-navy text-white dark:border-cobalt dark:bg-cobalt'
                    : 'border-hairline bg-pane text-ink-2 hover:border-hairline-strong hover:text-ink'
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
                ? 'text-ink-3/75'
                : 'text-ink-3'
            }`}
          >
            {label}
          </div>
        ))}
      </div>

      {/* Day Grid */}
      <div
        key={`${yearCe}-${month}`}
        className={`grid grid-cols-7 gap-1.5 ${userNav.current ? 'flip-grid' : ''}`}
      >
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
              style={{ '--d': idx } as CSSProperties}
              onClick={() => hasLogs && onSelectDate(cell.iso)}
              disabled={!hasLogs}
              aria-pressed={isSelected}
              aria-label={
                hasLogs
                  ? `วันที่ ${cell.day} ${THAI_MONTHS_FULL[month - 1]} ${yearCe + 543} มี ${dayEntries.length} บันทึก`
                  : `วันที่ ${cell.day} ไม่มีบันทึก`
              }
              className={`relative flex aspect-square flex-col items-center justify-center rounded-[7px] border text-sm transition-[transform,background-color,border-color,box-shadow] duration-300 tabular-nums ${
                isSelected
                  ? 'cell-selected border-navy bg-navy font-bold text-white dark:border-sky dark:bg-cobalt'
                  : hasLogs
                    ? 'cell-log border-hairline-strong/60 bg-pane-strong font-semibold text-ink hover:border-accent'
                    : 'border-transparent bg-pane-quiet/60 text-ink-3/70'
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
                            ? 'bg-gold'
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
      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-hairline pt-4 text-xs text-ink-3">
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
