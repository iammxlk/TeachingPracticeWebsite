/**
 * Google Apps Script Web App สำหรับเว็บไซต์พอร์ตโฟลิโอฝึกสอน (นายอนุพงศ์ พลายรักษา)
 * ผูกกับ Google Sheet: 1lxNSxkAzEsFTUDt61fO7swBlIMyYe78Vrc8ltEIpap0
 * และโฟลเดอร์ Google Drive รายสัปดาห์: 1Mc7DgoGcVnYV7ab2NSvhY_xBNy7nNdt_
 *
 * วิธีติดตั้ง:
 * 1. เปิด Google Sheet บันทึกผลการสอน -> ส่วนขยาย (Extensions) -> Apps Script
 * 2. วางโค้ดนี้แทนที่ทั้งหมด แล้วกดบันทึก
 * 3. กด "ทำให้ใช้งานได้" (Deploy) -> "การทำให้ใช้งานได้รายการใหม่" (New deployment)
 *    - ประเภท: เว็บแอป (Web app)
 *    - ดำเนินการในชื่อ: ฉัน (Me)
 *    - ผู้ที่มีสิทธิ์เข้าถึง: ทุกคน (Anyone)
 * 4. คัดลอก URL ที่ได้ไปใส่ใน Environment Variable ชื่อ APPS_SCRIPT_URL บน Vercel
 */

var CONFIG = {
  SHEET_ID: '1lxNSxkAzEsFTUDt61fO7swBlIMyYe78Vrc8ltEIpap0',
  ROOT_FOLDER_ID: '1Mc7DgoGcVnYV7ab2NSvhY_xBNy7nNdt_',
  TABS: [
    { name: 'ภาคเรียนที่ 1/69', semester: '1/2569' },
    { name: 'ภาคเรียนที่ 2/69', semester: '2/2569' }
  ],
  CACHE_SECONDS: 300
};

var THAI_MONTHS_SHORT = [
  'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.',
  'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'
];

function doGet(e) {
  var params = (e && e.parameter) || {};
  var action = params.action || 'overview';
  var cache = CacheService.getScriptCache();

  try {
    if (action === 'folder-photos') {
      var idsParam = params.ids || '';
      var ids = idsParam.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
      var cacheKey = 'photos_' + ids.join('_').slice(0, 180);
      var cachedPhotos = cache.get(cacheKey);
      if (cachedPhotos) {
        return jsonResponse_(cachedPhotos, true);
      }
      var payload = JSON.stringify({ photos: listPhotosFromFolders_(ids) });
      try { cache.put(cacheKey, payload, CONFIG.CACHE_SECONDS); } catch (err) {}
      return jsonResponse_(payload, true);
    }

    var overviewCached = cache.get('overview_v1');
    if (overviewCached) {
      return jsonResponse_(overviewCached, true);
    }

    var overview = {
      updatedAt: new Date().toISOString(),
      entries: readAllSheetEntries_(),
      weeklyFolders: listWeeklyFolders_()
    };

    var json = JSON.stringify(overview);
    try { cache.put('overview_v1', json, CONFIG.CACHE_SECONDS); } catch (err) {}
    return jsonResponse_(json, true);
  } catch (error) {
    return jsonResponse_(JSON.stringify({ error: String(error) }), true);
  }
}

function jsonResponse_(body, isRawString) {
  return ContentService
    .createTextOutput(isRawString ? body : JSON.stringify(body))
    .setMimeType(ContentService.MimeType.JSON);
}

function readAllSheetEntries_() {
  var ss = SpreadsheetApp.openById(CONFIG.SHEET_ID);
  var all = [];

  CONFIG.TABS.forEach(function (tabCfg) {
    var sheet = ss.getSheetByName(tabCfg.name);
    if (!sheet) return;

    var values = sheet.getDataRange().getDisplayValues();
    var currentMonth = '';

    for (var i = 0; i < values.length; i++) {
      var row = values[i];
      var c0 = (row[0] || '').trim();
      var c1 = (row[1] || '').trim();
      var c2 = (row[2] || '').trim();
      var c3 = (row[3] || '').trim();
      var c4 = (row[4] || '').trim();

      if (c0.indexOf('เดือน') !== -1) {
        currentMonth = c0.replace(/^[^\u0E00-\u0E7FA-Za-z0-9]+/, '').trim();
        continue;
      }

      var dt = normalizeDate_(c0);
      if (!dt) continue;

      if ([c1, c2, c3, c4].every(function (v) { return !v || v === '-'; })) {
        continue;
      }

      var act = c1 === '-' ? '' : c1;
      var det = c2 === '-' ? '' : c2;
      var nt = c4 === '-' ? '' : c4;

      all.push({
        id: tabCfg.semester + '-' + dt.iso + '-' + i,
        dateIso: dt.iso,
        displayThai: dt.displayThai,
        yearCe: dt.yearCe,
        month: dt.month,
        day: dt.day,
        semester: tabCfg.semester,
        monthSection: currentMonth,
        activity: act || nt || 'บันทึกปฏิบัติงาน',
        details: det,
        note: nt,
        category: classifyActivity_(c1, c2, c4),
        photoFilenames: parseFilenames_(c3)
      });
    }
  });

  all.sort(function (a, b) {
    return a.dateIso < b.dateIso ? -1 : a.dateIso > b.dateIso ? 1 : 0;
  });

  return all;
}

function listWeeklyFolders_() {
  var root = DriveApp.getFolderById(CONFIG.ROOT_FOLDER_ID);
  var iter = root.getFolders();
  var byWeek = {};

  var rangeRe = /w(\d+)\s*[-–]\s*วันที่\s*(\d{1,2}\/\d{1,2}\/\d{2,4})\s*[-–]\s*(\d{1,2}\/\d{1,2}\/\d{2,4})/i;
  var numRe = /^w(\d+)/i;

  while (iter.hasNext()) {
    var folder = iter.next();
    var name = folder.getName().trim();
    var id = folder.getId();
    var m = rangeRe.exec(name);
    var fm = !m ? numRe.exec(name) : null;
    if (!m && !fm) continue;

    var week = Number(m ? m[1] : fm[1]);
    var start = m ? normalizeDate_(m[2]) : null;
    var end = m ? normalizeDate_(m[3]) : null;
    var semester = (start && start.iso >= '2026-09-28') || week >= 22 ? '2/2569' : '1/2569';
    var url = 'https://drive.google.com/drive/folders/' + id;

    if (byWeek[week]) {
      byWeek[week].folderIds.push(id);
      byWeek[week].folderUrls.push(url);
    } else {
      byWeek[week] = {
        week: week,
        label: 'สัปดาห์ที่ ' + week,
        dateRangeLabel: m ? m[2] + ' – ' + m[3] : name,
        startDateIso: start ? start.iso : null,
        endDateIso: end ? end.iso : null,
        semester: semester,
        folderIds: [id],
        folderUrls: [url]
      };
    }
  }

  return Object.keys(byWeek)
    .map(function (k) { return byWeek[k]; })
    .sort(function (a, b) { return a.week - b.week; });
}

function listPhotosFromFolders_(folderIds) {
  var imgRe = /\.(jpe?g|png|webp|gif|heic|heif|bmp)$/i;
  var seen = {};
  var photos = [];

  folderIds.forEach(function (fid) {
    try {
      var folder = DriveApp.getFolderById(fid);
      var files = folder.getFiles();
      while (files.hasNext()) {
        var f = files.next();
        var id = f.getId();
        var name = f.getName();
        if (seen[id] || !imgRe.test(name)) continue;
        seen[id] = true;
        photos.push({
          id: id,
          name: name,
          thumbnailUrl: 'https://drive.google.com/thumbnail?id=' + id + '&sz=w1000',
          fullUrl: 'https://drive.google.com/thumbnail?id=' + id + '&sz=w1600',
          viewUrl: 'https://drive.google.com/file/d/' + id + '/view'
        });
      }
    } catch (err) {}
  });

  photos.sort(function (a, b) {
    return a.name.localeCompare(b.name);
  });

  return photos;
}

function normalizeDate_(raw) {
  var m = /^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/.exec((raw || '').trim());
  if (!m) return null;
  var d = Number(m[1]);
  var mo = Number(m[2]);
  var y = Number(m[3]);
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;

  var yearCe = y < 100 ? (2500 + y - 543) : (y > 2400 ? y - 543 : y);
  var pad = function (n) { return n < 10 ? '0' + n : String(n); };

  return {
    iso: yearCe + '-' + pad(mo) + '-' + pad(d),
    displayThai: d + ' ' + THAI_MONTHS_SHORT[mo - 1] + ' ' + (yearCe + 543),
    yearCe: yearCe,
    month: mo,
    day: d
  };
}

function parseFilenames_(raw) {
  var s = (raw || '').trim();
  if (!s || s === '-') return [];
  var imgRe = /\.(jpe?g|png|webp|gif|heic|heif|bmp)$/i;
  return s.split(/[\s,;\n]+/).filter(function (p) { return imgRe.test(p); });
}

function classifyActivity_(act, det, nt) {
  var a = (act || '').trim();
  var combined = (a + ' ' + (det || '')).toLowerCase();
  var noteLower = (nt || '').toLowerCase();
  var isDash = !a || a === '-';

  if (isDash && (noteLower.indexOf('หยุด') !== -1 || noteLower.indexOf('ลา') !== -1)) {
    return 'holiday';
  }
  if (/\bta\b/i.test(combined) || combined.indexOf('เข้าสอน') !== -1 || combined.indexOf('สอนวิชา') !== -1 || combined.indexOf('สอนเเทน') !== -1 || combined.indexOf('สอนแทน') !== -1 || combined.indexOf('คุมสอบ') !== -1 || combined.indexOf('สอบปลายภาค') !== -1 || combined.indexOf('สอบกลางภาค') !== -1) {
    return 'teaching';
  }
  if (combined.indexOf('เตรียมการสอน') !== -1 || combined.indexOf('เตรียมสอน') !== -1 || combined.indexOf('เตรียมแผน') !== -1 || combined.indexOf('เตรียมเเผน') !== -1 || combined.indexOf('สื่อการสอน') !== -1) {
    return 'prep';
  }
  if (combined.indexOf('ปฐมนิเทศ') !== -1 || combined.indexOf('กิจกรรม') !== -1 || combined.indexOf('ชมรม') !== -1 || combined.indexOf('ยืนเวร') !== -1 || combined.indexOf('หนังสือ') !== -1 || combined.indexOf('เปิดเทอม') !== -1 || combined.indexOf('เปิดภาคเรียน') !== -1) {
    return 'activity';
  }
  if (combined.indexOf('อบรม') !== -1 || combined.indexOf('ประชุม') !== -1 || (combined.indexOf('นิเทศ') !== -1 && combined.indexOf('ปฐมนิเทศ') === -1) || combined.indexOf('อธิการบดี') !== -1) {
    return 'meeting';
  }
  if (isDash && nt && nt !== '-') return 'holiday';
  if (combined.indexOf('สอน') !== -1) return 'teaching';
  return 'other';
}
