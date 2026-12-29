import { useRef, useState, type ReactNode } from 'react';
import { ImagePlus, Upload, X } from 'lucide-react';
import type { Lang, LocalizedText } from '../../types';

export function AdminInput({
  className = '',
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`w-full rounded-lg border border-white/[0.1] bg-[#0B0B0D] px-3.5 py-2.5 text-[13.5px] text-[#F5F3EE] placeholder-[#5F5C57] outline-none transition-colors focus:border-[#D4A373] ${className}`}
    />
  );
}

export function AdminTextarea({
  className = '',
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={`w-full resize-y rounded-lg border border-white/[0.1] bg-[#0B0B0D] px-3.5 py-2.5 text-[13.5px] text-[#F5F3EE] placeholder-[#5F5C57] outline-none transition-colors focus:border-[#D4A373] ${className}`}
    />
  );
}

export function AdminSelect({
  className = '',
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={`w-full rounded-lg border border-white/[0.1] bg-[#0B0B0D] px-3.5 py-2.5 text-[13.5px] text-[#F5F3EE] outline-none transition-colors focus:border-[#D4A373] ${className}`}
    />
  );
}

export function AdminField({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 flex items-center justify-between text-[12px] font-medium text-[#CFCBC3]">
        <span>{label}</span>
        {hint && <span className="font-mono text-[10px] font-normal text-[#7D7A74]">{hint}</span>}
      </label>
      {children}
    </div>
  );
}

export function BilingualField({
  label,
  value,
  onChange,
  multiline = false,
  rows = 3,
}: {
  label: string;
  value: LocalizedText;
  onChange: (next: LocalizedText) => void;
  multiline?: boolean;
  rows?: number;
}) {
  return (
    <div className="rounded-xl border border-white/[0.07] bg-[#0F0F13] p-3.5">
      <p className="mb-2.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#D4A373]">
        {label}
      </p>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div>
          <span className="mb-1 block font-mono text-[10px] text-[#8F8B84]">Bahasa Indonesia (ID)</span>
          {multiline ? (
            <AdminTextarea
              rows={rows}
              value={value.id}
              onChange={(e) => onChange({ ...value, id: e.target.value })}
            />
          ) : (
            <AdminInput
              value={value.id}
              onChange={(e) => onChange({ ...value, id: e.target.value })}
            />
          )}
        </div>
        <div>
          <span className="mb-1 block font-mono text-[10px] text-[#8F8B84]">English (EN)</span>
          {multiline ? (
            <AdminTextarea
              rows={rows}
              value={value.en}
              onChange={(e) => onChange({ ...value, en: e.target.value })}
            />
          ) : (
            <AdminInput
              value={value.en}
              onChange={(e) => onChange({ ...value, en: e.target.value })}
            />
          )}
        </div>
      </div>
    </div>
  );
}

/** Reads SVG/ICO directly, preserves PNG transparency, and compresses large photos to JPEG */
function compressImageToDataUrl(
  file: File,
  maxWidth = 1280,
  quality = 0.78,
  preserveAlpha = false,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.onload = () => {
      const rawResult = String(reader.result);
      // Keep SVG & ICO icons crisp without rasterizing
      if (
        file.type === 'image/svg+xml' ||
        file.type === 'image/x-icon' ||
        file.type === 'image/vnd.microsoft.icon'
      ) {
        resolve(rawResult);
        return;
      }
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image'));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas unavailable'));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const usePng = preserveAlpha || file.type === 'image/png' || file.type === 'image/webp';
        resolve(
          usePng
            ? canvas.toDataURL('image/png')
            : canvas.toDataURL('image/jpeg', quality),
        );
      };
      img.src = rawResult;
    };
    reader.readAsDataURL(file);
  });
}

export function ImagePickerField({
  label,
  value,
  onChange,
  lang,
  preserveAlpha = false,
  maxWidth = 1280,
  previewContain = false,
  hint,
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
  lang: Lang;
  preserveAlpha?: boolean;
  maxWidth?: number;
  previewContain?: boolean;
  hint?: string;
}) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError(lang === 'id' ? 'Pilih file gambar yang valid.' : 'Please choose a valid image file.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const dataUrl = await compressImageToDataUrl(file, maxWidth, 0.78, preserveAlpha);
      onChange(dataUrl);
    } catch {
      setError(lang === 'id' ? 'Gagal memproses gambar.' : 'Could not process image.');
    } finally {
      setBusy(false);
      e.target.value = '';
    }
  };

  return (
    <div className="rounded-xl border border-white/[0.07] bg-[#0F0F13] p-3.5">
      <div className="mb-2 flex items-center justify-between gap-2">
        <label className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#D4A373]">
          {label}
        </label>
        {hint && <span className="font-mono text-[10px] text-[#7D7A74]">{hint}</span>}
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <div
          className={`relative h-24 w-36 shrink-0 overflow-hidden rounded-lg border border-white/[0.1] bg-[#0B0B0D] ${
            previewContain ? 'flex items-center justify-center p-3' : ''
          }`}
        >
          {value ? (
            <img
              src={value}
              alt="Preview"
              className={previewContain ? 'max-h-full max-w-full object-contain' : 'h-full w-full object-cover'}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-[#5F5C57]">
              <ImagePlus className="h-6 w-6" />
            </div>
          )}
        </div>

        <div className="flex-1 space-y-2">
          <AdminInput
            value={value.startsWith('data:') ? '(Uploaded local image)' : value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="https://... atau /images/..."
          />
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileRef}
              type="file"
              accept="image/*,.ico,.svg"
              onChange={handleFile}
              className="hidden"
            />
            <button
              type="button"
              disabled={busy}
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A373]/50 bg-[#D4A373]/10 px-3.5 py-1.5 text-[12px] text-[#E2B68A] transition-colors hover:bg-[#D4A373]/20 cursor-pointer disabled:opacity-50"
            >
              <Upload className="h-3.5 w-3.5" />
              {busy
                ? lang === 'id'
                  ? 'Mengompres...'
                  : 'Processing...'
                : lang === 'id'
                ? 'Unggah File'
                : 'Upload File'}
            </button>
            {value && (
              <button
                type="button"
                onClick={() => onChange('')}
                className="inline-flex items-center gap-1 rounded-full border border-white/[0.1] px-3 py-1.5 text-[12px] text-[#8F8B84] hover:text-[#F5F3EE] cursor-pointer"
              >
                <X className="h-3 w-3" />
                {lang === 'id' ? 'Hapus' : 'Clear'}
              </button>
            )}
          </div>
          {error && <p className="text-[11.5px] text-red-400">{error}</p>}
        </div>
      </div>
    </div>
  );
}

export function AdminSectionHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 className="font-serif text-3xl font-normal text-[#F5F3EE]">{title}</h2>
        <p className="mt-1 text-[13.5px] font-light text-[#9B9790]">{subtitle}</p>
      </div>
      {action && <div className="flex flex-wrap items-center gap-2.5">{action}</div>}
    </div>
  );
}
