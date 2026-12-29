/**
 * Konfigurasi URL Google Apps Script Web App.
 *
 * URL di bawah ini otomatis digunakan oleh seluruh pengunjung website
 * maupun Admin CMS (dapat ditimpa lewat env var `VITE_SHEETS_API_URL`
 * atau diubah sementara dari Admin CMS -> Pengaturan Web).
 */
export const DEFAULT_SHEETS_API_URL: string =
  import.meta.env.VITE_SHEETS_API_URL ||
  'https://script.google.com/macros/s/AKfycbznFoikvwRv2m0OdCE17syck_RnsJFwIB4nSlcyQQ4ttb5Wdr9CAekHWx3lhIfbEn_Wtw/exec';
