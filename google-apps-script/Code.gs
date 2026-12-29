/**
 * ============================================================================
 * SAHA SHOOT — GOOGLE SHEETS DATABASE API (Google Apps Script)
 * ============================================================================
 * Cara pasang:
 * 1. Buat Google Spreadsheet baru di https://sheets.google.com
 * 2. Klik menu: Ekstensi (Extensions) -> Apps Script
 * 3. Hapus seluruh isi default di editor Code.gs, lalu PASTE semua kode ini
 * 4. Klik ikon Save (Ctrl+S)
 * 5. (Opsional) Pilih fungsi "setupDatabase" di toolbar atas -> klik Run
 *    (izinkan akses Google Spreadsheet saat diminta)
 * 6. Klik tombol biru "Deploy" -> "New deployment"
 *    - Select type: "Web app"
 *    - Execute as: "Me" (akun Google kamu)
 *    - Who has access: "Anyone"
 *    - Klik "Deploy" -> salin URL "Web app" yang berakhiran /exec
 * 7. Tempel URL tersebut di Admin CMS SahaShoot -> Pengaturan Web ->
 *    Koneksi Google Sheets (atau di file src/config/sheetsConfig.ts)
 * ============================================================================
 */

var SHEET_CONTENT = 'CMS_Content';
var SHEET_INQUIRIES = 'Inquiries';
var SHEET_AUTH = 'Admin_Auth';
var CHUNK_SIZE = 40000; // Aman di bawah batas 50.000 karakter per sel Google Sheets

var DEFAULT_ADMIN_USER = 'admin';
var DEFAULT_ADMIN_PASS = 'sahashoot2026';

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

/**
 * Jalankan fungsi ini sekali secara manual jika ingin langsung melihat tab sheet dibuat.
 * (Sebenarnya otomatis dibuat juga saat pertama kali API dipanggil.)
 */
function setupDatabase() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ensureContentSheet(ss);
  ensureInquiriesSheet(ss);
  ensureAuthSheet(ss);
  Logger.log('Database SahaShoot berhasil disiapkan di Spreadsheet: ' + ss.getName());
}

function getSpreadsheet() {
  return SpreadsheetApp.getActiveSpreadsheet();
}

function ensureContentSheet(ss) {
  var sheet = ss.getSheetByName(SHEET_CONTENT);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_CONTENT);
    sheet.getRange(1, 1, 1, 3).setValues([['part_key', 'payload_chunk', 'updated_at']]);
    sheet.getRange(1, 1, 1, 3).setFontWeight('bold');
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 140);
    sheet.setColumnWidth(2, 420);
    sheet.setColumnWidth(3, 190);
  }
  return sheet;
}

function ensureInquiriesSheet(ss) {
  var sheet = ss.getSheetByName(SHEET_INQUIRIES);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_INQUIRIES);
    sheet.getRange(1, 1, 1, INQUIRY_HEADERS.length).setValues([INQUIRY_HEADERS]);
    sheet.getRange(1, 1, 1, INQUIRY_HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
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
    sheet.getRange(1, 1, 1, 2).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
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

  // Bersihkan baris data lama
  var lastRow = sheet.getLastRow();
  if (lastRow >= 2) {
    sheet.getRange(2, 1, lastRow - 1, 3).clearContent();
  }

  // Pecah menjadi beberapa potongan (maks 40.000 karakter per sel)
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
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return [];
  var values = sheet.getRange(2, 1, lastRow - 1, INQUIRY_HEADERS.length).getValues();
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
        message: 'SahaShoot Google Sheets API aktif!',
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

    // Publik: pengunjung website mengirim pesanan booking
    if (action === 'addInquiry') {
      var inq = body.inquiry || {};
      var sheet = ensureInquiriesSheet(ss);
      sheet.appendRow([
        inq.id || 'inq-' + Date.now(),
        inq.refId || '',
        inq.createdAt || new Date().toISOString(),
        inq.name || '',
        inq.email || '',
        inq.phone || '',
        inq.date || '',
        inq.location || '',
        inq.packageId || '',
        inq.packageName || '',
        JSON.stringify(inq.addons || []),
        inq.currency || 'IDR',
        Number(inq.totalAmount) || 0,
        inq.totalFormatted || '',
        inq.notes || '',
        inq.status || 'new',
        inq.adminNote || '',
      ]);
      return jsonOutput({ ok: true, id: inq.id });
    }

    // Login Admin (verifikasi terhadap tab Admin_Auth)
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

    // Semua aksi di bawah ini wajib login admin
    if (!verifyAuth(ss, body.auth)) {
      return jsonOutput({ ok: false, error: 'Akses ditolak. Silakan login ulang sebagai admin.' });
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
      var lastRow = inqSheet.getLastRow();
      if (lastRow >= 2) {
        var ids = inqSheet.getRange(2, 1, lastRow - 1, 1).getValues();
        for (var i = 0; i < ids.length; i++) {
          if (String(ids[i][0]) === targetId) {
            var rowNum = i + 2;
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
      var delLast = delSheet.getLastRow();
      if (delLast >= 2) {
        var delIds = delSheet.getRange(2, 1, delLast - 1, 1).getValues();
        for (var j = 0; j < delIds.length; j++) {
          if (String(delIds[j][0]) === delId) {
            delSheet.deleteRow(j + 2);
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
