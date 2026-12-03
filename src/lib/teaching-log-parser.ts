import { getDriveFolderUrl, getDriveThumbnailUrl, getDriveViewUrl } from '@/lib/google-drive';

export type SemesterKey = '1/2569' | '2/2569';

export type ActivityCategory =
  | 'teaching'
  | 'prep'
  | 'activity'
  | 'meeting'
  | 'holiday'
  | 'other';

export interface NormalizedDate {
  iso: string;
  displayThai: string;
  yearCe: number;
  month: number;
  day: number;
}

export interface TeachingLogEntry {
  id: string;
  dateIso: string;
  displayThai: string;
  yearCe: number;
  month: number;
  day: number;
  semester: SemesterKey;
  monthSection: string;
  activity: string;
  details: string;
  note: string;
  category: ActivityCategory;
  photoFilenames: string[];
}

export interface WeeklyFolderGroup {
  week: number;
  label: string;
  dateRangeLabel: string;
  startDateIso: string | null;
  endDateIso: string | null;
  semester: SemesterKey;
  folderIds: string[];
  folderUrls: string[];
}

export interface DrivePhotoFile {
  id: string;
  name: string;
  thumbnailUrl: string;
  fullUrl: string;
  viewUrl: string;
}

export const CATEGORY_META: Record<
  ActivityCategory,
  {
    label: string;
    shortLabel: string;
    dotClass: string;
    pillClass: string;
    barClass: string;
  }
> = {
  teaching: {
    label: 'การสอน / TA / คุมสอบ',
    shortLabel: 'การสอน',
    dotClass: 'bg-[#1652b8] dark:bg-[#60a5fa]',
    pillClass:
      'bg-[#1652b8]/12 text-[#0e2a5c] border-[#1652b8]/25 dark:bg-[#3498f0]/20 dark:text-[#d8ecff] dark:border-[#3498f0]/35',
    barClass: 'bg-[#1652b8] dark:bg-[#3b82f6]',
  },
  prep: {
    label: 'เตรียมการสอน & สื่อ',
    shortLabel: 'เตรียมสอน',
    dotClass: 'bg-[#3498f0] dark:bg-[#38bdf8]',
    pillClass:
      'bg-[#3498f0]/14 text-[#0e3f73] border-[#3498f0]/30 dark:bg-[#38bdf8]/18 dark:text-[#bae6fd] dark:border-[#38bdf8]/35',
    barClass: 'bg-[#3498f0] dark:bg-[#38bdf8]',
  },
  activity: {
    label: 'กิจกรรมโรงเรียน & ชมรม',
    shortLabel: 'กิจกรรม',
    dotClass: 'bg-[#f0b429]',
    pillClass:
      'bg-[#f0b429]/18 text-[#7a5200] border-[#f0b429]/40 dark:bg-[#f0b429]/18 dark:text-[#fde68a] dark:border-[#f0b429]/38',
    barClass: 'bg-[#f0b429]',
  },
  meeting: {
    label: 'ประชุม / อบรม / นิเทศ',
    shortLabel: 'ประชุม/อบรม',
    dotClass: 'bg-[#0d9488] dark:bg-[#2dd4bf]',
    pillClass:
      'bg-[#0d9488]/12 text-[#0f5b56] border-[#0d9488]/28 dark:bg-[#2dd4bf]/16 dark:text-[#99f6e4] dark:border-[#2dd4bf]/35',
    barClass: 'bg-[#0d9488] dark:bg-[#2dd4bf]',
  },
  holiday: {
    label: 'วันหยุด / ลากิจ',
    shortLabel: 'วันหยุด/ลา',
    dotClass: 'bg-[#94a3b8]',
    pillClass:
      'bg-[#64748b]/12 text-[#334155] border-[#64748b]/25 dark:bg-slate-400/18 dark:text-slate-200 dark:border-slate-400/30',
    barClass: 'bg-[#94a3b8]',
  },
  other: {
    label: 'ภารกิจอื่นๆ',
    shortLabel: 'อื่นๆ',
    dotClass: 'bg-[#475569] dark:bg-[#cbd5e1]',
    pillClass:
      'bg-[#475569]/12 text-[#1e293b] border-[#475569]/25 dark:bg-slate-400/15 dark:text-slate-200 dark:border-slate-400/25',
    barClass: 'bg-[#475569] dark:bg-[#94a3b8]',
  },
};

export const THAI_MONTHS_SHORT = [
  'ม.ค.',
  'ก.พ.',
  'มี.ค.',
  'เม.ย.',
  'พ.ค.',
  'มิ.ย.',
  'ก.ค.',
  'ส.ค.',
  'ก.ย.',
  'ต.ค.',
  'พ.ย.',
  'ธ.ค.',
] as const;

export const THAI_MONTHS_FULL = [
  'มกราคม',
  'กุมภาพันธ์',
  'มีนาคม',
  'เมษายน',
  'พฤษภาคม',
  'มิถุนายน',
  'กรกฎาคม',
  'สิงหาคม',
  'กันยายน',
  'ตุลาคม',
  'พฤศจิกายน',
  'ธันวาคม',
] as const;

const IMAGE_EXT_REGEX = /\.(jpe?g|png|webp|gif|heic|heif|bmp)$/i;
const DATE_REGEX = /^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/;
const WEEK_FOLDER_REGEX =
  /w(\d+)\s*[-–]\s*วันที่\s*(\d{1,2}\/\d{1,2}\/\d{2,4})\s*[-–]\s*(\d{1,2}\/\d{1,2}\/\d{2,4})/i;
const WEEK_NUM_ONLY_REGEX = /^w(\d+)/i;

function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentField = '';
  let inQuotes = false;

  const clean = text.replace(/^\uFEFF/, '');

  for (let i = 0; i < clean.length; i += 1) {
    const ch = clean[i];
    const next = clean[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        currentField += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        currentField += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      currentRow.push(currentField);
      currentField = '';
    } else if (ch === '\r' && next === '\n') {
      currentRow.push(currentField);
      rows.push(currentRow);
      currentRow = [];
      currentField = '';
      i += 1;
    } else if (ch === '\n' || ch === '\r') {
      currentRow.push(currentField);
      rows.push(currentRow);
      currentRow = [];
      currentField = '';
    } else {
      currentField += ch;
    }
  }

  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField);
    rows.push(currentRow);
  }

  return rows;
}

export function normalizeThaiDate(raw: string): NormalizedDate | null {
  const trimmed = raw.trim();
  const match = DATE_REGEX.exec(trimmed);
  if (!match) return null;

  const day = Number(match[1]);
  const month = Number(match[2]);
  const rawYear = Number(match[3]);

  if (Number.isNaN(day) || Number.isNaN(month) || Number.isNaN(rawYear)) {
    return null;
  }
  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }

  let yearCe: number;
  if (rawYear < 100) {
    // 2-digit Thai BE year such as 69 -> 2569 -> 2026, 70 -> 2570 -> 2027
    yearCe = 2500 + rawYear - 543;
  } else if (rawYear > 2400) {
    yearCe = rawYear - 543;
  } else {
    yearCe = rawYear;
  }

  const yearBe = yearCe + 543;
  const iso = `${yearCe}-${pad2(month)}-${pad2(day)}`;
  const displayThai = `${day} ${THAI_MONTHS_SHORT[month - 1]} ${yearBe}`;

  return { iso, displayThai, yearCe, month, day };
}

export function classifyActivity(
  activity: string,
  details: string,
  note: string,
): ActivityCategory {
  const act = activity.trim();
  const det = details.trim();
  const nt = note.trim();
  const combined = `${act} ${det}`.toLowerCase();
  const noteLower = nt.toLowerCase();

  const isDashActivity = act === '' || act === '-';
  if (
    isDashActivity &&
    (noteLower.includes('หยุด') ||
      noteLower.includes('ลากิจ') ||
      noteLower.includes('ลาป่วย') ||
      noteLower.includes('ลาพัก'))
  ) {
    return 'holiday';
  }

  if (
    combined.includes('สอน') &&
    !combined.startsWith('เตรียมการสอน') &&
    !combined.startsWith('เตรียมสอน')
  ) {
    // Explicit teaching, substitute teaching, TA, or exam proctoring
    if (
      combined.includes('เข้าสอน') ||
      combined.includes('สอนวิชา') ||
      combined.includes('สอนเเทน') ||
      combined.includes('สอนแทน') ||
      combined.includes('ช่วยสอน') ||
      /\bta\b/i.test(combined)
    ) {
      return 'teaching';
    }
  }

  if (
    /\bta\b/i.test(combined) ||
    combined.includes('คุมสอบ') ||
    combined.includes('สอบปลายภาค') ||
    combined.includes('สอบกลางภาค')
  ) {
    return 'teaching';
  }

  if (
    combined.includes('เตรียมการสอน') ||
    combined.includes('เตรียมสอน') ||
    combined.includes('เตรียมแผน') ||
    combined.includes('เตรียมเเผน') ||
    combined.includes('สื่อการสอน') ||
    combined.includes('ตรวจงาน') ||
    combined.includes('ตรวจข้อสอบ')
  ) {
    return 'prep';
  }

  if (
    combined.includes('ปฐมนิเทศ') ||
    combined.includes('กิจกรรม') ||
    combined.includes('ชมรม') ||
    combined.includes('ยืนเวร') ||
    combined.includes('จำหน่ายหนังสือ') ||
    combined.includes('จัดหนังสือ') ||
    combined.includes('ทัศนศึกษา') ||
    combined.includes('เปิดเทอม') ||
    combined.includes('เปิดภาคเรียน') ||
    combined.includes('พิธี')
  ) {
    return 'activity';
  }

  if (
    combined.includes('อบรม') ||
    combined.includes('ประชุม') ||
    (combined.includes('นิเทศ') && !combined.includes('ปฐมนิเทศ')) ||
    combined.includes('อธิการบดี') ||
    combined.includes('นำเสนอผลงาน')
  ) {
    return 'meeting';
  }

  if (isDashActivity && nt !== '' && nt !== '-') {
    return 'holiday';
  }

  if (combined.includes('สอน')) {
    return 'teaching';
  }

  return 'other';
}

export function parsePhotoFilenames(raw: string): string[] {
  const trimmed = raw.trim();
  if (!trimmed || trimmed === '-') return [];

  return trimmed
    .split(/[\s,;\n]+/)
    .map((part) => part.trim())
    .filter((part) => part.length > 0 && part !== '-' && IMAGE_EXT_REGEX.test(part));
}

export function parseTeachingLogCsv(
  csv: string,
  semester: SemesterKey,
): TeachingLogEntry[] {
  const rows = parseCsv(csv);
  const entries: TeachingLogEntry[] = [];
  let currentMonthSection = '';

  rows.forEach((cols, rowIdx) => {
    const c0 = (cols[0] ?? '').trim();
    const c1 = (cols[1] ?? '').trim();
    const c2 = (cols[2] ?? '').trim();
    const c3 = (cols[3] ?? '').trim();
    const c4 = (cols[4] ?? '').trim();

    if (!c0 && !c1 && !c2 && !c3 && !c4) {
      return;
    }

    if (c0.includes('เดือน')) {
      currentMonthSection = c0.replace(/^[^\u0E00-\u0E7FA-Za-z0-9]+/, '').trim();
      return;
    }

    const parsedDate = normalizeThaiDate(c0);
    if (!parsedDate) return;

    // Skip rows that have literally no activity, details, photos, or note
    const hasMeaningfulContent = [c1, c2, c3, c4].some(
      (cell) => cell !== '' && cell !== '-',
    );
    if (!hasMeaningfulContent) return;

    const cleanDash = (v: string) => (v === '-' ? '' : v);

    const activity = cleanDash(c1);
    const details = cleanDash(c2);
    const note = cleanDash(c4);

    entries.push({
      id: `${semester}-${parsedDate.iso}-${rowIdx}`,
      dateIso: parsedDate.iso,
      displayThai: parsedDate.displayThai,
      yearCe: parsedDate.yearCe,
      month: parsedDate.month,
      day: parsedDate.day,
      semester,
      monthSection:
        currentMonthSection ||
        `เดือน${THAI_MONTHS_FULL[parsedDate.month - 1]} ${parsedDate.yearCe + 543}`,
      activity: activity || (note ? note : 'บันทึกปฏิบัติงาน'),
      details,
      note,
      category: classifyActivity(c1, c2, c4),
      photoFilenames: parsePhotoFilenames(c3),
    });
  });

  return entries;
}

export function parseDriveFoldersHtml(html: string): WeeklyFolderGroup[] {
  const folderRegex =
    /href="https:\/\/drive\.google\.com\/drive\/folders\/([^"?/]+)"[\s\S]*?<div class="flip-entry-title">([^<]+)<\/div>/g;

  const byWeek = new Map<number, WeeklyFolderGroup>();
  let match: RegExpExecArray | null;

  while ((match = folderRegex.exec(html)) !== null) {
    const folderId = match[1].trim();
    const rawTitle = decodeHtmlEntities(match[2].trim());

    const rangeMatch = WEEK_FOLDER_REGEX.exec(rawTitle);
    const fallbackMatch = !rangeMatch ? WEEK_NUM_ONLY_REGEX.exec(rawTitle) : null;

    if (!rangeMatch && !fallbackMatch) continue;

    const week = Number(rangeMatch ? rangeMatch[1] : fallbackMatch?.[1]);
    if (Number.isNaN(week)) continue;

    const startDate = rangeMatch ? normalizeThaiDate(rangeMatch[2]) : null;
    const endDate = rangeMatch ? normalizeThaiDate(rangeMatch[3]) : null;
    const dateRangeLabel = rangeMatch
      ? `${rangeMatch[2]} – ${rangeMatch[3]}`
      : rawTitle;

    // Term 1/2569 ends Sep 25, 2026 (w1–w21); Term 2/2569 starts after Sep 2026
    const semester: SemesterKey =
      startDate && startDate.iso >= '2026-09-28'
        ? '2/2569'
        : week >= 22
          ? '2/2569'
          : '1/2569';

    const existing = byWeek.get(week);
    if (existing) {
      if (!existing.folderIds.includes(folderId)) {
        existing.folderIds.push(folderId);
        existing.folderUrls.push(getDriveFolderUrl(folderId));
      }
    } else {
      byWeek.set(week, {
        week,
        label: `สัปดาห์ที่ ${week}`,
        dateRangeLabel,
        startDateIso: startDate?.iso ?? null,
        endDateIso: endDate?.iso ?? null,
        semester,
        folderIds: [folderId],
        folderUrls: [getDriveFolderUrl(folderId)],
      });
    }
  }

  return Array.from(byWeek.values()).sort((a, b) => a.week - b.week);
}

export function parseDriveFilesHtml(html: string): DrivePhotoFile[] {
  const fileRegex =
    /href="https:\/\/drive\.google\.com\/file\/d\/([^/"?]+)\/view[^"]*"[\s\S]*?<div class="flip-entry-title">([^<]+)<\/div>/g;

  const seen = new Set<string>();
  const files: DrivePhotoFile[] = [];
  let match: RegExpExecArray | null;

  while ((match = fileRegex.exec(html)) !== null) {
    const id = match[1].trim();
    const name = decodeHtmlEntities(match[2].trim());

    if (seen.has(id)) continue;
    if (!IMAGE_EXT_REGEX.test(name)) continue;

    seen.add(id);
    files.push({
      id,
      name,
      thumbnailUrl: getDriveThumbnailUrl(id, 1000),
      fullUrl: getDriveThumbnailUrl(id, 1600),
      viewUrl: getDriveViewUrl(id),
    });
  }

  return files;
}

export function findWeekForDate(
  dateIso: string,
  weeklyFolders: WeeklyFolderGroup[],
): WeeklyFolderGroup | null {
  for (const folder of weeklyFolders) {
    if (folder.startDateIso && folder.endDateIso) {
      if (dateIso >= folder.startDateIso && dateIso <= folder.endDateIso) {
        return folder;
      }
    }
  }
  return null;
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}
