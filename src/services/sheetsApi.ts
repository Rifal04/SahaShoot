import type { AdminAuthConfig, BookingInquiry, InquiryStatus, SiteContent } from '../types';

export interface SheetsApiResult<T = unknown> {
  ok: boolean;
  error?: string;
  message?: string;
  spreadsheetName?: string;
  updatedAt?: string | null;
  hasContent?: boolean;
  content?: SiteContent | null;
  inquiries?: BookingInquiry[];
  data?: T;
}

/**
 * Menggunakan Content-Type text/plain pada POST agar browser tidak memicu
 * preflight OPTIONS request yang ditolak oleh Google Apps Script.
 */
async function postToSheets<T = unknown>(
  url: string,
  payload: Record<string, unknown>,
): Promise<SheetsApiResult<T>> {
  const cleanUrl = url.trim();
  if (!cleanUrl) return { ok: false, error: 'URL Google Apps Script belum diisi.' };
  try {
    const res = await fetch(cleanUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    });
    const text = await res.text();
    const json = JSON.parse(text) as SheetsApiResult<T>;
    return json;
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error
          ? `Gagal terhubung ke Google Sheets: ${err.message}`
          : 'Gagal terhubung ke Google Sheets.',
    };
  }
}

export async function sheetsPing(url: string): Promise<SheetsApiResult> {
  const cleanUrl = url.trim();
  if (!cleanUrl) return { ok: false, error: 'URL belum diisi.' };
  try {
    const sep = cleanUrl.includes('?') ? '&' : '?';
    const res = await fetch(`${cleanUrl}${sep}action=ping`, { method: 'GET' });
    const text = await res.text();
    return JSON.parse(text) as SheetsApiResult;
  } catch {
    return postToSheets(cleanUrl, { action: 'ping' });
  }
}

export async function sheetsGetPublicContent(url: string): Promise<SheetsApiResult> {
  const cleanUrl = url.trim();
  if (!cleanUrl) return { ok: false, error: 'URL belum diisi.' };
  try {
    const sep = cleanUrl.includes('?') ? '&' : '?';
    const res = await fetch(`${cleanUrl}${sep}action=getPublic`, { method: 'GET' });
    const text = await res.text();
    return JSON.parse(text) as SheetsApiResult;
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Gagal memuat konten publik.',
    };
  }
}

export function sheetsLogin(url: string, username: string, password: string) {
  return postToSheets(url, { action: 'login', username, password });
}

export function sheetsSaveContent(
  url: string,
  auth: AdminAuthConfig,
  content: SiteContent,
) {
  return postToSheets(url, { action: 'saveContent', auth, content });
}

export function sheetsAddInquiry(url: string, inquiry: BookingInquiry) {
  return postToSheets(url, { action: 'addInquiry', inquiry });
}

export function sheetsGetInquiries(url: string, auth: AdminAuthConfig) {
  return postToSheets(url, { action: 'getInquiries', auth });
}

export function sheetsUpdateInquiry(
  url: string,
  auth: AdminAuthConfig,
  id: string,
  patch: Partial<{ status: InquiryStatus; adminNote: string }>,
) {
  return postToSheets(url, { action: 'updateInquiry', auth, id, patch });
}

export function sheetsDeleteInquiry(url: string, auth: AdminAuthConfig, id: string) {
  return postToSheets(url, { action: 'deleteInquiry', auth, id });
}

export function sheetsFormatSheets(url: string, auth: AdminAuthConfig) {
  return postToSheets(url, { action: 'formatSheets', auth });
}

export function sheetsChangeCredentials(
  url: string,
  auth: AdminAuthConfig,
  newUsername: string,
  newPassword: string,
) {
  return postToSheets(url, {
    action: 'changeCredentials',
    auth,
    newUsername,
    newPassword,
  });
}
