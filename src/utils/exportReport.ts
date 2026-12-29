import type { BookingInquiry, Lang, SiteSettings } from '../types';
import { INQUIRY_STATUS_META } from '../context/CmsContext';

function escapeHtml(raw: string): string {
  return String(raw ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function statusColors(status: BookingInquiry['status']): { bg: string; fg: string } {
  switch (status) {
    case 'new':
      return { bg: '#FEF3C7', fg: '#92400E' };
    case 'contacted':
      return { bg: '#E0F2FE', fg: '#075985' };
    case 'confirmed':
      return { bg: '#DCFCE7', fg: '#166534' };
    case 'completed':
      return { bg: '#E5E7EB', fg: '#1F2937' };
    case 'cancelled':
      return { bg: '#FEE2E2', fg: '#991B1B' };
  }
}

/** Membangun HTML dokumen laporan resmi lengkap dengan Kop Surat SahaShoot */
function buildLetterheadReportHtml(
  inquiries: BookingInquiry[],
  settings: SiteSettings,
  lang: Lang,
  forExcel = false,
): string {
  const isId = lang === 'id';
  const now = new Date();
  const printedDate = now.toLocaleDateString(isId ? 'id-ID' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
  const docNumber = `SS/RPT/${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}/${String(now.getDate()).padStart(2, '0')}`;

  const totalIdr = inquiries
    .filter((i) => i.currency === 'IDR' && i.status !== 'cancelled')
    .reduce((sum, i) => sum + (Number(i.totalAmount) || 0), 0);
  const confirmedCount = inquiries.filter((i) => i.status === 'confirmed' || i.status === 'completed').length;
  const newCount = inquiries.filter((i) => i.status === 'new').length;
  const branchesLine = settings.branches.map((b) => `${b.city}: ${b.address}`).join('  |  ');

  const logoHtml =
    !forExcel && settings.logoImage
      ? `<img src="${escapeHtml(settings.logoImage)}" alt="${escapeHtml(settings.brandName)}" style="height:48px;width:auto;object-fit:contain;margin-right:16px;" />`
      : '';

  const rowsHtml = inquiries
    .map((inq, idx) => {
      const sc = statusColors(inq.status);
      const zebra = idx % 2 === 1 ? '#FAF7F2' : '#FFFFFF';
      const statusLabel = INQUIRY_STATUS_META[inq.status].label[lang];
      return `
        <tr style="background:${zebra};">
          <td style="padding:8px 6px;border:1px solid #D8D0C4;text-align:center;font-size:11px;color:#57534E;">${idx + 1}</td>
          <td style="padding:8px 8px;border:1px solid #D8D0C4;font-family:monospace;font-size:11px;color:#171614;white-space:nowrap;">${escapeHtml(inq.refId)}</td>
          <td style="padding:8px 8px;border:1px solid #D8D0C4;font-size:11px;color:#57534E;white-space:nowrap;">${escapeHtml(inq.createdAt.slice(0, 10))}</td>
          <td style="padding:8px 8px;border:1px solid #D8D0C4;font-size:11px;font-weight:600;color:#171614;">${escapeHtml(inq.name)}</td>
          <td style="padding:8px 8px;border:1px solid #D8D0C4;font-size:11px;color:#3E3A34;">${escapeHtml(inq.email)}</td>
          <td style="padding:8px 8px;border:1px solid #D8D0C4;font-size:11px;color:#3E3A34;white-space:nowrap;">${escapeHtml(inq.phone || '—')}</td>
          <td style="padding:8px 8px;border:1px solid #D8D0C4;font-size:11px;color:#171614;white-space:nowrap;">${escapeHtml(inq.date)}</td>
          <td style="padding:8px 8px;border:1px solid #D8D0C4;font-size:11px;color:#3E3A34;">${escapeHtml(inq.location)}</td>
          <td style="padding:8px 8px;border:1px solid #D8D0C4;font-size:11px;color:#171614;">${escapeHtml(inq.packageName)}</td>
          <td style="padding:8px 8px;border:1px solid #D8D0C4;font-size:11px;color:#57534E;">${escapeHtml(inq.addons.join(', ') || '—')}</td>
          <td style="padding:8px 8px;border:1px solid #D8D0C4;font-size:11px;font-weight:600;color:#171614;text-align:right;white-space:nowrap;">${escapeHtml(inq.totalFormatted)}</td>
          <td style="padding:8px 8px;border:1px solid #D8D0C4;text-align:center;background:${sc.bg};color:${sc.fg};font-size:10px;font-weight:700;text-transform:uppercase;white-space:nowrap;">${escapeHtml(statusLabel)}</td>
          <td style="padding:8px 8px;border:1px solid #D8D0C4;font-size:11px;color:#57534E;">${escapeHtml(inq.adminNote || inq.notes || '—')}</td>
        </tr>
      `;
    })
    .join('');

  return `<!DOCTYPE html>
<html lang="${lang}" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(settings.brandName)} — ${isId ? 'Laporan Pemesanan Klien' : 'Client Booking Report'}</title>
  ${
    forExcel
      ? `<xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>Laporan Booking</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml>`
      : ''
  }
  <style>
    @page { size: landscape; margin: 12mm; }
    body { font-family: "Segoe UI", Arial, sans-serif; color: #171614; margin: 0; padding: ${forExcel ? '0' : '24px'}; background: #FFFFFF; }
    table { border-collapse: collapse; width: 100%; }
    .no-print { margin-bottom: 16px; }
    @media print { .no-print { display: none !important; } body { padding: 0; } }
  </style>
</head>
<body>
  ${
    !forExcel
      ? `<div class="no-print" style="display:flex;justify-content:flex-end;gap:8px;">
          <button onclick="window.print()" style="background:#171614;color:#F5F3EE;border:none;padding:10px 18px;border-radius:999px;font-size:12px;cursor:pointer;">${isId ? 'Cetak / Simpan sebagai PDF' : 'Print / Save as PDF'}</button>
         </div>`
      : ''
  }

  <!-- KOP SURAT RESMI -->
  <table style="width:100%;margin-bottom:4px;">
    <tr>
      <td colspan="13" style="background:#121216;color:#F5F3EE;padding:18px 22px;border-bottom:4px solid #B4804A;">
        <div style="display:flex;align-items:center;">
          ${logoHtml}
          <div>
            <div style="font-family:Georgia,serif;font-size:26px;font-weight:bold;letter-spacing:0.5px;color:#F5F3EE;">
              ${escapeHtml(settings.brandName.toUpperCase())} STUDIO<span style="color:#D4A373;">.</span>
            </div>
            <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#D4A373;margin-top:3px;">
              ${escapeHtml(settings.heroEyebrow[lang])}
            </div>
          </div>
        </div>
      </td>
    </tr>
    <tr>
      <td colspan="13" style="background:#F5EFE6;color:#3E3A34;padding:8px 22px;font-size:11px;border-bottom:2px solid #B4804A;">
        ${escapeHtml(branchesLine)} &nbsp;·&nbsp; Email: ${escapeHtml(settings.email)} &nbsp;·&nbsp; WhatsApp: ${escapeHtml(settings.phone)}
      </td>
    </tr>
  </table>

  <!-- JUDUL DOKUMEN & RINGKASAN -->
  <table style="width:100%;margin-top:16px;margin-bottom:14px;">
    <tr>
      <td colspan="8" style="vertical-align:top;padding:6px 0;">
        <div style="font-size:16px;font-weight:700;letter-spacing:0.5px;color:#171614;">
          ${isId ? 'LAPORAN DATA PEMESANAN & INQUIRY KLIEN' : 'CLIENT BOOKING & INQUIRY REPORT'}
        </div>
        <div style="font-size:11px;color:#635E55;margin-top:3px;">
          ${isId ? 'Nomor Dokumen' : 'Document No.'}: <strong>${docNumber}</strong> &nbsp;|&nbsp;
          ${isId ? 'Dicetak pada' : 'Printed on'}: ${escapeHtml(printedDate)}
        </div>
      </td>
      <td colspan="5" style="text-align:right;vertical-align:top;padding:6px 0;font-size:11px;color:#3E3A34;">
        ${isId ? 'Total Pesanan' : 'Total Inquiries'}: <strong>${inquiries.length}</strong> &nbsp;|&nbsp;
        ${isId ? 'Baru' : 'New'}: <strong>${newCount}</strong> &nbsp;|&nbsp;
        ${isId ? 'Terkonfirmasi/Selesai' : 'Confirmed/Done'}: <strong>${confirmedCount}</strong><br/>
        <span style="font-size:12px;color:#9A6A38;font-weight:700;">
          ${isId ? 'Akumulasi Estimasi (IDR aktif)' : 'Active IDR Estimate Total'}: Rp ${totalIdr.toLocaleString('id-ID')}
        </span>
      </td>
    </tr>
  </table>

  <!-- TABEL DATA UTAMA -->
  <table style="width:100%;">
    <thead>
      <tr style="background:#1E1D21;color:#FFFFFF;">
        <th style="padding:10px 6px;border:1px solid #1E1D21;font-size:10px;text-transform:uppercase;">No</th>
        <th style="padding:10px 8px;border:1px solid #1E1D21;font-size:10px;text-transform:uppercase;text-align:left;">Ref ID</th>
        <th style="padding:10px 8px;border:1px solid #1E1D21;font-size:10px;text-transform:uppercase;text-align:left;">${isId ? 'Tgl Masuk' : 'Created'}</th>
        <th style="padding:10px 8px;border:1px solid #1E1D21;font-size:10px;text-transform:uppercase;text-align:left;">${isId ? 'Nama Klien' : 'Client Name'}</th>
        <th style="padding:10px 8px;border:1px solid #1E1D21;font-size:10px;text-transform:uppercase;text-align:left;">Email</th>
        <th style="padding:10px 8px;border:1px solid #1E1D21;font-size:10px;text-transform:uppercase;text-align:left;">WhatsApp</th>
        <th style="padding:10px 8px;border:1px solid #1E1D21;font-size:10px;text-transform:uppercase;text-align:left;">${isId ? 'Tgl Sesi' : 'Shoot Date'}</th>
        <th style="padding:10px 8px;border:1px solid #1E1D21;font-size:10px;text-transform:uppercase;text-align:left;">${isId ? 'Lokasi' : 'Location'}</th>
        <th style="padding:10px 8px;border:1px solid #1E1D21;font-size:10px;text-transform:uppercase;text-align:left;">${isId ? 'Paket' : 'Package'}</th>
        <th style="padding:10px 8px;border:1px solid #1E1D21;font-size:10px;text-transform:uppercase;text-align:left;">Add-Ons</th>
        <th style="padding:10px 8px;border:1px solid #1E1D21;font-size:10px;text-transform:uppercase;text-align:right;">Total</th>
        <th style="padding:10px 8px;border:1px solid #1E1D21;font-size:10px;text-transform:uppercase;text-align:center;">Status</th>
        <th style="padding:10px 8px;border:1px solid #1E1D21;font-size:10px;text-transform:uppercase;text-align:left;">${isId ? 'Catatan' : 'Notes'}</th>
      </tr>
    </thead>
    <tbody>
      ${rowsHtml || `<tr><td colspan="13" style="padding:20px;text-align:center;border:1px solid #D8D0C4;color:#7D7A74;">${isId ? 'Belum ada data pemesanan.' : 'No booking records.'}</td></tr>`}
    </tbody>
    <tfoot>
      <tr style="background:#F5EFE6;font-weight:700;">
        <td colspan="10" style="padding:10px 8px;border:1px solid #D8D0C4;text-align:right;font-size:11px;color:#171614;">
          ${isId ? 'TOTAL ESTIMASI AKTIF (IDR, di luar dibatalkan)' : 'ACTIVE ESTIMATE TOTAL (IDR, excl. cancelled)'}
        </td>
        <td colspan="3" style="padding:10px 8px;border:1px solid #D8D0C4;text-align:left;font-size:12px;color:#9A6A38;">
          Rp ${totalIdr.toLocaleString('id-ID')}
        </td>
      </tr>
    </tfoot>
  </table>

  <!-- BLOK TANDA TANGAN RESMI -->
  <table style="width:100%;margin-top:32px;">
    <tr>
      <td colspan="9" style="font-size:10px;color:#7D7A74;vertical-align:bottom;">
        ${escapeHtml(settings.footerCopyright[lang])} — ${isId ? 'Dokumen dihasilkan otomatis oleh' : 'Generated automatically by'} ${escapeHtml(settings.brandName)} CMS.
      </td>
      <td colspan="4" style="text-align:center;font-size:11px;color:#3E3A34;vertical-align:top;">
        ${escapeHtml(settings.branches[0]?.city || 'Bandung')}, ${escapeHtml(
          now.toLocaleDateString(isId ? 'id-ID' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' }),
        )}<br/>
        ${isId ? 'Mengetahui,' : 'Approved by,'}<br/><br/><br/><br/>
        <strong style="border-top:1px solid #171614;padding-top:4px;display:inline-block;min-width:170px;">
          ${escapeHtml(settings.brandName)} Producer
        </strong>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function exportInquiriesExcel(
  inquiries: BookingInquiry[],
  settings: SiteSettings,
  lang: Lang,
): void {
  const html = buildLetterheadReportHtml(inquiries, settings, lang, true);
  const blob = new Blob(['\ufeff' + html], {
    type: 'application/vnd.ms-excel;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${settings.brandName.replace(/\s+/g, '-')}-Laporan-Booking-${new Date().toISOString().slice(0, 10)}.xls`;
  a.click();
  URL.revokeObjectURL(url);
}

export function printInquiriesLetterheadPdf(
  inquiries: BookingInquiry[],
  settings: SiteSettings,
  lang: Lang,
): boolean {
  const html = buildLetterheadReportHtml(inquiries, settings, lang, false);
  const win = window.open('', '_blank', 'width=1180,height=820');
  if (!win) return false;
  win.document.open();
  win.document.write(html);
  win.document.close();
  win.focus();
  return true;
}
