import { NextResponse } from 'next/server';
import {
  fetchPhotosForFolderIds,
  fetchWeeklyFoldersIndex,
} from '@/lib/teaching-log';

export const revalidate = 300;

export async function GET(
  _request: Request,
  context: { params: Promise<{ week: string }> },
) {
  const { week: weekParam } = await context.params;
  const weekNum = Number(weekParam);

  if (!Number.isInteger(weekNum) || weekNum < 1 || weekNum > 100) {
    return NextResponse.json(
      { error: 'หมายเลขสัปดาห์ไม่ถูกต้อง' },
      { status: 400 },
    );
  }

  try {
    const folders = await fetchWeeklyFoldersIndex();
    const target = folders.find((item) => item.week === weekNum);

    if (!target) {
      return NextResponse.json(
        { week: weekNum, photos: [], folderUrls: [] },
        {
          status: 200,
          headers: {
            'Cache-Control':
              'public, s-maxage=300, stale-while-revalidate=600',
          },
        },
      );
    }

    const photos = await fetchPhotosForFolderIds(target.folderIds);

    return NextResponse.json(
      {
        week: target.week,
        label: target.label,
        dateRangeLabel: target.dateRangeLabel,
        folderUrls: target.folderUrls,
        photos,
      },
      {
        status: 200,
        headers: {
          'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
        },
      },
    );
  } catch {
    return NextResponse.json(
      {
        week: weekNum,
        photos: [],
        folderUrls: [],
        error: 'ไม่สามารถโหลดรูปภาพจาก Google Drive ได้ในขณะนี้ กรุณาลองใหม่อีกครั้ง',
      },
      { status: 502 },
    );
  }
}
