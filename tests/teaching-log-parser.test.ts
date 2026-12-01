import { describe, expect, it } from 'vitest';
import {
  classifyActivity,
  normalizeThaiDate,
  parseCsv,
  parseDriveFilesHtml,
  parseDriveFoldersHtml,
  parsePhotoFilenames,
  parseTeachingLogCsv,
} from '@/lib/teaching-log-parser';

describe('parseCsv (RFC 4180 multiline quoted cells)', () => {
  it('handles embedded newlines, commas, and doubled quotes inside cells', () => {
    const csv = [
      'วันที่,กิจกรรม,รายละเอียดกิจกรรม,รูปภาพ,หมายเหตุ',
      '6/5/2569,กิจกรรมปฐมนิเทศระดับชั้น ปวช.1 (วันที่ 1),"เจอกับนักเรียน ปวช.1 ครั้งเเรก มีการทำกิจกรรมนันทนาการสี เเละได้เป็นพี่เลี้ยงดูเเลน้องๆประจำ',
      'สีนํ้าเงิน",IMG_7953.HEIC,-',
      '19/10/2026,"เปิดภาคเรียนที่ 2/69 ,จำหน่ายหนังสือเรียน","เตรียมการสอน ""สอนเเทน""",-,-',
    ].join('\n');

    const rows = parseCsv(csv);
    expect(rows).toHaveLength(3);
    expect(rows[1][0]).toBe('6/5/2569');
    expect(rows[1][2]).toContain('สีนํ้าเงิน');
    expect(rows[2][1]).toBe('เปิดภาคเรียนที่ 2/69 ,จำหน่ายหนังสือเรียน');
    expect(rows[2][2]).toBe('เตรียมการสอน "สอนเเทน"');
  });
});

describe('normalizeThaiDate (mixed BE and CE dates)', () => {
  it('converts Buddhist Era 2569 and Gregorian 2026 to identical ISO dates', () => {
    const be = normalizeThaiDate('5/5/2569');
    const ce = normalizeThaiDate('11/5/2026');
    expect(be).toMatchObject({ iso: '2026-05-05', yearCe: 2026, month: 5, day: 5 });
    expect(ce).toMatchObject({ iso: '2026-05-11', yearCe: 2026, month: 5, day: 11 });
    expect(be?.displayThai).toBe('5 พ.ค. 2569');
  });

  it('returns null for banners, headers, and blank values', () => {
    expect(normalizeThaiDate('วันที่')).toBeNull();
    expect(normalizeThaiDate('📅 เดือนพฤษภาคม 2569')).toBeNull();
    expect(normalizeThaiDate('')).toBeNull();
  });
});

describe('classifyActivity', () => {
  it('classifies real Thai log rows into consistent categories', () => {
    expect(classifyActivity('สอนวิชาการสร้างเว็บไซต์ ครั้งที่ 1', '', '-')).toBe('teaching');
    expect(classifyActivity('เปิ็นผู้ช่วยสอน TA วิชาการใช้เทคโนโลยี', '', '-')).toBe('teaching');
    expect(classifyActivity('สอบปลายภาคเรียนที่ 1', 'คุมสอบปลายภาคเรียนที่ 1', '-')).toBe('teaching');
    expect(classifyActivity('เตรียมการสอน', 'เตรียมเเผนการสอนครั้งที่ 2', '-')).toBe('prep');
    expect(classifyActivity('กิจกรรมปฐมนิเทศระดับชั้น ปวช.1', '', '-')).toBe('activity');
    expect(classifyActivity('ประชุมวิชาการ เเละเข้าพบท่านอธิการบดี', '', '-')).toBe('meeting');
    expect(classifyActivity('-', '-', 'วันหยุดพืชมงคล')).toBe('holiday');
    expect(classifyActivity('-', '-', 'ลากิจ เนื่องจากไปนำเสนอผลงาน')).toBe('holiday');
  });
});

describe('parsePhotoFilenames', () => {
  it('splits multiple filenames and ignores dash placeholders', () => {
    expect(parsePhotoFilenames('-')).toEqual([]);
    expect(parsePhotoFilenames('')).toEqual([]);
    expect(parsePhotoFilenames('IMG_7953.HEIC')).toEqual(['IMG_7953.HEIC']);
    expect(parsePhotoFilenames('IMG_8801.JPG IMG_8918.JPG')).toEqual([
      'IMG_8801.JPG',
      'IMG_8918.JPG',
    ]);
    expect(parsePhotoFilenames('IMG_8893.HEIC, LINE_ALBUM_2852026_260528_1.jpg')).toEqual([
      'IMG_8893.HEIC',
      'LINE_ALBUM_2852026_260528_1.jpg',
    ]);
  });
});

describe('parseTeachingLogCsv', () => {
  it('extracts month sections, skips banners/headers, and parses rows', () => {
    const sampleCsv = [
      'บันทึกการปฏิบัติงานฝึกประสบการณ์วิชาชีพครู (ภาคเรียนที่ 1/2569),,,,',
      '📅 เดือนพฤษภาคม 2569 (ปฐมนิเทศ & เปิดภาคเรียน),,,,',
      'วันที่,กิจกรรม,รายละเอียดกิจกรรม,รูปภาพ,หมายเหตุ',
      '5/5/2569,อบรม AI,ฟังการบรรยาย Cybersecurity,IMG_7943.JPG,-',
      '13/5/2026,-,-,-,วันหยุดพืชมงคล',
      ',,,,',
    ].join('\n');

    const entries = parseTeachingLogCsv(sampleCsv, '1/2569');
    expect(entries).toHaveLength(2);
    expect(entries[0]).toMatchObject({
      dateIso: '2026-05-05',
      semester: '1/2569',
      monthSection: 'เดือนพฤษภาคม 2569 (ปฐมนิเทศ & เปิดภาคเรียน)',
      category: 'meeting',
      photoFilenames: ['IMG_7943.JPG'],
    });
    expect(entries[1]).toMatchObject({
      dateIso: '2026-05-13',
      category: 'holiday',
      note: 'วันหยุดพืชมงคล',
    });
  });
});

describe('Drive folder & file HTML parsers', () => {
  it('sorts weekly folders numerically and merges duplicate w21 folders', () => {
    const html = `
      <a href="https://drive.google.com/drive/folders/id10"><div class="flip-entry-title">w10-วันที่ 06/07/69-10/07/69</div></a>
      <a href="https://drive.google.com/drive/folders/id1"><div class="flip-entry-title">w1-วันที่ 5/05/69-8/05/69</div></a>
      <a href="https://drive.google.com/drive/folders/id21a"><div class="flip-entry-title">w21-วันที่ 21/09/69-25/09/69</div></a>
      <a href="https://drive.google.com/drive/folders/id21b"><div class="flip-entry-title">w21-วันที่ 21/09/69-25/09/69</div></a>
      <a href="https://drive.google.com/drive/folders/id2"><div class="flip-entry-title">w2-วันที่ 11/05/69-15/05/69</div></a>
    `;

    const weeks = parseDriveFoldersHtml(html);
    expect(weeks.map((w) => w.week)).toEqual([1, 2, 10, 21]);
    expect(weeks[0]).toMatchObject({
      week: 1,
      startDateIso: '2026-05-05',
      endDateIso: '2026-05-08',
      semester: '1/2569',
    });
    expect(weeks[3].folderIds).toEqual(['id21a', 'id21b']);
  });

  it('extracts image files including HEIC and deduplicates by file ID', () => {
    const html = `
      <a href="https://drive.google.com/file/d/f1/view?usp=drive_web"><div class="flip-entry-title">IMG_7943.JPG</div></a>
      <a href="https://drive.google.com/file/d/f2/view?usp=drive_web"><div class="flip-entry-title">IMG_7953.HEIC</div></a>
      <a href="https://drive.google.com/file/d/f2/view?usp=drive_web"><div class="flip-entry-title">IMG_7953.HEIC</div></a>
      <a href="https://drive.google.com/file/d/f3/view?usp=drive_web"><div class="flip-entry-title">notes.pdf</div></a>
    `;

    const files = parseDriveFilesHtml(html);
    expect(files).toHaveLength(2);
    expect(files[0].id).toBe('f1');
    expect(files[1]).toMatchObject({
      id: 'f2',
      name: 'IMG_7953.HEIC',
      thumbnailUrl: 'https://drive.google.com/thumbnail?id=f2&sz=w1000',
    });
  });
});
