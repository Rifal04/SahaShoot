import { useRef, useState } from 'react';
import {
  Cloud,
  Download,
  KeyRound,
  Moon,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Sparkles,
  Sun,
  Trash2,
  Upload,
} from 'lucide-react';
import type { Lang, LogoDisplayMode, ThemeMode } from '../../../types';
import { useCms } from '../../../context/CmsContext';
import {
  AdminField,
  AdminInput,
  AdminSectionHeader,
  AdminSelect,
  BilingualField,
  ImagePickerField,
} from '../AdminShared';
import type { AlertTone, ConfirmDialogOptions } from '../../ConfirmDialog';

interface SettingsTabProps {
  lang: Lang;
  theme: ThemeMode;
  onSetTheme: (theme: ThemeMode) => void;
  onToast: (msg: string, tone?: AlertTone) => void;
  onConfirm: (opts: ConfirmDialogOptions) => void;
}

export function SettingsTab({ lang, theme, onSetTheme, onToast, onConfirm }: SettingsTabProps) {
  const {
    content,
    updateSettings,
    adminUsername,
    changeCredentials,
    resetAllContent,
    exportJsonBackup,
    importJsonBackup,
    sheetsUrl,
    syncState,
    lastSyncedAt,
    setSheetsUrl,
    testSheetsConnection,
    pushAllToSheets,
    pullFromSheets,
    formatSheetsLayout,
  } = useCms();

  const s = content.settings;
  const isId = lang === 'id';
  const fileRef = useRef<HTMLInputElement | null>(null);

  const [newUser, setNewUser] = useState(adminUsername);
  const [newPass, setNewPass] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const [urlDraft, setUrlDraft] = useState(sheetsUrl);
  const [sheetsBusy, setSheetsBusy] = useState(false);
  const [sheetsStatusText, setSheetsStatusText] = useState('');

  const handleSaveAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUser.trim() || newPass.trim().length < 4) {
      onToast(
        isId
          ? 'Username wajib diisi & sandi minimal 4 karakter.'
          : 'Username required & password min 4 chars.',
      );
      return;
    }
    const res = await changeCredentials(newUser.trim(), newPass.trim());
    if (!res.ok) {
      onToast(res.error ?? 'Gagal memperbarui akses.');
      return;
    }
    setNewPass('');
    onToast(isId ? 'Kredensial admin diperbarui.' : 'Admin credentials updated.');
  };

  const handleConnectSheets = async () => {
    const clean = urlDraft.trim();
    if (!clean) {
      onToast(isId ? 'Masukkan URL Web App Apps Script.' : 'Paste the Apps Script Web App URL.');
      return;
    }
    setSheetsBusy(true);
    setSheetsStatusText('');
    const test = await testSheetsConnection(clean);
    setSheetsBusy(false);
    setSheetsStatusText(test.message);
    if (test.ok) {
      setSheetsUrl(clean);
      onToast(test.message);
    } else {
      onToast(test.message);
    }
  };

  const handlePushSheets = async () => {
    setSheetsBusy(true);
    const res = await pushAllToSheets();
    setSheetsBusy(false);
    setSheetsStatusText(res.message);
    onToast(res.message);
  };

  const handlePullSheets = async () => {
    setSheetsBusy(true);
    const res = await pullFromSheets();
    setSheetsBusy(false);
    setSheetsStatusText(res.message);
    onToast(res.message, res.ok ? 'success' : 'error');
  };

  const handleFormatSheets = async () => {
    setSheetsBusy(true);
    const res = await formatSheetsLayout();
    setSheetsBusy(false);
    setSheetsStatusText(res.message);
    onToast(res.message, res.ok ? 'success' : 'error');
  };

  const handleExport = () => {
    const json = exportJsonBackup();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sahashoot-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onToast(isId ? 'Backup JSON berhasil diunduh.' : 'JSON backup downloaded.');
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = importJsonBackup(text);
    if (res.ok) {
      onToast(isId ? 'Backup berhasil dipulihkan!' : 'Backup restored!');
    } else {
      onToast(res.error ?? 'Import failed.');
    }
    e.target.value = '';
  };

  return (
    <div className="space-y-8">
      <AdminSectionHeader
        title={isId ? 'Pengaturan & Konten Global' : 'Site Settings & Global Copy'}
        subtitle={
          isId
            ? 'Sunting seluruh teks hero, profil studio, alur kerja, kontak, sosial media, keamanan, dan backup data.'
            : 'Edit hero section, studio story, workflow, contacts, socials, admin password, and backups.'
        }
      />

      {/* Brand Identity: Logo, Icon (Favicon) & Default Theme */}
      <div className="space-y-4 rounded-2xl border border-[#D4A373]/30 bg-[#121216] p-6">
        <h3 className="font-serif text-2xl text-[#F5F3EE]">
          {isId ? 'Logo, Icon Browser & Tema (Dark / Light)' : 'Logo, Browser Icon & Theme (Dark / Light)'}
        </h3>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <AdminField label={isId ? 'Nama Brand Studio' : 'Brand Name'}>
            <AdminInput
              value={s.brandName}
              onChange={(e) => updateSettings({ brandName: e.target.value })}
            />
          </AdminField>
          <AdminField label={isId ? 'Tampilan Logo di Header & Footer' : 'Logo Display Style'}>
            <AdminSelect
              value={s.logoDisplayMode ?? 'both'}
              onChange={(e) =>
                updateSettings({ logoDisplayMode: e.target.value as LogoDisplayMode })
              }
            >
              <option value="both" className="bg-[#0B0B0D]">
                {isId ? 'Logo + Nama Brand' : 'Logo + Brand Name'}
              </option>
              <option value="logo-only" className="bg-[#0B0B0D]">
                {isId ? 'Hanya Gambar Logo' : 'Logo Image Only'}
              </option>
              <option value="text-only" className="bg-[#0B0B0D]">
                {isId ? 'Hanya Teks Brand' : 'Brand Text Only'}
              </option>
            </AdminSelect>
          </AdminField>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <ImagePickerField
            label={isId ? 'Logo Website (PNG/SVG/JPG)' : 'Website Logo (PNG/SVG/JPG)'}
            hint={isId ? 'Kosongkan untuk logo default' : 'Leave blank for default'}
            value={s.logoImage ?? ''}
            onChange={(logoImage) => {
              updateSettings({ logoImage });
              onToast(isId ? 'Logo diperbarui.' : 'Logo updated.');
            }}
            lang={lang}
            preserveAlpha
            maxWidth={512}
            previewContain
          />
          <ImagePickerField
            label={isId ? 'Favicon / Icon Tab Browser' : 'Favicon / Browser Tab Icon'}
            hint={isId ? 'Disarankan 64×64 PNG/SVG/ICO' : 'Best 64×64 PNG/SVG/ICO'}
            value={s.faviconImage ?? ''}
            onChange={(faviconImage) => {
              updateSettings({ faviconImage });
              onToast(isId ? 'Icon browser diperbarui.' : 'Favicon updated.');
            }}
            lang={lang}
            preserveAlpha
            maxWidth={128}
            previewContain
          />
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#0F0F13] p-4">
          <p className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#D4A373]">
            {isId ? 'Mode Tema Tampilan (Dark & Light)' : 'Appearance Theme Mode (Dark & Light)'}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                updateSettings({ defaultTheme: 'dark' });
                onSetTheme('dark');
                onToast(isId ? 'Mode Gelap (Dark) diaktifkan.' : 'Dark mode activated.');
              }}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] transition-all cursor-pointer ${
                theme === 'dark'
                  ? 'bg-[#D4A373] text-[#0B0B0D] font-medium'
                  : 'border border-white/[0.14] text-[#CFCBC3] hover:border-[#D4A373]'
              }`}
            >
              <Moon className="h-4 w-4" />
              {isId ? 'Mode Dark (Darkroom)' : 'Dark Mode (Darkroom)'}
            </button>
            <button
              type="button"
              onClick={() => {
                updateSettings({ defaultTheme: 'light' });
                onSetTheme('light');
                onToast(isId ? 'Mode Terang (Light) diaktifkan.' : 'Light mode activated.');
              }}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] transition-all cursor-pointer ${
                theme === 'light'
                  ? 'bg-[#D4A373] text-[#0B0B0D] font-medium'
                  : 'border border-white/[0.14] text-[#CFCBC3] hover:border-[#D4A373]'
              }`}
            >
              <Sun className="h-4 w-4" />
              {isId ? 'Mode Light (Gallery)' : 'Light Mode (Gallery)'}
            </button>
          </div>
          <p className="mt-2.5 text-[12px] text-[#8F8B84]">
            {isId
              ? 'Pilihan ini juga menjadi tema default untuk pengunjung baru. Pengunjung tetap dapat menggantinya lewat tombol matahari/bulan di header.'
              : 'Sets the default theme for new visitors. Visitors can still toggle via the sun/moon icon in the navbar.'}
          </p>
        </div>
      </div>

      {/* Hero Section */}
      <div className="space-y-4 rounded-2xl border border-white/[0.08] bg-[#121216] p-6">
        <h3 className="font-serif text-2xl text-[#F5F3EE]">
          {isId ? 'Bagian Hero Utama' : 'Hero Section'}
        </h3>
        <ImagePickerField
          label={isId ? 'Gambar Latar Hero' : 'Hero Background Image'}
          value={s.heroImage}
          onChange={(heroImage) => updateSettings({ heroImage })}
          lang={lang}
        />
        <BilingualField
          label={isId ? 'Eyebrow Hero' : 'Hero Eyebrow'}
          value={s.heroEyebrow}
          onChange={(heroEyebrow) => updateSettings({ heroEyebrow })}
        />
        <div className="grid grid-cols-1 gap-4">
          <BilingualField
            label={isId ? 'Judul Baris 1' : 'Headline Line 1'}
            value={s.heroTitleLine1}
            onChange={(heroTitleLine1) => updateSettings({ heroTitleLine1 })}
          />
          <BilingualField
            label={isId ? 'Judul Aksen Miring (Italic)' : 'Headline Italic Accent'}
            value={s.heroTitleItalic}
            onChange={(heroTitleItalic) => updateSettings({ heroTitleItalic })}
          />
          <BilingualField
            label={isId ? 'Judul Baris 2' : 'Headline Line 2'}
            value={s.heroTitleLine2}
            onChange={(heroTitleLine2) => updateSettings({ heroTitleLine2 })}
          />
        </div>
        <BilingualField
          label={isId ? 'Subjudul Hero' : 'Hero Subtitle'}
          value={s.heroSubtitle}
          onChange={(heroSubtitle) => updateSettings({ heroSubtitle })}
          multiline
          rows={2}
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <BilingualField
            label={isId ? 'Metadata Lokasi' : 'Location Metadata'}
            value={s.heroMetaLocation}
            onChange={(heroMetaLocation) => updateSettings({ heroMetaLocation })}
          />
          <BilingualField
            label={isId ? 'Status Ketersediaan' : 'Availability Badge'}
            value={s.heroMetaAvailability}
            onChange={(heroMetaAvailability) => updateSettings({ heroMetaAvailability })}
          />
        </div>
      </div>

      {/* About Studio & Stats & Workflow */}
      <div className="space-y-4 rounded-2xl border border-white/[0.08] bg-[#121216] p-6">
        <h3 className="font-serif text-2xl text-[#F5F3EE]">
          {isId ? 'Tentang Studio, Statistik & Alur Kerja' : 'About Studio, Stats & Workflow'}
        </h3>
        <BilingualField
          label={isId ? 'Judul Studio' : 'Studio Headline'}
          value={s.studioTitle}
          onChange={(studioTitle) => updateSettings({ studioTitle })}
        />
        <BilingualField
          label={isId ? 'Deskripsi / Bio Studio' : 'Studio Bio'}
          value={s.studioBio}
          onChange={(studioBio) => updateSettings({ studioBio })}
          multiline
          rows={3}
        />
        <ImagePickerField
          label={isId ? 'Foto Studio / Perangkat' : 'Studio Feature Photo'}
          value={s.studioPhoto}
          onChange={(studioPhoto) => updateSettings({ studioPhoto })}
          lang={lang}
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <AdminField label={isId ? 'Label Lokasi di Foto' : 'Photo Caption Left'}>
            <AdminInput
              value={s.studioPhotoLabel}
              onChange={(e) => updateSettings({ studioPhotoLabel: e.target.value })}
            />
          </AdminField>
          <AdminField label={isId ? 'Label Tahun Berdiri' : 'Photo Caption Right'}>
            <AdminInput
              value={s.studioPhotoEst}
              onChange={(e) => updateSettings({ studioPhotoEst: e.target.value })}
            />
          </AdminField>
        </div>

        {/* Stats */}
        <div className="pt-2">
          <p className="mb-2.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#D4A373]">
            {isId ? 'Statistik Studio' : 'Studio Stats'}
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {s.studioStats.map((stat, idx) => (
              <div
                key={idx}
                className="grid grid-cols-3 gap-2 rounded-xl border border-white/[0.07] bg-[#0B0B0D] p-3"
              >
                <AdminInput
                  value={stat.value}
                  placeholder="140+"
                  onChange={(e) => {
                    const next = s.studioStats.map((st, i) =>
                      i === idx ? { ...st, value: e.target.value } : st,
                    );
                    updateSettings({ studioStats: next });
                  }}
                />
                <AdminInput
                  value={stat.label.id}
                  placeholder="Label ID"
                  onChange={(e) => {
                    const next = s.studioStats.map((st, i) =>
                      i === idx ? { ...st, label: { ...st.label, id: e.target.value } } : st,
                    );
                    updateSettings({ studioStats: next });
                  }}
                />
                <AdminInput
                  value={stat.label.en}
                  placeholder="Label EN"
                  onChange={(e) => {
                    const next = s.studioStats.map((st, i) =>
                      i === idx ? { ...st, label: { ...st.label, en: e.target.value } } : st,
                    );
                    updateSettings({ studioStats: next });
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Workflow Steps */}
        <div className="space-y-3 pt-2">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#D4A373]">
            {isId ? 'Tahapan Alur Produksi' : 'Workflow Steps'}
          </p>
          {s.workflowSteps.map((step, idx) => (
            <div
              key={step.num}
              className="space-y-3 rounded-xl border border-white/[0.07] bg-[#0C0C10] p-4"
            >
              <span className="font-mono text-[11px] text-[#E2B68A]">STEP {step.num}</span>
              <BilingualField
                label={isId ? 'Judul Tahap' : 'Step Title'}
                value={step.title}
                onChange={(title) => {
                  const next = s.workflowSteps.map((ws, i) =>
                    i === idx ? { ...ws, title } : ws,
                  );
                  updateSettings({ workflowSteps: next });
                }}
              />
              <BilingualField
                label={isId ? 'Deskripsi Tahap' : 'Step Description'}
                value={step.desc}
                onChange={(desc) => {
                  const next = s.workflowSteps.map((ws, i) =>
                    i === idx ? { ...ws, desc } : ws,
                  );
                  updateSettings({ workflowSteps: next });
                }}
                multiline
                rows={2}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Contact, Branches, Socials & Footer */}
      <div className="space-y-4 rounded-2xl border border-white/[0.08] bg-[#121216] p-6">
        <h3 className="font-serif text-2xl text-[#F5F3EE]">
          {isId ? 'Kontak, Cabang, Sosmed & Footer' : 'Contacts, Studios, Socials & Footer'}
        </h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <AdminField label="Email">
            <AdminInput
              value={s.email}
              onChange={(e) => updateSettings({ email: e.target.value })}
            />
          </AdminField>
          <AdminField label={isId ? 'Telepon / WA Tampil' : 'Display Phone'}>
            <AdminInput
              value={s.phone}
              onChange={(e) => updateSettings({ phone: e.target.value })}
            />
          </AdminField>
          <AdminField label={isId ? 'Nomor WA (628...)' : 'WhatsApp Digits'}>
            <AdminInput
              value={s.whatsappNumber}
              onChange={(e) => updateSettings({ whatsappNumber: e.target.value })}
            />
          </AdminField>
        </div>
        <BilingualField
          label={isId ? 'Jam Operasional' : 'Studio Hours'}
          value={s.hours}
          onChange={(hours) => updateSettings({ hours })}
        />

        {/* Branches */}
        <div className="rounded-xl border border-white/[0.07] bg-[#0C0C10] p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#D4A373]">
              {isId ? 'Lokasi Studio' : 'Studio Branches'}
            </span>
            <button
              type="button"
              onClick={() =>
                updateSettings({
                  branches: [...s.branches, { id: `br-${Date.now()}`, city: '', address: '' }],
                })
              }
              className="inline-flex items-center gap-1 rounded-full border border-white/[0.12] px-2.5 py-1 text-[11px] text-[#E2B68A] cursor-pointer"
            >
              <Plus className="h-3 w-3" /> {isId ? 'Tambah' : 'Add'}
            </button>
          </div>
          <div className="space-y-2">
            {s.branches.map((br, idx) => (
              <div key={br.id} className="grid grid-cols-1 gap-2 sm:grid-cols-[180px_1fr_auto]">
                <AdminInput
                  placeholder="City"
                  value={br.city}
                  onChange={(e) => {
                    const next = s.branches.map((b, i) =>
                      i === idx ? { ...b, city: e.target.value } : b,
                    );
                    updateSettings({ branches: next });
                  }}
                />
                <AdminInput
                  placeholder="Address"
                  value={br.address}
                  onChange={(e) => {
                    const next = s.branches.map((b, i) =>
                      i === idx ? { ...b, address: e.target.value } : b,
                    );
                    updateSettings({ branches: next });
                  }}
                />
                <button
                  type="button"
                  onClick={() =>
                    updateSettings({ branches: s.branches.filter((_, i) => i !== idx) })
                  }
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-red-500/30 text-red-300 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Socials */}
        <div className="rounded-xl border border-white/[0.07] bg-[#0C0C10] p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#D4A373]">
              {isId ? 'Tautan Sosial Media' : 'Social Links'}
            </span>
            <button
              type="button"
              onClick={() =>
                updateSettings({
                  socials: [...s.socials, { id: `soc-${Date.now()}`, label: '', url: '' }],
                })
              }
              className="inline-flex items-center gap-1 rounded-full border border-white/[0.12] px-2.5 py-1 text-[11px] text-[#E2B68A] cursor-pointer"
            >
              <Plus className="h-3 w-3" /> {isId ? 'Tambah' : 'Add'}
            </button>
          </div>
          <div className="space-y-2">
            {s.socials.map((soc, idx) => (
              <div key={soc.id} className="grid grid-cols-1 gap-2 sm:grid-cols-[180px_1fr_auto]">
                <AdminInput
                  placeholder="Instagram"
                  value={soc.label}
                  onChange={(e) => {
                    const next = s.socials.map((x, i) =>
                      i === idx ? { ...x, label: e.target.value } : x,
                    );
                    updateSettings({ socials: next });
                  }}
                />
                <AdminInput
                  placeholder="https://..."
                  value={soc.url}
                  onChange={(e) => {
                    const next = s.socials.map((x, i) =>
                      i === idx ? { ...x, url: e.target.value } : x,
                    );
                    updateSettings({ socials: next });
                  }}
                />
                <button
                  type="button"
                  onClick={() =>
                    updateSettings({ socials: s.socials.filter((_, i) => i !== idx) })
                  }
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-red-500/30 text-red-300 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <BilingualField
          label={isId ? 'Tagline Footer' : 'Footer Tagline'}
          value={s.footerTagline}
          onChange={(footerTagline) => updateSettings({ footerTagline })}
        />
        <BilingualField
          label={isId ? 'Hak Cipta Footer' : 'Footer Copyright'}
          value={s.footerCopyright}
          onChange={(footerCopyright) => updateSettings({ footerCopyright })}
        />
        <AdminField label={isId ? 'Catatan Bawah Kanan Footer' : 'Footer Side Note'}>
          <AdminInput
            value={s.footerNote}
            onChange={(e) => updateSettings({ footerNote: e.target.value })}
          />
        </AdminField>
      </div>

      {/* Google Sheets Database Integration */}
      <div className="space-y-4 rounded-2xl border border-emerald-500/30 bg-[#121216] p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Cloud className="h-5 w-5 text-emerald-400" />
            <div>
              <h3 className="font-serif text-2xl text-[#F5F3EE]">
                {isId ? 'Database Google Sheets (Apps Script)' : 'Google Sheets Database (Apps Script)'}
              </h3>
              <p className="text-[12.5px] text-[#9B9790]">
                {isId
                  ? 'Tempel URL Web App (/exec) dari Google Apps Script agar seluruh konten & pesanan booking tersimpan online di Spreadsheet kamu.'
                  : 'Paste your Apps Script Web App URL (/exec) to store all content & booking inquiries live in Google Sheets.'}
              </p>
            </div>
          </div>
          <span
            className={`rounded-full border px-3 py-1 font-mono text-[10.5px] ${
              sheetsUrl
                ? syncState === 'error'
                  ? 'border-red-500/40 bg-red-500/10 text-red-300'
                  : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                : 'border-white/[0.12] bg-white/[0.04] text-[#A3A09A]'
            }`}
          >
            {sheetsUrl
              ? syncState === 'error'
                ? 'Error'
                : isId
                ? 'Terhubung'
                : 'Connected'
              : isId
              ? 'Belum Terhubung'
              : 'Local Only'}
          </span>
        </div>

        <AdminField
          label={isId ? 'URL Web App Google Apps Script' : 'Apps Script Web App URL'}
          hint={
            lastSyncedAt
              ? `${isId ? 'Sinkron' : 'Synced'}: ${new Date(lastSyncedAt).toLocaleTimeString()}`
              : undefined
          }
        >
          <AdminInput
            value={urlDraft}
            onChange={(e) => setUrlDraft(e.target.value)}
            placeholder="https://script.google.com/macros/s/AKfycb.../exec"
          />
        </AdminField>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={sheetsBusy}
            onClick={handleConnectSheets}
            className="inline-flex items-center gap-2 rounded-full bg-[#D4A373] px-4 py-2 text-[12.5px] font-medium text-[#0B0B0D] hover:bg-[#E2B68A] disabled:opacity-50 cursor-pointer"
          >
            <Cloud className="h-3.5 w-3.5" />
            {sheetsBusy
              ? isId
                ? 'Menghubungkan...'
                : 'Connecting...'
              : isId
              ? 'Tes & Hubungkan'
              : 'Test & Connect'}
          </button>

          {sheetsUrl && (
            <>
              <button
                type="button"
                disabled={sheetsBusy}
                onClick={handlePushSheets}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-[12px] text-emerald-300 disabled:opacity-50 cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5" />
                {isId ? 'Kirim Konten ke Sheets' : 'Push to Sheets'}
              </button>
              <button
                type="button"
                disabled={sheetsBusy}
                onClick={handlePullSheets}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] px-4 py-2 text-[12px] text-[#F5F3EE] disabled:opacity-50 cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                {isId ? 'Tarik dari Sheets' : 'Pull from Sheets'}
              </button>
              <button
                type="button"
                disabled={sheetsBusy}
                onClick={handleFormatSheets}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A373]/50 bg-[#D4A373]/10 px-4 py-2 text-[12px] text-[#E2B68A] hover:bg-[#D4A373]/20 disabled:opacity-50 cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {isId ? 'Rapikan Sheets & Kop Surat' : 'Format Sheets & Letterhead'}
              </button>
              <button
                type="button"
                onClick={() => {
                  onConfirm({
                    title: isId ? 'Putus Koneksi Google Sheets?' : 'Disconnect Google Sheets?',
                    message: isId
                      ? 'Perubahan berikutnya tidak akan otomatis tersinkron ke Google Sheets sampai dihubungkan kembali.'
                      : 'Subsequent edits will only save locally until reconnected.',
                    tone: 'warning',
                    confirmLabel: isId ? 'Ya, Putus Koneksi' : 'Disconnect',
                    onConfirm: () => {
                      setSheetsUrl('');
                      setUrlDraft('');
                      setSheetsStatusText('');
                      onToast(
                        isId ? 'Koneksi Sheets diputus (Mode Lokal).' : 'Disconnected from Sheets.',
                        'warning',
                      );
                    },
                  });
                }}
                className="rounded-full border border-red-500/30 px-3.5 py-2 text-[12px] text-red-300 cursor-pointer"
              >
                {isId ? 'Putus Koneksi' : 'Disconnect'}
              </button>
            </>
          )}
        </div>

        {sheetsStatusText && (
          <p className="rounded-lg border border-white/[0.08] bg-[#0B0B0D] px-3.5 py-2 font-mono text-[11.5px] text-[#CFCBC3]">
            {sheetsStatusText}
          </p>
        )}

        <p className="text-[11.5px] leading-relaxed text-[#8F8B84]">
          {isId
            ? 'Script siap copy-paste tersedia di file google-apps-script/Code.gs dalam folder projek. Agar semua pengunjung langsung memuat data dari Sheets tanpa setting manual, isi juga URL tersebut di src/config/sheetsConfig.ts atau environment variable VITE_SHEETS_API_URL saat deploy.'
            : 'Copy-paste script is included at google-apps-script/Code.gs. To load from Sheets for all visitors automatically, also set VITE_SHEETS_API_URL or DEFAULT_SHEETS_API_URL in src/config/sheetsConfig.ts.'}
        </p>
      </div>

      {/* Security & Backup */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <form
          onSubmit={handleSaveAuth}
          className="space-y-4 rounded-2xl border border-white/[0.08] bg-[#121216] p-6"
        >
          <div className="flex items-center gap-2.5">
            <KeyRound className="h-4 w-4 text-[#D4A373]" />
            <h3 className="font-serif text-2xl text-[#F5F3EE]">
              {isId ? 'Akses Login Admin' : 'Admin Login Credentials'}
            </h3>
          </div>
          <AdminField label="Username">
            <AdminInput value={newUser} onChange={(e) => setNewUser(e.target.value)} />
          </AdminField>
          <AdminField label={isId ? 'Kata Sandi Baru' : 'New Password'}>
            <AdminInput
              type="password"
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              placeholder={isId ? 'Minimal 4 karakter' : 'Minimum 4 characters'}
            />
          </AdminField>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-[#D4A373] px-5 py-2.5 text-[12.5px] font-medium text-[#0B0B0D] cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            {isId ? 'Perbarui Akses' : 'Update Credentials'}
          </button>
        </form>

        <div className="space-y-4 rounded-2xl border border-white/[0.08] bg-[#121216] p-6">
          <h3 className="font-serif text-2xl text-[#F5F3EE]">
            {isId ? 'Backup, Pulihkan & Reset' : 'Backup, Restore & Reset'}
          </h3>
          <p className="text-[13px] font-light leading-relaxed text-[#9B9790]">
            {isId
              ? 'Semua konten disimpan otomatis di browser ini. Ekspor file JSON untuk cadangan atau memindahkan konten ke perangkat lain.'
              : 'All edits auto-save in this browser. Export JSON to back up or migrate content to another device.'}
          </p>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4A373]/50 bg-[#D4A373]/10 px-4 py-2 text-[12.5px] text-[#E2B68A] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              {isId ? 'Ekspor JSON' : 'Export JSON'}
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              onChange={handleImport}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] px-4 py-2 text-[12.5px] text-[#F5F3EE] cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5" />
              {isId ? 'Impor JSON' : 'Import JSON'}
            </button>
          </div>

          <div className="border-t border-white/[0.08] pt-4">
            {confirmReset ? (
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-[12.5px] text-red-300">
                  {isId ? 'Yakin reset seluruh konten?' : 'Reset all content to defaults?'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    resetAllContent();
                    setConfirmReset(false);
                    onToast(isId ? 'Konten dikembalikan ke awal.' : 'Content reset to defaults.');
                  }}
                  className="rounded-full bg-red-500/80 px-4 py-1.5 text-[12px] font-medium text-white cursor-pointer"
                >
                  {isId ? 'Ya, Reset' : 'Confirm Reset'}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-full border border-white/[0.14] px-3 py-1.5 text-[12px] text-[#CFCBC3] cursor-pointer"
                >
                  {isId ? 'Batal' : 'Cancel'}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 text-[12px] text-red-300 hover:text-red-200 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {isId ? 'Reset Konten ke Bawaan Awal' : 'Reset Content to Factory Defaults'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
