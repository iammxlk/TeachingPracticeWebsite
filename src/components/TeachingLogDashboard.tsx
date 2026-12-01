'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  Camera,
  ExternalLink,
  FolderOpen,
  Search,
  Sheet,
} from 'lucide-react';
import { ActivityCalendar } from '@/components/ActivityCalendar';
import { DriveImage } from '@/components/DriveImage';
import { ImageLightbox, type LightboxItem } from '@/components/ImageLightbox';
import { WeeklyGalleryPanel } from '@/components/WeeklyGalleryPanel';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import {
  CATEGORY_META,
  findWeekForDate,
  type ActivityCategory,
  type DrivePhotoFile,
  type SemesterKey,
  type TeachingLogEntry,
  type WeeklyFolderGroup,
} from '@/lib/teaching-log-parser';

type SemesterFilter = 'all' | SemesterKey;

interface TeachingLogDashboardProps {
  entries: TeachingLogEntry[];
  weeklyFolders: WeeklyFolderGroup[];
  source: 'apps-script' | 'google-public';
  error?: string;
}

export function TeachingLogDashboard({
  entries,
  weeklyFolders,
  source,
  error,
}: TeachingLogDashboardProps) {
  const [semesterFilter, setSemesterFilter] = useState<SemesterFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | ActivityCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const semesterEntries = useMemo(() => {
    if (semesterFilter === 'all') return entries;
    return entries.filter((e) => e.semester === semesterFilter);
  }, [entries, semesterFilter]);

  const semesterWeeks = useMemo(() => {
    if (semesterFilter === 'all') return weeklyFolders;
    return weeklyFolders.filter((w) => w.semester === semesterFilter);
  }, [weeklyFolders, semesterFilter]);

  const availableMonths = useMemo(() => {
    const map = new Map<string, { yearCe: number; month: number }>();
    for (const entry of semesterEntries) {
      const key = `${entry.yearCe}-${entry.month}`;
      if (!map.has(key)) {
        map.set(key, { yearCe: entry.yearCe, month: entry.month });
      }
    }
    return Array.from(map.values()).sort((a, b) =>
      a.yearCe !== b.yearCe ? a.yearCe - b.yearCe : a.month - b.month,
    );
  }, [semesterEntries]);

  const [activeMonth, setActiveMonth] = useState<{ yearCe: number; month: number }>(() => {
    return availableMonths[0] ?? { yearCe: 2026, month: 5 };
  });

  const [selectedDateIso, setSelectedDateIso] = useState<string | null>(() => {
    return semesterEntries[0]?.dateIso ?? null;
  });

  useEffect(() => {
    if (availableMonths.length > 0) {
      const stillValid = availableMonths.some(
        (m) => m.yearCe === activeMonth.yearCe && m.month === activeMonth.month,
      );
      if (!stillValid) {
        setActiveMonth(availableMonths[0]);
      }
    }
    if (semesterEntries.length > 0) {
      const dateStillValid = semesterEntries.some(
        (e) => e.dateIso === selectedDateIso,
      );
      if (!dateStillValid) {
        setSelectedDateIso(semesterEntries[0].dateIso);
      }
    } else {
      setSelectedDateIso(null);
    }
  }, [availableMonths, semesterEntries, activeMonth.yearCe, activeMonth.month, selectedDateIso]);

  const entriesByDate = useMemo(() => {
    const map = new Map<string, TeachingLogEntry[]>();
    for (const entry of semesterEntries) {
      const list = map.get(entry.dateIso);
      if (list) {
        list.push(entry);
      } else {
        map.set(entry.dateIso, [entry]);
      }
    }
    return map;
  }, [semesterEntries]);

  const stats = useMemo(() => {
    const counts: Record<ActivityCategory, number> = {
      teaching: 0,
      prep: 0,
      activity: 0,
      meeting: 0,
      holiday: 0,
      other: 0,
    };

    let activeWorkDays = 0;
    let photoMentionDays = 0;

    for (const entry of semesterEntries) {
      counts[entry.category] += 1;
      if (entry.category !== 'holiday') {
        activeWorkDays += 1;
      }
      if (entry.photoFilenames.length > 0) {
        photoMentionDays += 1;
      }
    }

    return {
      totalRows: semesterEntries.length,
      activeWorkDays,
      photoMentionDays,
      counts,
    };
  }, [semesterEntries]);

  const [selectedWeek, setSelectedWeek] = useState<number | null>(
    semesterWeeks[0]?.week ?? null,
  );
  const [photosByWeek, setPhotosByWeek] = useState<Record<number, DrivePhotoFile[]>>({});
  const [loadingWeek, setLoadingWeek] = useState<number | null>(null);
  const [errorWeek, setErrorWeek] = useState<string | null>(null);
  const fetchedWeeksRef = useRef<Set<number>>(new Set());

  const loadWeekPhotos = useCallback(async (weekNum: number, force = false) => {
    if (!force && fetchedWeeksRef.current.has(weekNum)) {
      return;
    }
    fetchedWeeksRef.current.add(weekNum);
    setLoadingWeek(weekNum);
    setErrorWeek(null);

    try {
      const res = await fetch(`/api/weekly-photos/${weekNum}`);
      const data = (await res.json()) as {
        photos?: DrivePhotoFile[];
        error?: string;
      };
      if (!res.ok || data.error) {
        fetchedWeeksRef.current.delete(weekNum);
        setErrorWeek(data.error ?? 'โหลดภาพไม่สำเร็จ');
        return;
      }
      setPhotosByWeek((prev) => ({
        ...prev,
        [weekNum]: data.photos ?? [],
      }));
    } catch {
      fetchedWeeksRef.current.delete(weekNum);
      setErrorWeek('ไม่สามารถเชื่อมต่อเพื่อโหลดภาพจาก Google Drive ได้');
    } finally {
      setLoadingWeek((curr) => (curr === weekNum ? null : curr));
    }
  }, []);

  const handleSelectWeek = useCallback(
    (weekNum: number) => {
      setSelectedWeek(weekNum);
      void loadWeekPhotos(weekNum);
    },
    [loadWeekPhotos],
  );

  const selectedDayEntries = useMemo(() => {
    if (!selectedDateIso) return [];
    return entriesByDate.get(selectedDateIso) ?? [];
  }, [selectedDateIso, entriesByDate]);

  const matchedWeekForSelectedDay = useMemo(() => {
    if (!selectedDateIso) return null;
    return findWeekForDate(selectedDateIso, weeklyFolders);
  }, [selectedDateIso, weeklyFolders]);

  useEffect(() => {
    if (!matchedWeekForSelectedDay) return;
    const hasFilenames = selectedDayEntries.some(
      (e) => e.photoFilenames.length > 0,
    );
    if (hasFilenames) {
      void loadWeekPhotos(matchedWeekForSelectedDay.week);
    }
  }, [matchedWeekForSelectedDay, selectedDayEntries, loadWeekPhotos]);

  const matchedDayPhotos = useMemo(() => {
    if (!matchedWeekForSelectedDay) return [];
    const weekPhotos = photosByWeek[matchedWeekForSelectedDay.week] ?? [];
    if (weekPhotos.length === 0) return [];

    const wantedNames = new Set(
      selectedDayEntries.flatMap((e) =>
        e.photoFilenames.map((name) => name.toLowerCase()),
      ),
    );
    if (wantedNames.size === 0) return [];

    return weekPhotos.filter((p) => wantedNames.has(p.name.toLowerCase()));
  }, [matchedWeekForSelectedDay, photosByWeek, selectedDayEntries]);

  const filteredTimelineEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return semesterEntries.filter((entry) => {
      if (categoryFilter !== 'all' && entry.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      return (
        entry.activity.toLowerCase().includes(q) ||
        entry.details.toLowerCase().includes(q) ||
        entry.note.toLowerCase().includes(q) ||
        entry.displayThai.toLowerCase().includes(q)
      );
    });
  }, [semesterEntries, categoryFilter, searchQuery]);

  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = useCallback(
    (photos: DrivePhotoFile[], index: number, metaLabel: string) => {
      setLightboxItems(
        photos.map((p) => ({
          id: p.id,
          fullUrl: p.fullUrl,
          viewUrl: p.viewUrl,
          caption: p.name,
          meta: metaLabel,
        })),
      );
      setLightboxIndex(index);
    },
    [],
  );

  const handleJumpToDate = useCallback((entry: TeachingLogEntry) => {
    setSelectedDateIso(entry.dateIso);
    setActiveMonth({ yearCe: entry.yearCe, month: entry.month });
  }, []);

  return (
    <div className="space-y-10">
      {/* Error Notice */}
      {error ? (
        <div className="glass-pane flex items-start gap-3 rounded-2xl border-[#f0b429]/50 bg-[#fff8e1]/90 p-5 text-[#7a5200] dark:border-[#f0b429]/35 dark:bg-[#3a2a07]/85 dark:text-[#fde68a]">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div className="text-sm">
            <p className="font-display font-bold">ไม่สามารถดึงข้อมูลล่าสุดจาก Google ชั่วคราว</p>
            <p className="mt-1">{error}</p>
          </div>
        </div>
      ) : null}

      {/* Top Controls */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div
          role="tablist"
          aria-label="เลือกภาคเรียน"
          className="inline-flex flex-wrap rounded-full border border-[#0e2a5c]/14 bg-white/80 p-1 backdrop-blur-md dark:border-sky-200/15 dark:bg-[#0c1b36]/90"
        >
          {(
            [
              { key: 'all', label: 'ทั้งหมด (ปีการศึกษา 2569)' },
              { key: '1/2569', label: 'ภาคเรียนที่ 1/2569' },
              { key: '2/2569', label: 'ภาคเรียนที่ 2/2569' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={semesterFilter === tab.key}
              onClick={() => setSemesterFilter(tab.key)}
              className={`rounded-full px-4 py-2 font-display text-xs font-semibold transition-all sm:text-sm ${
                semesterFilter === tab.key
                  ? 'bg-[#0e2a5c] text-white shadow-sm dark:bg-[#1652b8]'
                  : 'text-[#334e73] hover:text-[#0e2a5c] dark:text-[#b4c8e4] dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={PORTFOLIO_DATA.googleSources.sheetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cdti-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-display text-xs font-semibold"
          >
            <Sheet
              className="h-3.5 w-3.5 text-[#0d9488] dark:text-[#2dd4bf]"
              aria-hidden="true"
            />
            Google Sheet ต้นฉบับ
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
          <a
            href={PORTFOLIO_DATA.googleSources.weeklyRootFolderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cdti-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-display text-xs font-semibold"
          >
            <FolderOpen
              className="h-3.5 w-3.5 text-[#1652b8] dark:text-[#64b2f6]"
              aria-hidden="true"
            />
            โฟลเดอร์ภาพทั้งหมด
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Summary Statistics & Category Distribution Bar */}
      <section className="glass-pane rounded-3xl p-6 sm:p-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {[
            {
              label: 'วันปฏิบัติงานจริง',
              value: stats.activeWorkDays,
              unit: 'วัน',
            },
            {
              label: 'เข้าสอน / TA / คุมสอบ',
              value: stats.counts.teaching,
              unit: 'วัน',
            },
            {
              label: 'เตรียมการสอนและสื่อ',
              value: stats.counts.prep,
              unit: 'วัน',
            },
            {
              label: 'กิจกรรมโรงเรียนและชมรม',
              value: stats.counts.activity + stats.counts.meeting,
              unit: 'วัน',
            },
            {
              label: 'โฟลเดอร์ภาพรายสัปดาห์',
              value: semesterWeeks.length,
              unit: 'สัปดาห์',
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[#0e2a5c]/10 bg-white/75 p-4 dark:border-sky-200/12 dark:bg-[#102447]/70"
            >
              <p className="text-xs font-medium text-[#526c8f] dark:text-[#96b0d2]">
                {item.label}
              </p>
              <p className="mt-1.5 font-display text-2xl font-extrabold text-[#0b1f44] tabular-nums dark:text-[#f2f6fc] sm:text-3xl">
                {item.value}
                <span className="ml-1.5 text-sm font-medium text-[#526c8f] dark:text-[#96b0d2]">
                  {item.unit}
                </span>
              </p>
            </div>
          ))}
        </div>

        {/* Proportional Category Distribution Bar */}
        {stats.totalRows > 0 ? (
          <div className="mt-6 border-t border-[#0e2a5c]/10 pt-5 dark:border-sky-200/12">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-display font-semibold text-[#0b1f44] dark:text-[#f2f6fc]">
                สัดส่วนภาระงานทั้งหมด ({stats.totalRows} บันทึก)
              </span>
              <span className="text-[#526c8f] dark:text-[#96b0d2]">
                แหล่งข้อมูล:{' '}
                {source === 'apps-script'
                  ? 'Google Apps Script API'
                  : 'Google Sheet & Drive ซิงก์อัตโนมัติ'}
              </span>
            </div>

            <div className="flex h-3 w-full overflow-hidden rounded-full bg-[#e4eefc] dark:bg-[#102447]">
              {(
                ['teaching', 'prep', 'activity', 'meeting', 'holiday', 'other'] as ActivityCategory[]
              ).map((cat) => {
                const count = stats.counts[cat];
                if (count === 0) return null;
                const pct = (count / stats.totalRows) * 100;
                return (
                  <div
                    key={cat}
                    style={{ width: `${pct}%` }}
                    title={`${CATEGORY_META[cat].label}: ${count} วัน (${Math.round(pct)}%)`}
                    className={`${CATEGORY_META[cat].barClass} h-full transition-all`}
                  />
                );
              })}
            </div>

            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-[#334e73] tabular-nums dark:text-[#c2d4ee]">
              {(
                ['teaching', 'prep', 'activity', 'meeting', 'holiday', 'other'] as ActivityCategory[]
              ).map((cat) => {
                const count = stats.counts[cat];
                if (count === 0) return null;
                const pct = Math.round((count / stats.totalRows) * 100);
                return (
                  <span key={cat} className="inline-flex items-center gap-1.5">
                    <span className={`h-2.5 w-2.5 rounded-full ${CATEGORY_META[cat].dotClass}`} />
                    {CATEGORY_META[cat].label}: <strong className="dark:text-white">{count}</strong> ({pct}%)
                  </span>
                );
              })}
            </div>
          </div>
        ) : null}
      </section>

      {/* Interactive Calendar + Selected Day Inspector */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <ActivityCalendar
            activeMonth={activeMonth}
            availableMonths={availableMonths}
            entriesByDate={entriesByDate}
            selectedDateIso={selectedDateIso}
            onSelectDate={(iso) => setSelectedDateIso(iso)}
            onChangeMonth={(m) => setActiveMonth(m)}
          />
        </div>

        {/* Selected Day Inspector */}
        <div className="glass-pane rounded-3xl p-6 sm:p-7 lg:col-span-5">
          <div className="mb-4 flex items-center justify-between gap-3 border-b border-[#0e2a5c]/10 pb-4 dark:border-sky-200/12">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0e2a5c] text-[#f0b429] dark:bg-[#1652b8]">
                <Calendar className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-[#0b1f44] tabular-nums dark:text-[#f2f6fc]">
                  {selectedDayEntries[0]?.displayThai ?? 'เลือกวันที่ในปฏิทิน'}
                </h3>
                {selectedDayEntries[0] ? (
                  <p className="text-xs text-[#526c8f] dark:text-[#96b0d2]">
                    ภาคเรียนที่ {selectedDayEntries[0].semester}
                    {matchedWeekForSelectedDay
                      ? ` · ${matchedWeekForSelectedDay.label}`
                      : ''}
                  </p>
                ) : null}
              </div>
            </div>
          </div>

          {selectedDayEntries.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#526c8f] dark:text-[#96b0d2]">
              คลิกวันที่ที่มีจุดสีในปฏิทินด้านซ้ายเพื่ออ่านรายละเอียดการปฏิบัติงาน
            </p>
          ) : (
            <div className="space-y-4">
              {selectedDayEntries.map((entry) => (
                <div
                  key={entry.id}
                  className="rounded-2xl border border-[#0e2a5c]/10 bg-white/80 p-4 dark:border-sky-200/12 dark:bg-[#102447]/70"
                >
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-display text-xs font-semibold ${CATEGORY_META[entry.category].pillClass}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${CATEGORY_META[entry.category].dotClass}`}
                    />
                    {CATEGORY_META[entry.category].label}
                  </span>

                  <h4 className="mt-2.5 font-display text-base font-bold text-[#0b1f44] dark:text-[#f2f6fc]">
                    {entry.activity}
                  </h4>

                  {entry.details ? (
                    <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-[#334e73] dark:text-[#c2d4ee]">
                      {entry.details}
                    </p>
                  ) : null}

                  {entry.note ? (
                    <p className="mt-2 rounded-xl bg-[#eef4fc] px-3 py-2 text-xs text-[#334e73] dark:bg-[#0b1933] dark:text-[#c2d4ee]">
                      <strong>หมายเหตุ:</strong> {entry.note}
                    </p>
                  ) : null}
                </div>
              ))}

              {/* Auto-matched Day Photos */}
              {selectedDayEntries.some((e) => e.photoFilenames.length > 0) ? (
                <div className="rounded-2xl border border-[#1652b8]/16 bg-[#f2f7ff]/85 p-4 dark:border-sky-300/20 dark:bg-[#0e2245]/85">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-display text-xs font-semibold text-[#0e2a5c] dark:text-[#f2f6fc]">
                      <Camera
                        className="h-3.5 w-3.5 text-[#1652b8] dark:text-[#64b2f6]"
                        aria-hidden="true"
                      />
                      ภาพถ่ายประกอบประจำวัน
                    </span>
                    {matchedWeekForSelectedDay ? (
                      <button
                        type="button"
                        onClick={() => {
                          handleSelectWeek(matchedWeekForSelectedDay.week);
                          document
                            .getElementById('weekly-photo-archive')
                            ?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="font-display text-xs font-semibold text-[#1652b8] hover:underline dark:text-[#64b2f6]"
                      >
                        ดูทั้งหมดใน {matchedWeekForSelectedDay.label}
                      </button>
                    ) : null}
                  </div>

                  {matchedWeekForSelectedDay &&
                  loadingWeek === matchedWeekForSelectedDay.week ? (
                    <div className="grid grid-cols-2 gap-2">
                      <div className="aspect-[4/3] animate-pulse rounded-xl bg-[#dce9fa] dark:bg-[#173363]" />
                      <div className="aspect-[4/3] animate-pulse rounded-xl bg-[#dce9fa] dark:bg-[#173363]" />
                    </div>
                  ) : matchedDayPhotos.length > 0 ? (
                    <div className="grid grid-cols-2 gap-2.5">
                      {matchedDayPhotos.map((photo, idx) => (
                        <button
                          key={photo.id}
                          type="button"
                          onClick={() =>
                            openLightbox(
                              matchedDayPhotos,
                              idx,
                              selectedDayEntries[0]?.displayThai ?? '',
                            )
                          }
                          className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-[#0e2a5c]/12 bg-white dark:border-sky-200/18 dark:bg-[#102447]"
                        >
                          <DriveImage
                            src={photo.thumbnailUrl}
                            alt={photo.name}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-[#526c8f] dark:text-[#96b0d2]">
                      อ้างอิงไฟล์:{' '}
                      {selectedDayEntries
                        .flatMap((e) => e.photoFilenames)
                        .join(', ')}
                    </p>
                  )}
                </div>
              ) : matchedWeekForSelectedDay ? (
                <button
                  type="button"
                  onClick={() => {
                    handleSelectWeek(matchedWeekForSelectedDay.week);
                    document
                      .getElementById('weekly-photo-archive')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="btn-cdti-glass inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 font-display text-xs font-semibold"
                >
                  <FolderOpen
                    className="h-4 w-4 text-[#1652b8] dark:text-[#64b2f6]"
                    aria-hidden="true"
                  />
                  เปิดดูภาพทั้งหมดของ {matchedWeekForSelectedDay.label}
                </button>
              ) : null}
            </div>
          )}
        </div>
      </section>

      {/* Weekly Google Drive Photo Gallery */}
      <section id="weekly-photo-archive" className="scroll-mt-24">
        <WeeklyGalleryPanel
          weeks={semesterWeeks}
          selectedWeek={selectedWeek}
          photosByWeek={photosByWeek}
          loadingWeek={loadingWeek}
          errorWeek={errorWeek}
          onSelectWeek={handleSelectWeek}
          onRetryWeek={(weekNum) => void loadWeekPhotos(weekNum, true)}
          onOpenLightbox={openLightbox}
        />
      </section>

      {/* Searchable & Filterable Teaching Log Records */}
      <section className="glass-pane rounded-3xl p-5 sm:p-8">
        <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h3 className="font-display text-xl font-bold text-[#0b1f44] dark:text-[#f2f6fc] sm:text-2xl">
              ตารางบันทึกการปฏิบัติงานทั้งหมด
            </h3>
            <p className="mt-1 text-sm text-[#526c8f] tabular-nums dark:text-[#96b0d2]">
              แสดง {filteredTimelineEntries.length} จาก {semesterEntries.length} รายการ (คลิกแถวใดก็ได้เพื่อดูบนปฏิทิน)
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526c8f] dark:text-[#96b0d2]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหากิจกรรม วิชา หรือวันที่..."
              aria-label="ค้นหาบันทึกการฝึกสอน"
              className="w-full rounded-full border border-[#0e2a5c]/15 bg-white/85 py-2.5 pl-10 pr-4 text-sm text-[#0b1f44] placeholder:text-[#6b82a1] focus:border-[#1652b8] focus:outline-none dark:border-sky-200/18 dark:bg-[#102447]/85 dark:text-[#f2f6fc] dark:placeholder:text-[#8ea7c9] dark:focus:border-[#64b2f6]"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mb-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategoryFilter('all')}
            className={`rounded-full border px-3.5 py-1.5 font-display text-xs font-semibold transition-colors ${
              categoryFilter === 'all'
                ? 'border-[#0e2a5c] bg-[#0e2a5c] text-white dark:border-[#1652b8] dark:bg-[#1652b8]'
                : 'border-[#0e2a5c]/14 bg-white/80 text-[#334e73] hover:border-[#1652b8]/35 dark:border-sky-200/15 dark:bg-[#102447]/75 dark:text-[#c2d4ee] dark:hover:border-sky-300/40'
            }`}
          >
            ทุกหมวด ({semesterEntries.length})
          </button>
          {(
            ['teaching', 'prep', 'activity', 'meeting', 'holiday'] as ActivityCategory[]
          ).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-display text-xs font-semibold transition-colors tabular-nums ${
                categoryFilter === cat
                  ? 'border-[#0e2a5c] bg-[#0e2a5c] text-white dark:border-[#1652b8] dark:bg-[#1652b8]'
                  : 'border-[#0e2a5c]/14 bg-white/80 text-[#334e73] hover:border-[#1652b8]/35 dark:border-sky-200/15 dark:bg-[#102447]/75 dark:text-[#c2d4ee] dark:hover:border-sky-300/40'
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  categoryFilter === cat ? 'bg-[#f0b429]' : CATEGORY_META[cat].dotClass
                }`}
              />
              {CATEGORY_META[cat].shortLabel} ({stats.counts[cat]})
            </button>
          ))}
        </div>

        {/* Responsive Records List */}
        {filteredTimelineEntries.length === 0 ? (
          <div className="rounded-2xl border border-[#0e2a5c]/10 bg-white/65 py-10 text-center text-sm text-[#526c8f] dark:border-sky-200/12 dark:bg-[#102447]/60 dark:text-[#96b0d2]">
            ไม่พบรายการที่ตรงกับคำค้นหาหรือตัวกรองที่เลือก
          </div>
        ) : (
          <div className="max-h-[540px] divide-y divide-[#0e2a5c]/10 overflow-y-auto rounded-2xl border border-[#0e2a5c]/10 bg-white/75 dark:divide-sky-200/10 dark:border-sky-200/12 dark:bg-[#0d1f3e]/80">
            {filteredTimelineEntries.map((entry) => {
              const isSelected = selectedDateIso === entry.dateIso;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => handleJumpToDate(entry)}
                  className={`grid w-full grid-cols-1 gap-2 px-4 py-3.5 text-left transition-colors sm:grid-cols-12 sm:items-start sm:gap-4 ${
                    isSelected
                      ? 'bg-[#eaf3ff] dark:bg-[#163466]'
                      : 'hover:bg-[#f4f8ff] dark:hover:bg-[#122a54]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 sm:col-span-3 sm:block">
                    <span className="font-display text-sm font-bold text-[#0b1f44] tabular-nums dark:text-[#f2f6fc]">
                      {entry.displayThai}
                    </span>
                    <span className="block text-xs text-[#526c8f] dark:text-[#8ea7c9]">
                      เทอม {entry.semester}
                    </span>
                  </div>

                  <div className="sm:col-span-6">
                    <p className="font-display text-sm font-semibold text-[#0b1f44] dark:text-[#f2f6fc]">
                      {entry.activity}
                    </p>
                    {entry.details ? (
                      <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[#526c8f] dark:text-[#9cb4d4]">
                        {entry.details}
                      </p>
                    ) : null}
                    {entry.note ? (
                      <p className="mt-1 text-xs text-[#7a5200] dark:text-[#fde68a]">
                        หมายเหตุ: {entry.note}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 sm:col-span-3 sm:justify-end">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-display text-[11px] font-semibold ${CATEGORY_META[entry.category].pillClass}`}
                    >
                      {CATEGORY_META[entry.category].shortLabel}
                    </span>
                    {entry.photoFilenames.length > 0 ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#1652b8]/20 bg-white px-2 py-0.5 text-[11px] font-medium text-[#1652b8] tabular-nums dark:border-sky-300/25 dark:bg-[#102447] dark:text-[#64b2f6]">
                        <Camera className="h-3 w-3" aria-hidden="true" />
                        {entry.photoFilenames.length}
                      </span>
                    ) : null}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      <ImageLightbox
        items={lightboxItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </div>
  );
}
