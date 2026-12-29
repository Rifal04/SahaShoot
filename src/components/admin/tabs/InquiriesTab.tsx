import { useMemo, useState } from 'react';
import {
  Download,
  ExternalLink,
  FileSpreadsheet,
  Mail,
  Printer,
  Search,
  Trash2,
} from 'lucide-react';
import type { InquiryStatus, Lang } from '../../../types';
import { INQUIRY_STATUS_META, useCms } from '../../../context/CmsContext';
import { AdminSectionHeader, AdminTextarea } from '../AdminShared';
import {
  exportInquiriesExcel,
  printInquiriesLetterheadPdf,
} from '../../../utils/exportReport';
import type { AlertTone, ConfirmDialogOptions } from '../../ConfirmDialog';

interface InquiriesTabProps {
  lang: Lang;
  onToast: (msg: string, tone?: AlertTone) => void;
  onConfirm: (opts: ConfirmDialogOptions) => void;
}

const STATUSES: ('all' | InquiryStatus)[] = [
  'all',
  'new',
  'contacted',
  'confirmed',
  'completed',
  'cancelled',
];

export function InquiriesTab({ lang, onToast, onConfirm }: InquiriesTabProps) {
  const { content, inquiries, updateInquiry, deleteInquiry } = useCms();
  const [filter, setFilter] = useState<'all' | InquiryStatus>('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(inquiries[0]?.id ?? null);
  const isId = lang === 'id';

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return inquiries.filter((inq) => {
      const okStatus = filter === 'all' || inq.status === filter;
      const okQuery =
        !q ||
        inq.name.toLowerCase().includes(q) ||
        inq.email.toLowerCase().includes(q) ||
        inq.refId.toLowerCase().includes(q) ||
        inq.location.toLowerCase().includes(q);
      return okStatus && okQuery;
    });
  }, [inquiries, filter, query]);

  const active = inquiries.find((i) => i.id === selectedId) ?? filtered[0] ?? null;

  const exportCsv = () => {
    const headers = [
      'RefID',
      'Name',
      'Email',
      'Phone',
      'ShootDate',
      'Location',
      'Package',
      'Total',
      'Status',
      'Notes',
    ];
    const rows = inquiries.map((i) =>
      [
        i.refId,
        i.name,
        i.email,
        i.phone,
        i.date,
        i.location,
        i.packageName,
        i.totalFormatted,
        i.status,
        i.notes.replaceAll('"', '""'),
      ]
        .map((v) => `"${String(v ?? '')}"`)
        .join(','),
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sahashoot-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    onToast(isId ? 'Data pesanan diunduh (CSV).' : 'Inquiries exported to CSV.');
  };

  const toWaHref = (phone: string, name: string, refId: string) => {
    const digits = phone.replace(/[^\d]/g, '');
    if (!digits) return '';
    const norm = digits.startsWith('0') ? `62${digits.slice(1)}` : digits;
    const text = encodeURIComponent(
      `Halo ${name}, terima kasih telah menghubungi SahaShoot (Ref: ${refId}). Mari kita diskusikan rencana sesi Anda.`,
    );
    return `https://wa.me/${norm}?text=${text}`;
  };

  return (
    <div>
      <AdminSectionHeader
        title={isId ? 'Pesanan Masuk' : 'Booking Inquiries'}
        subtitle={
          isId
            ? 'Kelola permintaan jadwal dari formulir pemesanan website.'
            : 'Track and update booking requests submitted from the public form.'
        }
        action={
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const ok = printInquiriesLetterheadPdf(filtered, content.settings, lang);
                if (!ok) {
                  onToast(
                    isId
                      ? 'Izinkan popup browser untuk membuka tampilan cetak PDF Kop Surat.'
                      : 'Allow browser popups to open the letterhead print preview.',
                    'warning',
                  );
                } else {
                  onToast(
                    isId ? 'Membuka pratinjau cetak PDF ber-Kop Surat.' : 'Opening letterhead PDF preview.',
                    'info',
                  );
                }
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#D4A373] px-4 py-2 text-[12px] font-medium text-[#0B0B0D] hover:bg-[#E2B68A] cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              {isId ? 'PDF / Cetak (Kop Surat)' : 'PDF / Print (Letterhead)'}
            </button>
            <button
              type="button"
              onClick={() => {
                exportInquiriesExcel(filtered, content.settings, lang);
                onToast(
                  isId
                    ? 'File Excel (.xls) ber-Kop Surat berhasil diunduh!'
                    : 'Styled Excel report with letterhead downloaded!',
                  'success',
                );
              }}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-[12px] text-emerald-300 hover:bg-emerald-500/20 cursor-pointer"
            >
              <FileSpreadsheet className="h-3.5 w-3.5" />
              {isId ? 'Excel (Kop Surat)' : 'Excel (Letterhead)'}
            </button>
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] px-3.5 py-2 text-[12px] text-[#E5E2DC] hover:border-[#D4A373] hover:text-[#E2B68A] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              CSV
            </button>
          </div>
        }
      />

      {/* Search & Status Filters */}
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {STATUSES.map((st) => {
            const activePill = filter === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setFilter(st)}
                className={`rounded-full px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                  activePill
                    ? 'bg-[#D4A373] text-[#0B0B0D] font-medium'
                    : 'border border-white/[0.1] text-[#A3A09A] hover:text-[#F5F3EE]'
                }`}
              >
                {st === 'all' ? (isId ? 'Semua' : 'All') : INQUIRY_STATUS_META[st].label[lang]}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute top-2.5 left-3.5 h-4 w-4 text-[#6B6862]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isId ? 'Cari nama, ref, lokasi...' : 'Search name, ref, city...'}
            className="w-full rounded-full border border-white/[0.1] bg-[#121216] py-2 pr-4 pl-9 text-[13px] text-[#F5F3EE] placeholder-[#5F5C57] outline-none focus:border-[#D4A373]"
          />
        </div>
      </div>

      {/* Master / Detail Layout */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="space-y-2.5 xl:col-span-5">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-white/[0.08] bg-[#121216] p-10 text-center text-[13.5px] text-[#7D7A74]">
              {isId ? 'Tidak ada pesanan yang cocok.' : 'No matching inquiries.'}
            </div>
          ) : (
            filtered.map((inq) => {
              const selected = active?.id === inq.id;
              const meta = INQUIRY_STATUS_META[inq.status];
              return (
                <button
                  key={inq.id}
                  type="button"
                  onClick={() => setSelectedId(inq.id)}
                  className={`w-full rounded-xl border p-4 text-left transition-all cursor-pointer ${
                    selected
                      ? 'border-[#D4A373]/70 bg-[#1B1713]'
                      : 'border-white/[0.08] bg-[#121216] hover:border-white/[0.2]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-[14.5px] font-medium text-[#F5F3EE]">
                        {inq.name}
                      </p>
                      <p className="mt-0.5 font-mono text-[10.5px] text-[#8F8B84]">
                        {inq.refId} · {inq.date}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[9.5px] ${meta.className}`}
                    >
                      {meta.label[lang]}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-[12px] text-[#A3A09A]">
                    <span className="truncate">{inq.packageName}</span>
                    <span className="font-mono text-[#E2B68A]">{inq.totalFormatted}</span>
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="xl:col-span-7">
          {active ? (
            <div className="rounded-2xl border border-white/[0.08] bg-[#121216] p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <span className="font-mono text-[11px] text-[#D4A373]">{active.refId}</span>
                  <h3 className="mt-1 font-serif text-3xl text-[#F5F3EE]">{active.name}</h3>
                  <p className="mt-1 text-[13px] text-[#9B9790]">
                    {active.location} · {active.date}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={active.status}
                    aria-label="Update inquiry status"
                    onChange={(e) => {
                      updateInquiry(active.id, { status: e.target.value as InquiryStatus });
                      onToast(isId ? 'Status pesanan diperbarui.' : 'Inquiry status updated.');
                    }}
                    className="rounded-full border border-white/[0.14] bg-[#0B0B0D] px-3.5 py-2 font-mono text-[11.5px] text-[#F5F3EE] outline-none focus:border-[#D4A373]"
                  >
                    {(['new', 'contacted', 'confirmed', 'completed', 'cancelled'] as InquiryStatus[]).map(
                      (s) => (
                        <option key={s} value={s} className="bg-[#0B0B0D]">
                          {INQUIRY_STATUS_META[s].label[lang]}
                        </option>
                      ),
                    )}
                  </select>

                  <button
                    type="button"
                    onClick={() => {
                      onConfirm({
                        title: isId ? 'Hapus Pesanan Booking?' : 'Delete Booking Inquiry?',
                        message: isId
                          ? `Pesanan dari "${active.name}" (${active.refId}) akan dihapus permanen dari daftar dan Google Sheets.`
                          : `Inquiry from "${active.name}" (${active.refId}) will be permanently removed.`,
                        tone: 'danger',
                        confirmLabel: isId ? 'Ya, Hapus' : 'Yes, Delete',
                        onConfirm: () => {
                          deleteInquiry(active.id);
                          setSelectedId(null);
                          onToast(isId ? 'Pesanan berhasil dihapus.' : 'Inquiry deleted.', 'success');
                        },
                      });
                    }}
                    aria-label="Delete inquiry"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-red-500/30 text-red-300 hover:bg-red-500/10 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 text-[13.5px] sm:grid-cols-2">
                <div className="rounded-xl border border-white/[0.07] bg-[#0B0B0D] p-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7D7A74]">
                    {isId ? 'Kontak Klien' : 'Client Contact'}
                  </p>
                  <p className="mt-1.5 text-[#F5F3EE]">{active.email}</p>
                  <p className="mt-0.5 font-mono text-[12px] text-[#A3A09A]">
                    {active.phone || '—'}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={`mailto:${active.email}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] px-3 py-1 text-[11.5px] text-[#CFCBC3] hover:border-[#D4A373]"
                    >
                      <Mail className="h-3 w-3" /> Email
                    </a>
                    {active.phone && (
                      <a
                        href={toWaHref(active.phone, active.name, active.refId)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-[11.5px] text-emerald-300 hover:bg-emerald-500/20"
                      >
                        <ExternalLink className="h-3 w-3" /> WhatsApp
                      </a>
                    )}
                  </div>
                </div>

                <div className="rounded-xl border border-white/[0.07] bg-[#0B0B0D] p-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7D7A74]">
                    {isId ? 'Paket & Estimasi' : 'Package & Estimate'}
                  </p>
                  <p className="mt-1.5 font-medium text-[#F5F3EE]">{active.packageName}</p>
                  <p className="mt-1 font-serif text-2xl text-[#E2B68A]">
                    {active.totalFormatted}
                  </p>
                  {active.addons.length > 0 && (
                    <p className="mt-1.5 text-[12px] text-[#9B9790]">
                      + {active.addons.join(', ')}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-white/[0.07] bg-[#0B0B0D] p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7D7A74]">
                  {isId ? 'Brief dari Klien' : 'Client Brief'}
                </p>
                <p className="mt-2 whitespace-pre-wrap text-[13.5px] leading-relaxed text-[#D8D4CC]">
                  {active.notes || (isId ? 'Tidak ada catatan tambahan.' : 'No additional notes.')}
                </p>
              </div>

              <div className="mt-5">
                <label className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#D4A373]">
                  {isId ? 'Catatan Internal Produser' : 'Internal Producer Notes'}
                </label>
                <AdminTextarea
                  rows={3}
                  value={active.adminNote}
                  placeholder={
                    isId
                      ? 'Catat status DP, jadwal meeting, atau link moodboard...'
                      : 'Track deposit status, call dates, or moodboard links...'
                  }
                  onChange={(e) => updateInquiry(active.id, { adminNote: e.target.value })}
                />
              </div>
            </div>
          ) : (
            <div className="flex h-64 items-center justify-center rounded-2xl border border-white/[0.08] bg-[#121216] text-[13.5px] text-[#7D7A74]">
              {isId ? 'Pilih pesanan untuk melihat detail.' : 'Select an inquiry to inspect.'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
