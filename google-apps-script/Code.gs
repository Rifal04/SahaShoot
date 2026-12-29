/**
 * ============================================================================
 * SAHA SHOOT — GOOGLE SHEETS DATABASE API (v2: Kop Surat & Formatting Rapi)
 * ============================================================================
 * Cara UPDATE di Apps Script yang sudah ada (TANPA ganti link /exec!):
 * 1. Buka Apps Script Spreadsheet kamu
 * 2. Ganti seluruh isi Code.gs dengan kode ini -> Save (Ctrl+S)
 * 3. (Opsional) Pilih fungsi "setupDatabase" -> klik Run untuk langsung
 *    merapikan tampilan semua sheet lengkap dengan Kop Surat!
 * 4. Klik "Deploy" -> "Manage deployments" -> klik ikon pensil (Edit)
 *    -> Version: pilih "New version" -> klik "Deploy"
 *    (Link /exec kamu tetap sama!)
 * ============================================================================
 */

var SHEET_CONTENT = 'CMS_Content';
var SHEET_INQUIRIES = 'Inquiries';
var SHEET_AUTH = 'Admin_Auth';
var CHUNK_SIZE = 40000;

var DEFAULT_ADMIN_USER = 'admin';
var DEFAULT_ADMIN_PASS = 'sahashoot2026';

// Baris header tabel data pada tab Inquiries (baris 1-6 digunakan untuk Kop Surat)
var INQUIRY_HEADER_ROW = 7;
var INQUIRY_DATA_START_ROW = 8;

var INQUIRY_HEADERS = [
  'id',
  'refId',
  'createdAt',
  'name',
  'email',
  'phone',
  'date',
  'location',
  'packageId',
  'packageName',
  'addons',
  'currency',
  'totalAmount',
  'totalFormatted',
  'notes',
  'status',
  'adminNote',
];

var INQUIRY_DISPLAY_HEADERS = [
  'ID Sistem',
  'Ref ID',
  'Tgl Masuk',
  'Nama Klien',
  'Email',
  'WhatsApp / Telp',
  'Tgl Sesi',
  'Lokasi',
  'ID Paket',
  'Paket',
  'Add-Ons',
  'Mata Uang',
  'Total Angka',
  'Total Estimasi',
  'Brief / Catatan Klien',
  'Status',
  'Catatan Admin',
];

/**
 * Jalankan manual sekali di Apps Script untuk merapikan & membuat Kop Surat.
 */
function setupDatabase() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ensureContentSheet(ss);
  ensureInquiriesSheet(ss);
  ensureAuthSheet(ss);
  formatAllSheets(ss);
  Logger.log('Database SahaShoot v2 + Kop Surat berhasil disiapkan di: ' + ss.getName());
}

function getSpreadsheet() {
  return SpreadsheetApp.getActiveSpreadsheet();
}

function ensureContentSheet(ss) {
  var sheet = ss.getSheetByName(SHEET_CONTENT);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_CONTENT);
    sheet.getRange(1, 1, 1, 3).setValues([['part_key', 'payload_chunk', 'updated_at']]);
  }
  return sheet;
}

function ensureAuthSheet(ss) {
  var sheet = ss.getSheetByName(SHEET_AUTH);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_AUTH);
    sheet.getRange(1, 1, 2, 2).setValues([
      ['username', 'password'],
      [DEFAULT_ADMIN_USER, DEFAULT_ADMIN_PASS],
    ]);
  }
  return sheet;
}

/**
 * Mendeteksi posisi baris header tab Inquiries secara otomatis
 * (mendukung format lama baris 1 maupun format Kop Surat baris 7).
 */
function detectInquiryHeaderRow(sheet) {
  var val1 = String(sheet.getRange(1, 1).getValue() || '').trim();
  if (val1 === 'id' || val1 === 'ID Sistem') return 1;
  return INQUIRY_HEADER_ROW;
}

function ensureInquiriesSheet(ss) {
  var sheet = ss.getSheetByName(SHEET_INQUIRIES);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_INQUIRIES);
    applyInquiriesLetterhead(sheet, ss);
    return sheet;
  }
  return sheet;
}

/**
 * Memigrasikan data lama dari baris 1 (jika ada) ke bawah Kop Surat tanpa kehilangan data,
 * lalu menerapkan formatting profesional.
 */
function migrateAndFormatInquiries(sheet, ss) {
  var existingData = [];
  var headerRow = detectInquiryHeaderRow(sheet);
  var lastRow = sheet.getLastRow();

  if (headerRow === 1 && lastRow >= 2) {
    existingData = sheet.getRange(2, 1, lastRow - 1, INQUIRY_HEADERS.length).getValues();
    sheet.clear();
  }

  applyInquiriesLetterhead(sheet, ss);

  if (existingData.length > 0) {
    sheet
      .getRange(INQUIRY_DATA_START_ROW, 1, existingData.length, INQUIRY_HEADERS.length)
      .setValues(existingData);
  }
  styleInquiryDataRows(sheet);
}

function readBrandMetaFromContent(ss) {
  var fallback = {
    brandName: 'SAHASHOOT',
    eyebrow: 'Rumah Fotografi & Videografi Editorial · Bandung — Jakarta',
    addressLine:
      'Bandung: Jl. Braga No. 88, Sumur Bandung  |  Jakarta: Kemang Raya No. 42, Jakarta Selatan',
    email: 'hello@sahashoot.studio',
    phone: '+62 812 2048 9104',
  };
  var data = readContentObject(ss);
  if (!data || !data.content || !data.content.settings) return fallback;
  var s = data.content.settings;
  var branches = Array.isArray(s.branches)
    ? s.branches
        .map(function (b) {
          return (b.city || '') + ': ' + (b.address || '');
        })
        .join('  |  ')
    : fallback.addressLine;
  return {
    brandName: String(s.brandName || 'SAHASHOOT').toUpperCase(),
    eyebrow: (s.heroEyebrow && (s.heroEyebrow.id || s.heroEyebrow.en)) || fallback.eyebrow,
    addressLine: branches || fallback.addressLine,
    email: s.email || fallback.email,
    phone: s.phone || fallback.phone,
  };
}

function applyInquiriesLetterhead(sheet, ss) {
  var totalCols = INQUIRY_HEADERS.length;
  var meta = readBrandMetaFromContent(ss);

  // Hapus merge lama di area Kop Surat (baris 1-6)
  var kopRange = sheet.getRange(1, 1, 6, totalCols);
  kopRange.breakApart();
  kopRange.clear();

  // Baris 1: Nama Brand Utama (Obsidian + Warm Gold)
  sheet.getRange(1, 1, 1, totalCols).merge();
  sheet
    .getRange(1, 1)
    .setValue(meta.brandName + ' STUDIO.')
    .setBackground('#121216')
    .setFontColor('#F5F3EE')
    .setFontFamily('Georgia')
    .setFontSize(20)
    .setFontWeight('bold')
    .setHorizontalAlignment('left')
    .setVerticalAlignment('middle');
  sheet.setRowHeight(1, 46);

  // Baris 2: Tagline Studio
  sheet.getRange(2, 1, 1, totalCols).merge();
  sheet
    .getRange(2, 1)
    .setValue(meta.eyebrow)
    .setBackground('#1B1917')
    .setFontColor('#D4A373')
    .setFontFamily('Arial')
    .setFontSize(10)
    .setFontStyle('italic')
    .setHorizontalAlignment('left')
    .setVerticalAlignment('middle')
    .setBorder(null, null, true, null, null, null, '#B4804A', SpreadsheetApp.BorderStyle.SOLID_THICK);
  sheet.setRowHeight(2, 24);

  // Baris 3: Alamat & Kontak Resmi
  sheet.getRange(3, 1, 1, totalCols).merge();
  sheet
    .getRange(3, 1)
    .setValue(
      meta.addressLine + '   ·   Email: ' + meta.email + '   ·   WA: ' + meta.phone,
    )
    .setBackground('#F5EFE6')
    .setFontColor('#3E3A34')
    .setFontSize(9)
    .setHorizontalAlignment('left')
    .setVerticalAlignment('middle')
    .setBorder(null, null, true, null, null, null, '#B4804A', SpreadsheetApp.BorderStyle.SOLID_MEDIUM);
  sheet.setRowHeight(3, 24);

  // Baris 4: Spasi tipis
  sheet.setRowHeight(4, 10);

  // Baris 5: Judul Laporan + KPI Otomatis (Rumus Excel/Sheets)
  sheet.getRange(5, 1, 1, 8).merge();
  sheet
    .getRange(5, 1)
    .setValue('LAPORAN DATA PEMESANAN & INQUIRY KLIEN')
    .setFontSize(12)
    .setFontWeight('bold')
    .setFontColor('#171614')
    .setVerticalAlignment('middle');

  sheet.getRange(5, 9, 1, 3).merge();
  sheet
    .getRange(5, 9)
    .setFormula('="Total Pesanan: " & COUNTA(B8:B1000)')
    .setBackground('#FAF7F2')
    .setFontColor('#171614')
    .setFontSize(9)
    .setFontWeight('bold')
    .setHorizontalAlignment('center')
    .setVerticalAlignment('middle')
    .setBorder(true, true, true, true, null, null, '#D8D0C4', SpreadsheetApp.BorderStyle.SOLID);

  sheet.getRange(5, 12, 1, 3).merge();
  sheet
    .getRange(5, 12)
    .setFormula('="Terkonfirmasi: " & COUNTIF(P8:P1000,"confirmed")')
    .setBackground('#DCFCE7')
    .setFontColor('#166534')
    .setFontSize(9)
    .setFontWeight('bold')
    .setHorizontalAlignment('center')
    .setVerticalAlignment('middle')
    .setBorder(true, true, true, true, null, null, '#BBF7D0', SpreadsheetApp.BorderStyle.SOLID);

  sheet.getRange(5, 15, 1, 3).merge();
  sheet
    .getRange(5, 15)
    .setFormula('="Total IDR Aktif: Rp " & TEXT(SUMIFS(M8:M1000,L8:L1000,"IDR",P8:P1000,"<>cancelled"),"#,##0")')
    .setBackground('#F3E9DC')
    .setFontColor('#925E2C')
    .setFontSize(9)
    .setFontWeight('bold')
    .setHorizontalAlignment('center')
    .setVerticalAlignment('middle')
    .setBorder(true, true, true, true, null, null, '#D4A373', SpreadsheetApp.BorderStyle.SOLID);
  sheet.setRowHeight(5, 30);

  // Baris 6: Timestamp pembaruan
  sheet.getRange(6, 1, 1, totalCols).merge();
  sheet
    .getRange(6, 1)
    .setValue(
      'Diperbarui otomatis oleh ' +
        meta.brandName +
        ' CMS pada ' +
        Utilities.formatDate(new Date(), 'Asia/Jakarta', 'dd MMM yyyy HH:mm') +
        ' WIB',
    )
    .setFontSize(8.5)
    .setFontStyle('italic')
    .setFontColor('#7D7A74')
    .setVerticalAlignment('middle');
  sheet.setRowHeight(6, 18);

  // Baris 7: Header Tabel
  var hdrRange = sheet.getRange(INQUIRY_HEADER_ROW, 1, 1, totalCols);
  hdrRange
    .setValues([INQUIRY_DISPLAY_HEADERS])
    .setBackground('#1E1D21')
    .setFontColor('#FFFFFF')
    .setFontSize(9.5)
    .setFontWeight('bold')
    .setHorizontalAlignment('center')
    .setVerticalAlignment('middle')
    .setWrap(true)
    .setBorder(true, true, true, true, true, true, '#2C2A30', SpreadsheetApp.BorderStyle.SOLID);
  sheet.setRowHeight(INQUIRY_HEADER_ROW, 34);
  sheet.setFrozenRows(INQUIRY_HEADER_ROW);

  // Sembunyikan kolom teknis agar tampilan cetak / baca lebih bersih (data tetap utuh!)
  sheet.hideColumns(1); // ID Sistem
  sheet.hideColumns(9); // ID Paket
  sheet.hideColumns(13); // Total Angka mentah (dipakai rumus KPI)

  // Lebar kolom rapi
  var widths = [140, 120, 110, 170, 200, 140, 105, 145, 110, 155, 190, 80, 110, 130, 240, 115, 220];
  for (var c = 0; c < widths.length; c++) {
    sheet.setColumnWidth(c + 1, widths[c]);
  }

  // Warna tab hijau-emas
  sheet.setTabColor('#B4804A');

  // Conditional Formatting untuk kolom Status (P = kolom 16)
  var statusRange = sheet.getRange(INQUIRY_DATA_START_ROW, 16, 500, 1);
  var rules = [
    SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo('new')
      .setBackground('#FEF3C7')
      .setFontColor('#92400E')
      .setBold(true)
      .setRanges([statusRange])
      .build(),
    SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo('contacted')
      .setBackground('#E0F2FE')
      .setFontColor('#075985')
      .setBold(true)
      .setRanges([statusRange])
      .build(),
    SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo('confirmed')
      .setBackground('#DCFCE7')
      .setFontColor('#166534')
      .setBold(true)
      .setRanges([statusRange])
      .build(),
    SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo('completed')
      .setBackground('#E5E7EB')
      .setFontColor('#1F2937')
      .setBold(true)
      .setRanges([statusRange])
      .build(),
    SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo('cancelled')
      .setBackground('#FEE2E2')
      .setFontColor('#991B1B')
      .setBold(true)
      .setRanges([statusRange])
      .build(),
  ];
  sheet.setConditionalFormatRules(rules);
}

function styleInquiryDataRows(sheet) {
  var lastRow = sheet.getLastRow();
  if (lastRow < INQUIRY_DATA_START_ROW) return;
  var numRows = lastRow - INQUIRY_DATA_START_ROW + 1;
  var range = sheet.getRange(INQUIRY_DATA_START_ROW, 1, numRows, INQUIRY_HEADERS.length);
  range
    .setFontSize(9.5)
    .setFontColor('#171614')
    .setVerticalAlignment('middle')
    .setWrap(true)
    .setBorder(true, true, true, true, true, true, '#E2DBD0', SpreadsheetApp.BorderStyle.SOLID);

  // Zebra striping lembut
  for (var r = 0; r < numRows; r++) {
    var rowRange = sheet.getRange(INQUIRY_DATA_START_ROW + r, 1, 1, INQUIRY_HEADERS.length);
    rowRange.setBackground(r % 2 === 1 ? '#FAF7F2' : '#FFFFFF');
    sheet.setRowHeight(INQUIRY_DATA_START_ROW + r, 32);
  }
  sheet.getRange(INQUIRY_DATA_START_ROW, 16, numRows, 1).setHorizontalAlignment('center');
  sheet.getRange(INQUIRY_DATA_START_ROW, 14, numRows, 1).setHorizontalAlignment('right').setFontWeight('bold');
  sheet.getRange(INQUIRY_DATA_START_ROW, 13, numRows, 1).setNumberFormat('#,##0');
}

function formatAllSheets(ss) {
  // 1. Rapikan tab Inquiries lengkap dengan Kop Surat
  var inqSheet = ensureInquiriesSheet(ss);
  migrateAndFormatInquiries(inqSheet, ss);

  // 2. Rapikan tab CMS_Content
  var contentSheet = ensureContentSheet(ss);
  contentSheet
    .getRange(1, 1, 1, 3)
    .setBackground('#1E1D21')
    .setFontColor('#FFFFFF')
    .setFontWeight('bold')
    .setHorizontalAlignment('center')
    .setVerticalAlignment('middle');
  contentSheet.setRowHeight(1, 30);
  contentSheet.setFrozenRows(1);
  contentSheet.setColumnWidth(1, 130);
  contentSheet.setColumnWidth(2, 460);
  contentSheet.setColumnWidth(3, 200);
  contentSheet.setTabColor('#374151');

  // 3. Rapikan tab Admin_Auth
  var authSheet = ensureAuthSheet(ss);
  authSheet
    .getRange(1, 1, 1, 2)
    .setBackground('#1E1D21')
    .setFontColor('#FFFFFF')
    .setFontWeight('bold')
    .setHorizontalAlignment('center')
    .setVerticalAlignment('middle');
  authSheet.setRowHeight(1, 28);
  authSheet.getRange(2, 1, 1, 2).setBackground('#FAF7F2').setFontColor('#171614');
  authSheet
    .getRange(1, 1, 2, 2)
    .setBorder(true, true, true, true, true, true, '#D8D0C4', SpreadsheetApp.BorderStyle.SOLID);
  authSheet.setFrozenRows(1);
  authSheet.setColumnWidth(1, 180);
  authSheet.setColumnWidth(2, 200);
  authSheet.setTabColor('#0F766E');
}

function jsonOutput(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

function getAdminCredentials(ss) {
  var sheet = ensureAuthSheet(ss);
  var row = sheet.getRange(2, 1, 1, 2).getValues()[0];
  return {
    username: String(row[0] || DEFAULT_ADMIN_USER).trim(),
    password: String(row[1] || DEFAULT_ADMIN_PASS),
  };
}

function verifyAuth(ss, auth) {
  if (!auth) return false;
  var creds = getAdminCredentials(ss);
  return (
    String(auth.username || '').trim().toLowerCase() === creds.username.toLowerCase() &&
    String(auth.password || '') === creds.password
  );
}

function readContentObject(ss) {
  var sheet = ensureContentSheet(ss);
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return null;
  var rows = sheet.getRange(2, 1, lastRow - 1, 3).getValues();
  rows.sort(function (a, b) {
    return String(a[0]).localeCompare(String(b[0]));
  });
  var joined = '';
  var updatedAt = '';
  for (var i = 0; i < rows.length; i++) {
    joined += String(rows[i][1] || '');
    if (rows[i][2]) updatedAt = String(rows[i][2]);
  }
  if (!joined) return null;
  try {
    return { content: JSON.parse(joined), updatedAt: updatedAt };
  } catch (err) {
    return null;
  }
}

function writeContentObject(ss, contentObj) {
  var sheet = ensureContentSheet(ss);
  var jsonStr = JSON.stringify(contentObj);
  var now = new Date().toISOString();

  var lastRow = sheet.getLastRow();
  if (lastRow >= 2) {
    sheet.getRange(2, 1, lastRow - 1, 3).clearContent();
  }

  var rows = [];
  var part = 0;
  for (var offset = 0; offset < jsonStr.length; offset += CHUNK_SIZE) {
    var chunk = jsonStr.slice(offset, offset + CHUNK_SIZE);
    var key = 'part_' + ('000' + part).slice(-3);
    rows.push([key, chunk, now]);
    part++;
  }

  if (rows.length > 0) {
    sheet.getRange(2, 1, rows.length, 3).setValues(rows);
  }
  return now;
}

function readInquiries(ss) {
  var sheet = ensureInquiriesSheet(ss);
  var headerRow = detectInquiryHeaderRow(sheet);
  var startRow = headerRow + 1;
  var lastRow = sheet.getLastRow();
  if (lastRow < startRow) return [];
  var values = sheet.getRange(startRow, 1, lastRow - startRow + 1, INQUIRY_HEADERS.length).getValues();
  var list = [];
  for (var i = values.length - 1; i >= 0; i--) {
    var r = values[i];
    if (!r[0]) continue;
    var addonsArr = [];
    try {
      addonsArr = r[10] ? JSON.parse(String(r[10])) : [];
      if (!Array.isArray(addonsArr)) addonsArr = [];
    } catch (e) {
      addonsArr = String(r[10] || '')
        .split(',')
        .map(function (x) { return x.trim(); })
        .filter(Boolean);
    }
    list.push({
      id: String(r[0]),
      refId: String(r[1]),
      createdAt: String(r[2]),
      name: String(r[3]),
      email: String(r[4]),
      phone: String(r[5]),
      date: String(r[6]),
      location: String(r[7]),
      packageId: String(r[8]),
      packageName: String(r[9]),
      addons: addonsArr,
      currency: String(r[11] || 'IDR'),
      totalAmount: Number(r[12]) || 0,
      totalFormatted: String(r[13]),
      notes: String(r[14]),
      status: String(r[15] || 'new'),
      adminNote: String(r[16] || ''),
    });
  }
  return list;
}

function doGet(e) {
  try {
    var action = (e && e.parameter && e.parameter.action) || 'ping';
    var ss = getSpreadsheet();

    if (action === 'ping') {
      ensureContentSheet(ss);
      ensureInquiriesSheet(ss);
      ensureAuthSheet(ss);
      return jsonOutput({
        ok: true,
        message: 'SahaShoot Google Sheets API v2 aktif!',
        spreadsheetName: ss.getName(),
        sheets: [SHEET_CONTENT, SHEET_INQUIRIES, SHEET_AUTH],
      });
    }

    if (action === 'getPublic') {
      var data = readContentObject(ss);
      return jsonOutput({
        ok: true,
        hasContent: Boolean(data),
        content: data ? data.content : null,
        updatedAt: data ? data.updatedAt : null,
      });
    }

    return jsonOutput({ ok: false, error: 'Action GET tidak dikenal: ' + action });
  } catch (err) {
    return jsonOutput({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var rawBody = (e && e.postData && e.postData.contents) || '{}';
    var body = JSON.parse(rawBody);
    var action = body.action || '';
    var ss = getSpreadsheet();

    if (action === 'ping') {
      ensureContentSheet(ss);
      ensureInquiriesSheet(ss);
      ensureAuthSheet(ss);
      return jsonOutput({
        ok: true,
        message: 'Koneksi ke Google Sheets berhasil!',
        spreadsheetName: ss.getName(),
      });
    }

    if (action === 'addInquiry') {
      var inq = body.inquiry || {};
      var sheet = ensureInquiriesSheet(ss);
      if (detectInquiryHeaderRow(sheet) === 1) {
        migrateAndFormatInquiries(sheet, ss);
      }
      var nextRow = Math.max(INQUIRY_DATA_START_ROW, sheet.getLastRow() + 1);
      var addonsStr = Array.isArray(inq.addons) ? inq.addons.join(', ') : String(inq.addons || '');
      sheet.getRange(nextRow, 1, 1, INQUIRY_HEADERS.length).setValues([[
        inq.id || 'inq-' + Date.now(),
        inq.refId || '',
        inq.createdAt ? String(inq.createdAt).slice(0, 10) : Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd'),
        inq.name || '',
        inq.email || '',
        inq.phone || '',
        inq.date || '',
        inq.location || '',
        inq.packageId || '',
        inq.packageName || '',
        addonsStr,
        inq.currency || 'IDR',
        Number(inq.totalAmount) || 0,
        inq.totalFormatted || '',
        inq.notes || '',
        inq.status || 'new',
        inq.adminNote || '',
      ]]);
      styleInquiryDataRows(sheet);
      return jsonOutput({ ok: true, id: inq.id });
    }

    if (action === 'login') {
      var ok = verifyAuth(ss, { username: body.username, password: body.password });
      if (!ok) {
        return jsonOutput({ ok: false, error: 'Username atau kata sandi salah.' });
      }
      var contentData = readContentObject(ss);
      return jsonOutput({
        ok: true,
        inquiries: readInquiries(ss),
        content: contentData ? contentData.content : null,
        updatedAt: contentData ? contentData.updatedAt : null,
      });
    }

    if (!verifyAuth(ss, body.auth)) {
      return jsonOutput({ ok: false, error: 'Akses ditolak. Silakan login ulang sebagai admin.' });
    }

    if (action === 'formatSheets') {
      formatAllSheets(ss);
      return jsonOutput({
        ok: true,
        message: 'Tampilan Spreadsheet & Kop Surat berhasil dirapikan!',
      });
    }

    if (action === 'getInquiries') {
      return jsonOutput({ ok: true, inquiries: readInquiries(ss) });
    }

    if (action === 'saveContent') {
      if (!body.content) {
        return jsonOutput({ ok: false, error: 'Data content kosong.' });
      }
      var updatedAt = writeContentObject(ss, body.content);
      return jsonOutput({ ok: true, updatedAt: updatedAt });
    }

    if (action === 'updateInquiry') {
      var targetId = String(body.id || '');
      var inqSheet = ensureInquiriesSheet(ss);
      var hdrRow = detectInquiryHeaderRow(inqSheet);
      var startR = hdrRow + 1;
      var lastRow = inqSheet.getLastRow();
      if (lastRow >= startR) {
        var ids = inqSheet.getRange(startR, 1, lastRow - startR + 1, 1).getValues();
        for (var i = 0; i < ids.length; i++) {
          if (String(ids[i][0]) === targetId) {
            var rowNum = startR + i;
            if (body.patch && typeof body.patch.status === 'string') {
              inqSheet.getRange(rowNum, 16).setValue(body.patch.status);
            }
            if (body.patch && typeof body.patch.adminNote === 'string') {
              inqSheet.getRange(rowNum, 17).setValue(body.patch.adminNote);
            }
            return jsonOutput({ ok: true });
          }
        }
      }
      return jsonOutput({ ok: false, error: 'Pesanan tidak ditemukan.' });
    }

    if (action === 'deleteInquiry') {
      var delId = String(body.id || '');
      var delSheet = ensureInquiriesSheet(ss);
      var delHdr = detectInquiryHeaderRow(delSheet);
      var delStart = delHdr + 1;
      var delLast = delSheet.getLastRow();
      if (delLast >= delStart) {
        var delIds = delSheet.getRange(delStart, 1, delLast - delStart + 1, 1).getValues();
        for (var j = 0; j < delIds.length; j++) {
          if (String(delIds[j][0]) === delId) {
            delSheet.deleteRow(delStart + j);
            return jsonOutput({ ok: true });
          }
        }
      }
      return jsonOutput({ ok: false, error: 'Pesanan tidak ditemukan.' });
    }

    if (action === 'changeCredentials') {
      var newUser = String(body.newUsername || '').trim();
      var newPass = String(body.newPassword || '');
      if (!newUser || newPass.length < 4) {
        return jsonOutput({ ok: false, error: 'Username wajib diisi & password minimal 4 karakter.' });
      }
      var authSheet = ensureAuthSheet(ss);
      authSheet.getRange(2, 1, 1, 2).setValues([[newUser, newPass]]);
      return jsonOutput({ ok: true, username: newUser });
    }

    return jsonOutput({ ok: false, error: 'Action POST tidak dikenal: ' + action });
  } catch (err) {
    return jsonOutput({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
