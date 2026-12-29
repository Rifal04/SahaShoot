import type { Lang } from '../types';

export function formatPrice(amountIdr: number, amountUsd: number, currency: 'IDR' | 'USD'): string {
  if (currency === 'IDR') {
    const millions = amountIdr / 1_000_000;
    if (millions >= 1) {
      return `Rp ${millions % 1 === 0 ? millions.toFixed(0) : millions.toFixed(1)} jt`;
    }
    return `Rp ${amountIdr.toLocaleString('id-ID')}`;
  }
  return `$${amountUsd.toLocaleString('en-US')}`;
}

export function formatExactPrice(amountIdr: number, amountUsd: number, currency: 'IDR' | 'USD'): string {
  if (currency === 'IDR') {
    return `Rp ${amountIdr.toLocaleString('id-ID')}`;
  }
  return `$${amountUsd.toLocaleString('en-US')}`;
}

export function formatTimecode(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  const frames = Math.floor((seconds % 1) * 24);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `00:${pad(mins)}:${pad(secs)}:${pad(frames)}`;
}

export function formatMMSS(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function localizedDate(dateStr: string, lang: Lang): string {
  if (!dateStr) return '';
  const date = new Date(dateStr + 'T00:00:00');
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
