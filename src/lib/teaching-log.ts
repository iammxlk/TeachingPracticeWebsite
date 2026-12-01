import { PORTFOLIO_DATA } from '@/data/portfolio';
import {
  type DrivePhotoFile,
  type SemesterKey,
  type TeachingLogEntry,
  type WeeklyFolderGroup,
  parseDriveFilesHtml,
  parseDriveFoldersHtml,
  parseTeachingLogCsv,
} from '@/lib/teaching-log-parser';

export interface TeachingLogPayload {
  source: 'apps-script' | 'google-public';
  updatedAt: string;
  entries: TeachingLogEntry[];
  weeklyFolders: WeeklyFolderGroup[];
  error?: string;
}

const FETCH_TIMEOUT_MS = 12_000;
const REVALIDATE_SECONDS = 300;

async function fetchTextWithTimeout(url: string): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      next: { revalidate: REVALIDATE_SECONDS },
      headers: {
        'User-Agent': 'TeachingPracticeWebsite/1.0',
      },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} fetching ${url}`);
    }
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchFromAppsScript(
  appsScriptUrl: string,
): Promise<TeachingLogPayload> {
  const separator = appsScriptUrl.includes('?') ? '&' : '?';
  const url = `${appsScriptUrl}${separator}action=overview`;
  const raw = await fetchTextWithTimeout(url);
  const data = JSON.parse(raw) as {
    updatedAt?: string;
    entries?: TeachingLogEntry[];
    weeklyFolders?: WeeklyFolderGroup[];
  };

  if (!Array.isArray(data.entries) || !Array.isArray(data.weeklyFolders)) {
    throw new Error('Invalid Apps Script overview payload');
  }

  return {
    source: 'apps-script',
    updatedAt: data.updatedAt ?? new Date().toISOString(),
    entries: data.entries,
    weeklyFolders: data.weeklyFolders,
  };
}

async function fetchSheetTab(
  gid: string,
  semester: SemesterKey,
): Promise<TeachingLogEntry[]> {
  const { sheetId } = PORTFOLIO_DATA.googleSources;
  const csvUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv&gid=${gid}`;
  const csv = await fetchTextWithTimeout(csvUrl);
  return parseTeachingLogCsv(csv, semester);
}

export async function fetchWeeklyFoldersIndex(): Promise<WeeklyFolderGroup[]> {
  const { weeklyRootFolderId } = PORTFOLIO_DATA.googleSources;
  const folderViewUrl = `https://drive.google.com/embeddedfolderview?id=${weeklyRootFolderId}#list`;
  const html = await fetchTextWithTimeout(folderViewUrl);
  return parseDriveFoldersHtml(html);
}

export async function fetchPhotosForFolderIds(
  folderIds: string[],
): Promise<DrivePhotoFile[]> {
  const appsScriptUrl = process.env.APPS_SCRIPT_URL?.trim();

  if (appsScriptUrl) {
    try {
      const separator = appsScriptUrl.includes('?') ? '&' : '?';
      const url = `${appsScriptUrl}${separator}action=folder-photos&ids=${encodeURIComponent(folderIds.join(','))}`;
      const raw = await fetchTextWithTimeout(url);
      const parsed = JSON.parse(raw) as { photos?: DrivePhotoFile[] };
      if (Array.isArray(parsed.photos)) {
        return parsed.photos;
      }
    } catch {
      // Fall through cleanly to public Drive folder view
    }
  }

  const htmlLists = await Promise.all(
    folderIds.map((id) =>
      fetchTextWithTimeout(
        `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(id)}#list`,
      ).catch(() => ''),
    ),
  );

  const seen = new Set<string>();
  const merged: DrivePhotoFile[] = [];

  for (const html of htmlLists) {
    if (!html) continue;
    for (const file of parseDriveFilesHtml(html)) {
      if (!seen.has(file.id)) {
        seen.add(file.id);
        merged.push(file);
      }
    }
  }

  return merged;
}

export async function getTeachingLogData(): Promise<TeachingLogPayload> {
  const appsScriptUrl = process.env.APPS_SCRIPT_URL?.trim();

  if (appsScriptUrl) {
    try {
      return await fetchFromAppsScript(appsScriptUrl);
    } catch {
      // Seamlessly fall back to verified public Google Sheet & Drive endpoints
    }
  }

  try {
    const { semester1Gid, semester2Gid } = PORTFOLIO_DATA.googleSources;

    const [s1Entries, s2Entries, weeklyFolders] = await Promise.all([
      fetchSheetTab(semester1Gid, '1/2569'),
      fetchSheetTab(semester2Gid, '2/2569'),
      fetchWeeklyFoldersIndex(),
    ]);

    const entries = [...s1Entries, ...s2Entries].sort((a, b) =>
      a.dateIso.localeCompare(b.dateIso),
    );

    return {
      source: 'google-public',
      updatedAt: new Date().toISOString(),
      entries,
      weeklyFolders,
    };
  } catch (err) {
    return {
      source: 'google-public',
      updatedAt: new Date().toISOString(),
      entries: [],
      weeklyFolders: [],
      error:
        err instanceof Error
          ? err.message
          : 'ไม่สามารถเชื่อมต่อข้อมูลจาก Google Sheet และ Google Drive ได้ชั่วคราว',
    };
  }
}
