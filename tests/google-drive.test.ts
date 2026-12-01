import { describe, expect, it } from 'vitest';
import {
  calculateThaiAge,
  getDrivePdfPreviewUrl,
  getDriveThumbnailUrl,
  getDriveViewUrl,
} from '@/lib/google-drive';
import { PORTFOLIO_DATA } from '@/data/portfolio';

describe('Google Drive helpers', () => {
  it('formats thumbnail URL with default and custom widths', () => {
    expect(getDriveThumbnailUrl('abc123')).toBe(
      'https://drive.google.com/thumbnail?id=abc123&sz=w1000',
    );
    expect(getDriveThumbnailUrl('abc123', 1600)).toBe(
      'https://drive.google.com/thumbnail?id=abc123&sz=w1600',
    );
  });

  it('formats PDF preview and view URLs', () => {
    expect(getDrivePdfPreviewUrl('pdf999')).toBe(
      'https://drive.google.com/file/d/pdf999/preview',
    );
    expect(getDriveViewUrl('pdf999')).toBe(
      'https://drive.google.com/file/d/pdf999/view',
    );
  });

  it('calculates age accurately before and after birthday', () => {
    expect(calculateThaiAge('2004-09-12', new Date('2026-09-11T12:00:00Z'))).toBe(21);
    expect(calculateThaiAge('2004-09-12', new Date('2026-09-12T12:00:00Z'))).toBe(22);
    expect(calculateThaiAge('2004-09-12', new Date('2026-12-01T12:00:00Z'))).toBe(22);
  });
});

describe('Legacy portfolio asset manifest preservation', () => {
  it('preserves all Semester 1/2569 images, lesson plans, and evaluations verbatim', () => {
    expect(PORTFOLIO_DATA.student.portraitId).toBe('1hsfGrH5bwU2EK3KwKPWcr6MXV1XyISz2');
    expect(PORTFOLIO_DATA.mentor.portraitId).toBe('1tndWW_7CmYWKj61C9vyTrU99qdRNaL8n');
    expect(PORTFOLIO_DATA.school.logoId).toBe('1qh1a7VN2rJysJQYzxdS5wpEsb-myED46');
    expect(PORTFOLIO_DATA.school.buildingId).toBe('1k310Mcjkop9wLmrCZG0SNBhRHl7glQkk');
    expect(PORTFOLIO_DATA.schedule.semester1.imageId).toBe(
      '15qyyuz5kJpOrhHp5bKZS60YIPNyVJI83',
    );
    expect(PORTFOLIO_DATA.homeGalleries.semester1.teaching).toHaveLength(4);
    expect(PORTFOLIO_DATA.homeGalleries.semester1.activities).toHaveLength(6);
    expect(PORTFOLIO_DATA.lessonPlans.semester1.fullBundle.fileId).toBe(
      '1MJr631Di8-AdAXyMQccDSqEXoDfMYSf6',
    );
    expect(PORTFOLIO_DATA.lessonPlans.semester1.units).toHaveLength(8);
    expect(PORTFOLIO_DATA.evaluations.semester1).toHaveLength(2);
    expect(PORTFOLIO_DATA.navigation).toHaveLength(8);
  });
});
