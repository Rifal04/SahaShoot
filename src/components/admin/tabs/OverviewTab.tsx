import {
  ArrowRight,
  Download,
  Film,
  Images,
  Inbox,
  Package,
  Quote,
  Settings,
} from 'lucide-react';
import type { Lang } from '../../../types';
import { INQUIRY_STATUS_META, useCms } from '../../../context/CmsContext';
import { AdminSectionHeader } from '../AdminShared';

export type AdminTabKey =
  | 'overview'
  | 'inquiries'
  | 'portfolio'
  | 'showreel'
  | 'packages'
  | 'testimonials'
  | 'settings';

interface OverviewTabProps {
  lang: Lang;
  onNavigateTab: (tab: AdminTabKey) => void;
  onToast: (msg: string) => void;
}

export function OverviewTab({ lang, onNavigateTab, onToast }: OverviewTabProps) {
  const { content, inquiries, exportJsonBackup } = useCms();
  const isId = lang === 'id';

  const newInquiriesCount = inquiries.filter((i) => i.status === 'new').length;
  const videoCount = content.portfolio.filter((p) => p.mediaType === 'video').length;
  const photoCount = content.portfolio.length - videoCount;

  const handleQuickExport = () => {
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

  const kpis = [
    {
      label: isId ? 'Pesanan Baru' : 'New Inquiries',
      value: newInquiriesCount,
      sub: `${inquiries.length} ${isId ? 'total masuk' : 'total logged'}`,
      icon: Inbox,
      tab: 'inquiries' as AdminTabKey,
      accent: newInquiriesCount > 0,
    },
    {
      label: isId ? 'Karya Portofolio' : 'Portfolio Works',
      value: content.portfolio.length,
      sub: `${photoCount} photo · ${videoCount} video`,
      icon: Images,
      tab: 'portfolio' as AdminTabKey,
    },
    {
      label: isId ? 'Bab Showreel' : 'Showreel Chapters',
      value: content.showreelChapters.length,
      sub: `${content.showreelChapters.reduce((s, c) => s + c.durationSec, 0)}s preview`,
      icon: Film,
      tab: 'showreel' as AdminTabKey,
    },
    {
      label: isId ? 'Paket & Add-On' : 'Packages & Add-Ons',
      value: content.packages.length,
      sub: `+${content.addOns.length} ${isId ? 'add-on aktif' : 'optional add-ons'}`,
      icon: Package,
      tab: 'packages' as AdminTabKey,
    },
  ];

  const quickActions = [
    {
      label: isId ? 'Kelola Portofolio' : 'Manage Portfolio',
      desc: isId ? 'Tambah, ubah urutan, atau hapus foto & video' : 'Add, reorder, or delete photo & video works',
      icon: Images,
      tab: 'portfolio' as AdminTabKey,
    },
    {
      label: isId ? 'Edit Paket Harga' : 'Edit Packages',
      desc: isId ? 'Atur harga IDR/USD, fitur, dan add-on' : 'Adjust IDR/USD pricing, features & add-ons',
      icon: Package,
      tab: 'packages' as AdminTabKey,
    },
    {
      label: isId ? 'Testimoni & Gear' : 'Testimonials & Gear',
      desc: isId ? 'Perbarui ulasan klien, alat kamera, dan marquee' : 'Update client quotes, gear list & marquee',
      icon: Quote,
      tab: 'testimonials' as AdminTabKey,
    },
    {
      label: isId ? 'Pengaturan Konten Web' : 'Site Content Settings',
      desc: isId ? 'Ubah hero, bio studio, kontak, sosmed & sandi' : 'Edit hero, studio bio, contacts, socials & password',
      icon: Settings,
      tab: 'settings' as AdminTabKey,
    },
  ];

  return (
    <div>
      <AdminSectionHeader
        title={isId ? 'Ringkasan Studio' : 'Studio Overview'}
        subtitle={
          isId
            ? 'Semua perubahan langsung tersinkron ke halaman utama website.'
            : 'All changes sync instantaneously to the public website.'
        }
        action={
          <button
            type="button"
            onClick={handleQuickExport}
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.03] px-4 py-2 text-[12.5px] text-[#E5E2DC] transition-colors hover:border-[#D4A373] hover:text-[#E2B68A] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            {isId ? 'Ekspor Backup JSON' : 'Export JSON Backup'}
          </button>
        }
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map(({ label, value, sub, icon: Icon, tab, accent }) => (
          <button
            key={label}
            type="button"
            onClick={() => onNavigateTab(tab)}
            className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all cursor-pointer ${
              accent
                ? 'border-[#D4A373]/50 bg-gradient-to-br from-[#1C1712] to-[#121216]'
                : 'border-white/[0.08] bg-[#121216] hover:border-white/[0.2]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#9B9790]">
                {label}
              </span>
              <Icon className="h-4 w-4 text-[#D4A373]" />
            </div>
            <p className="mt-4 font-serif text-[42px] leading-none text-[#F5F3EE]">{value}</p>
            <p className="mt-2 font-mono text-[11px] text-[#8F8B84]">{sub}</p>
          </button>
        ))}
      </div>

      {/* Recent Inquiries + Quick Actions */}
      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="rounded-2xl border border-white/[0.08] bg-[#121216] p-6 xl:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-serif text-2xl text-[#F5F3EE]">
              {isId ? 'Pesanan Terbaru' : 'Recent Inquiries'}
            </h3>
            <button
              type="button"
              onClick={() => onNavigateTab('inquiries')}
              className="inline-flex items-center gap-1 font-mono text-[11px] text-[#D4A373] hover:text-[#E2B68A] cursor-pointer"
            >
              {isId ? 'Lihat Semua' : 'View All'}
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>

          {inquiries.length === 0 ? (
            <p className="py-10 text-center text-[13.5px] text-[#7D7A74]">
              {isId ? 'Belum ada pesanan masuk.' : 'No inquiries logged yet.'}
            </p>
          ) : (
            <div className="divide-y divide-white/[0.07]">
              {inquiries.slice(0, 5).map((inq) => {
                const statusMeta = INQUIRY_STATUS_META[inq.status];
                return (
                  <div
                    key={inq.id}
                    className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-[14px] font-medium text-[#F5F3EE]">
                        {inq.name}{' '}
                        <span className="ml-1.5 font-mono text-[11px] font-normal text-[#7D7A74]">
                          {inq.refId}
                        </span>
                      </p>
                      <p className="text-[12.5px] text-[#9B9790]">
                        {inq.packageName} · {inq.date} · {inq.location}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[12px] text-[#E2B68A]">
                        {inq.totalFormatted}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${statusMeta.className}`}
                      >
                        {statusMeta.label[lang]}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-[#121216] p-6 xl:col-span-5">
          <h3 className="mb-4 font-serif text-2xl text-[#F5F3EE]">
            {isId ? 'Aksi Cepat' : 'Quick Actions'}
          </h3>
          <div className="space-y-2.5">
            {quickActions.map(({ label, desc, icon: Icon, tab }) => (
              <button
                key={tab}
                type="button"
                onClick={() => onNavigateTab(tab)}
                className="group flex w-full items-center gap-3.5 rounded-xl border border-white/[0.07] bg-[#0C0C10] p-3.5 text-left transition-colors hover:border-[#D4A373]/50 cursor-pointer"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#D4A373]/10 text-[#D4A373]">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13.5px] font-medium text-[#F5F3EE] group-hover:text-[#E2B68A]">
                    {label}
                  </p>
                  <p className="truncate text-[12px] text-[#8F8B84]">{desc}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#5F5C57] transition-transform group-hover:translate-x-0.5 group-hover:text-[#D4A373]" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
