import { useEffect } from 'react';
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import type { Lang } from '../types';

export type AlertTone = 'info' | 'success' | 'warning' | 'danger' | 'error';

export interface ConfirmDialogOptions {
  title: string;
  message: string;
  details?: { label: string; value: string }[];
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: AlertTone;
  onConfirm: () => void;
}

interface ConfirmDialogProps {
  options: ConfirmDialogOptions;
  lang: Lang;
  onClose: () => void;
}

export function ConfirmDialog({ options, lang, onClose }: ConfirmDialogProps) {
  const isId = lang === 'id';
  const tone = options.tone ?? 'info';

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const iconWrap =
    tone === 'danger'
      ? 'border-red-500/40 bg-red-500/10 text-red-400'
      : tone === 'warning'
      ? 'border-amber-400/40 bg-amber-400/10 text-amber-300'
      : tone === 'success'
      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
      : 'border-[#D4A373]/40 bg-[#D4A373]/10 text-[#D4A373]';

  const confirmBtn =
    tone === 'danger'
      ? 'bg-red-600 text-white hover:bg-red-500'
      : 'bg-[#D4A373] text-[#0B0B0D] hover:bg-[#E2B68A]';

  const Icon =
    tone === 'danger'
      ? XCircle
      : tone === 'warning'
      ? AlertTriangle
      : tone === 'success'
      ? CheckCircle2
      : Info;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-2xl border border-white/[0.12] bg-[#121216] p-6 shadow-2xl animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <span
              className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${iconWrap}`}
            >
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <h3
                id="confirm-dialog-title"
                className="font-serif text-2xl font-normal leading-snug text-[#F5F3EE]"
              >
                {options.title}
              </h3>
              <p className="mt-1.5 text-[13.5px] font-light leading-relaxed text-[#A3A09A]">
                {options.message}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close alert"
            className="text-[#7D7A74] transition-colors hover:text-[#F5F3EE] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {options.details && options.details.length > 0 && (
          <div className="mt-5 space-y-2 rounded-xl border border-white/[0.08] bg-[#0B0B0D] p-4 font-mono text-[12px]">
            {options.details.map((row) => (
              <div key={row.label} className="flex items-start justify-between gap-4">
                <span className="shrink-0 text-[#7D7A74]">{row.label}</span>
                <span className="text-right text-[#F5F3EE]">{row.value}</span>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/[0.14] px-5 py-2.5 text-[12.5px] text-[#CFCBC3] transition-colors hover:border-white/30 hover:text-[#F5F3EE] cursor-pointer"
          >
            {options.cancelLabel ?? (isId ? 'Batal' : 'Cancel')}
          </button>
          <button
            type="button"
            onClick={() => {
              options.onConfirm();
              onClose();
            }}
            className={`rounded-full px-5 py-2.5 text-[12.5px] font-medium transition-colors cursor-pointer ${confirmBtn}`}
          >
            {options.confirmLabel ?? (isId ? 'Ya, Lanjutkan' : 'Confirm')}
          </button>
        </div>
      </div>
    </div>
  );
}

export interface ToastItem {
  message: string;
  tone?: AlertTone;
}

export function ToastBanner({
  toast,
  onClose,
}: {
  toast: ToastItem;
  onClose: () => void;
}) {
  const tone = toast.tone ?? 'success';
  const style =
    tone === 'error' || tone === 'danger'
      ? 'border-red-500/45 bg-[#1C1213]/95 text-red-200'
      : tone === 'warning'
      ? 'border-amber-400/45 bg-[#1B1710]/95 text-amber-200'
      : tone === 'info'
      ? 'border-[#D4A373]/45 bg-[#151311]/95 text-[#E2B68A]'
      : 'border-emerald-500/45 bg-[#101814]/95 text-emerald-200';

  const Icon =
    tone === 'error' || tone === 'danger'
      ? XCircle
      : tone === 'warning'
      ? AlertTriangle
      : tone === 'info'
      ? Info
      : CheckCircle2;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed right-5 bottom-5 z-[80] flex max-w-sm items-center gap-3 rounded-2xl border px-4 py-3 text-[13px] shadow-2xl backdrop-blur-xl animate-fade-up ${style}`}
    >
      <Icon className="h-4 w-4 shrink-0" />
      <span className="flex-1 leading-snug">{toast.message}</span>
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss notification"
        className="opacity-70 hover:opacity-100 cursor-pointer"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
