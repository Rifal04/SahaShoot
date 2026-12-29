import { useState } from 'react';
import { Pencil, Plus, Save, Star, Trash2, X } from 'lucide-react';
import type { AddOnItem, Lang, PackageItem } from '../../../types';
import { useCms } from '../../../context/CmsContext';
import { formatPrice } from '../../../utils/format';
import {
  AdminField,
  AdminInput,
  AdminSectionHeader,
  AdminSelect,
  BilingualField,
} from '../AdminShared';
import type { AlertTone, ConfirmDialogOptions } from '../../ConfirmDialog';

interface PackagesTabProps {
  lang: Lang;
  onToast: (msg: string, tone?: AlertTone) => void;
  onConfirm: (opts: ConfirmDialogOptions) => void;
}

function emptyPackage(count: number): PackageItem {
  return {
    id: `pkg-${Date.now()}`,
    code: `PKG — 0${count + 1}`,
    tier: { en: 'Photography', id: 'Fotografi' },
    name: { en: '', id: '' },
    tagline: { en: '', id: '' },
    priceIdr: 8000000,
    priceUsd: 520,
    priceNote: { en: 'Full-day session', id: 'Sesi sehari penuh' },
    popular: false,
    category: 'photo',
    turnaround: { en: '7 business days', id: '7 hari kerja' },
    features: [{ en: 'High-Resolution Delivery', id: 'File Resolusi Tinggi' }],
    recommendedFor: { en: 'Brands & private clients', id: 'Brand & klien personal' },
  };
}

export function PackagesTab({ lang, onToast, onConfirm }: PackagesTabProps) {
  const {
    content,
    addPackage,
    updatePackage,
    deletePackage,
    addAddOn,
    updateAddOn,
    deleteAddOn,
  } = useCms();

  const [editingPkg, setEditingPkg] = useState<PackageItem | null>(null);
  const [isNewPkg, setIsNewPkg] = useState(false);

  const [editingAddon, setEditingAddon] = useState<AddOnItem | null>(null);
  const [isNewAddon, setIsNewAddon] = useState(false);
  const isId = lang === 'id';

  const savePkg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPkg) return;
    const clean: PackageItem = {
      ...editingPkg,
      priceIdr: Math.max(0, Number(editingPkg.priceIdr) || 0),
      priceUsd: Math.max(0, Number(editingPkg.priceUsd) || 0),
      name: {
        id: editingPkg.name.id.trim() || editingPkg.name.en.trim(),
        en: editingPkg.name.en.trim() || editingPkg.name.id.trim(),
      },
      features: editingPkg.features.filter((f) => f.id.trim() || f.en.trim()),
    };
    if (isNewPkg) {
      addPackage(clean);
      onToast(isId ? 'Paket baru ditambahkan.' : 'New package added.');
    } else {
      updatePackage(clean.id, clean);
      onToast(isId ? 'Paket harga diperbarui.' : 'Package updated.');
    }
    setEditingPkg(null);
  };

  const saveAddon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAddon) return;
    const clean: AddOnItem = {
      ...editingAddon,
      priceIdr: Math.max(0, Number(editingAddon.priceIdr) || 0),
      priceUsd: Math.max(0, Number(editingAddon.priceUsd) || 0),
    };
    if (isNewAddon) {
      addAddOn(clean);
      onToast(isId ? 'Layanan tambahan dibuat.' : 'Add-on created.');
    } else {
      updateAddOn(clean.id, clean);
      onToast(isId ? 'Layanan tambahan diperbarui.' : 'Add-on updated.');
    }
    setEditingAddon(null);
  };

  return (
    <div>
      <AdminSectionHeader
        title={isId ? 'Paket & Add-On' : 'Packages & Add-Ons'}
        subtitle={
          isId
            ? 'Atur seluruh paket produksi (IDR/USD), daftar fitur, serta layanan tambahan booking.'
            : 'Manage production tiers (IDR/USD), feature lists, and booking estimator add-ons.'
        }
        action={
          <button
            type="button"
            onClick={() => {
              setEditingPkg(emptyPackage(content.packages.length));
              setIsNewPkg(true);
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#D4A373] px-4 py-2 text-[12.5px] font-medium text-[#0B0B0D] hover:bg-[#E2B68A] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            {isId ? 'Tambah Paket' : 'Add Package'}
          </button>
        }
      />

      {/* Package Cards */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {content.packages.map((pkg) => (
          <div
            key={pkg.id}
            className={`flex flex-col justify-between rounded-2xl border p-5 ${
              pkg.popular
                ? 'border-[#D4A373]/60 bg-[#1A1612]'
                : 'border-white/[0.08] bg-[#121216]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between font-mono text-[10.5px]">
                <span className="text-[#D4A373]">{pkg.code}</span>
                {pkg.popular && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#D4A373]/20 px-2 py-0.5 text-[#E2B68A]">
                    <Star className="h-2.5 w-2.5 fill-current" /> Popular
                  </span>
                )}
              </div>
              <h3 className="mt-2 font-serif text-2xl text-[#F5F3EE]">{pkg.name[lang]}</h3>
              <p className="mt-1 font-mono text-[13px] text-[#E2B68A]">
                {formatPrice(pkg.priceIdr, pkg.priceUsd, 'IDR')} ·{' '}
                {formatPrice(pkg.priceIdr, pkg.priceUsd, 'USD')}
              </p>
              <p className="mt-2 text-[12.5px] text-[#9B9790]">{pkg.tagline[lang]}</p>
              <p className="mt-3 font-mono text-[11px] text-[#7D7A74]">
                {pkg.features.length} {isId ? 'fitur' : 'features'} · {pkg.turnaround[lang]}
              </p>
            </div>
            <div className="mt-5 flex items-center gap-2 border-t border-white/[0.07] pt-4">
              <button
                type="button"
                onClick={() => {
                  setEditingPkg({
                    ...pkg,
                    name: { ...pkg.name },
                    tier: { ...pkg.tier },
                    tagline: { ...pkg.tagline },
                    priceNote: { ...pkg.priceNote },
                    turnaround: { ...pkg.turnaround },
                    recommendedFor: { ...pkg.recommendedFor },
                    features: pkg.features.map((f) => ({ ...f })),
                  });
                  setIsNewPkg(false);
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-white/[0.14] py-2 text-[12px] text-[#F5F3EE] hover:border-[#D4A373] cursor-pointer"
              >
                <Pencil className="h-3 w-3" /> Edit
              </button>
              <button
                type="button"
                disabled={content.packages.length <= 1}
                onClick={() => {
                  onConfirm({
                    title: isId ? 'Hapus Paket Harga?' : 'Delete Package?',
                    message: isId
                      ? `Paket "${pkg.name[lang]}" akan dihapus dari halaman paket dan formulir booking.`
                      : `Package "${pkg.name[lang]}" will be removed from pricing and booking.`,
                    tone: 'danger',
                    confirmLabel: isId ? 'Ya, Hapus' : 'Yes, Delete',
                    onConfirm: () => {
                      deletePackage(pkg.id);
                      onToast(isId ? 'Paket berhasil dihapus.' : 'Package deleted.', 'success');
                    },
                  });
                }}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-red-500/30 text-red-300 disabled:opacity-30 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add-Ons Section */}
      <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#121216] p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <h3 className="font-serif text-2xl text-[#F5F3EE]">
              {isId ? 'Layanan Tambahan (Add-Ons)' : 'Optional Add-Ons'}
            </h3>
            <p className="text-[12.5px] text-[#9B9790]">
              {isId
                ? 'Muncul sebagai opsi centang di formulir estimasi booking.'
                : 'Displayed as optional checkboxes inside the booking estimator.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setEditingAddon({
                id: `addon-${Date.now()}`,
                name: { en: '', id: '' },
                priceIdr: 1500000,
                priceUsd: 95,
              });
              setIsNewAddon(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A373]/50 bg-[#D4A373]/10 px-3.5 py-2 text-[12px] text-[#E2B68A] hover:bg-[#D4A373]/20 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            {isId ? 'Tambah Add-On' : 'Add Add-On'}
          </button>
        </div>

        <div className="divide-y divide-white/[0.07]">
          {content.addOns.map((addon) => (
            <div
              key={addon.id}
              className="flex flex-col justify-between gap-2 py-3 sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-[14px] text-[#F5F3EE]">{addon.name[lang]}</p>
                <p className="font-mono text-[11.5px] text-[#E2B68A]">
                  Rp {addon.priceIdr.toLocaleString('id-ID')} · ${addon.priceUsd}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditingAddon({ ...addon, name: { ...addon.name } });
                    setIsNewAddon(false);
                  }}
                  className="rounded-full border border-white/[0.14] px-3 py-1 text-[11.5px] text-[#CFCBC3] hover:border-[#D4A373] cursor-pointer"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onConfirm({
                      title: isId ? 'Hapus Layanan Add-On?' : 'Delete Add-On?',
                      message: isId
                        ? `Layanan tambahan "${addon.name[lang]}" akan dihapus dari estimasi booking.`
                        : `Add-on "${addon.name[lang]}" will be removed from the booking estimator.`,
                      tone: 'danger',
                      confirmLabel: isId ? 'Ya, Hapus' : 'Yes, Delete',
                      onConfirm: () => {
                        deleteAddOn(addon.id);
                        onToast(isId ? 'Add-on dihapus.' : 'Add-on removed.', 'success');
                      },
                    });
                  }}
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-red-500/30 text-red-300 cursor-pointer"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Package Modal */}
      {editingPkg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setEditingPkg(null)}
        >
          <form
            onSubmit={savePkg}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#121216]"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
              <h3 className="font-serif text-2xl text-[#F5F3EE]">
                {isNewPkg ? (isId ? 'Tambah Paket' : 'New Package') : isId ? 'Edit Paket' : 'Edit Package'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingPkg(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.14] text-[#CFCBC3] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 space-y-4 overflow-y-auto p-6">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <AdminField label="Code">
                  <AdminInput
                    value={editingPkg.code}
                    onChange={(e) => setEditingPkg({ ...editingPkg, code: e.target.value })}
                  />
                </AdminField>
                <AdminField label={isId ? 'Kategori' : 'Category'}>
                  <AdminSelect
                    value={editingPkg.category}
                    onChange={(e) =>
                      setEditingPkg({
                        ...editingPkg,
                        category: e.target.value as 'photo' | 'video' | 'hybrid',
                      })
                    }
                  >
                    <option value="photo" className="bg-[#0B0B0D]">Photo</option>
                    <option value="video" className="bg-[#0B0B0D]">Video</option>
                    <option value="hybrid" className="bg-[#0B0B0D]">Hybrid</option>
                  </AdminSelect>
                </AdminField>
                <label className="flex items-center gap-2.5 self-end rounded-lg border border-white/[0.1] bg-[#0B0B0D] px-3.5 py-2.5 text-[13px] text-[#E2B68A] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editingPkg.popular)}
                    onChange={(e) => setEditingPkg({ ...editingPkg, popular: e.target.checked })}
                    className="accent-[#D4A373]"
                  />
                  {isId ? 'Tandai Paling Diminati' : 'Mark Most Requested'}
                </label>
              </div>
              <BilingualField
                label={isId ? 'Nama Paket' : 'Package Name'}
                value={editingPkg.name}
                onChange={(name) => setEditingPkg({ ...editingPkg, name })}
              />
              <BilingualField
                label={isId ? 'Label Tipe' : 'Tier Label'}
                value={editingPkg.tier}
                onChange={(tier) => setEditingPkg({ ...editingPkg, tier })}
              />
              <BilingualField
                label={isId ? 'Deskripsi Singkat' : 'Tagline'}
                value={editingPkg.tagline}
                onChange={(tagline) => setEditingPkg({ ...editingPkg, tagline })}
                multiline
                rows={2}
              />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <AdminField label="Harga (IDR)">
                  <AdminInput
                    type="number"
                    value={editingPkg.priceIdr}
                    onChange={(e) =>
                      setEditingPkg({ ...editingPkg, priceIdr: Number(e.target.value) })
                    }
                  />
                </AdminField>
                <AdminField label="Price (USD)">
                  <AdminInput
                    type="number"
                    value={editingPkg.priceUsd}
                    onChange={(e) =>
                      setEditingPkg({ ...editingPkg, priceUsd: Number(e.target.value) })
                    }
                  />
                </AdminField>
              </div>
              <BilingualField
                label={isId ? 'Catatan Durasi Harga' : 'Price Note'}
                value={editingPkg.priceNote}
                onChange={(priceNote) => setEditingPkg({ ...editingPkg, priceNote })}
              />
              <BilingualField
                label={isId ? 'Estimasi Pengerjaan' : 'Turnaround'}
                value={editingPkg.turnaround}
                onChange={(turnaround) => setEditingPkg({ ...editingPkg, turnaround })}
              />
              <BilingualField
                label={isId ? 'Cocok Untuk' : 'Ideal For'}
                value={editingPkg.recommendedFor}
                onChange={(recommendedFor) => setEditingPkg({ ...editingPkg, recommendedFor })}
              />

              <div className="rounded-xl border border-white/[0.07] bg-[#0F0F13] p-3.5">
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#D4A373]">
                    {isId ? 'Daftar Fitur' : 'Features'}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingPkg({
                        ...editingPkg,
                        features: [...editingPkg.features, { en: '', id: '' }],
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-white/[0.12] px-2.5 py-1 text-[11px] text-[#E2B68A] cursor-pointer"
                  >
                    <Plus className="h-3 w-3" /> {isId ? 'Tambah' : 'Add'}
                  </button>
                </div>
                <div className="space-y-2">
                  {editingPkg.features.map((f, idx) => (
                    <div key={idx} className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_auto]">
                      <AdminInput
                        placeholder="Indonesia"
                        value={f.id}
                        onChange={(e) => {
                          const next = editingPkg.features.map((it, i) =>
                            i === idx ? { ...it, id: e.target.value } : it,
                          );
                          setEditingPkg({ ...editingPkg, features: next });
                        }}
                      />
                      <AdminInput
                        placeholder="English"
                        value={f.en}
                        onChange={(e) => {
                          const next = editingPkg.features.map((it, i) =>
                            i === idx ? { ...it, en: e.target.value } : it,
                          );
                          setEditingPkg({ ...editingPkg, features: next });
                        }}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setEditingPkg({
                            ...editingPkg,
                            features: editingPkg.features.filter((_, i) => i !== idx),
                          })
                        }
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-red-500/30 text-red-300 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 border-t border-white/[0.08] px-6 py-4">
              <button
                type="button"
                onClick={() => setEditingPkg(null)}
                className="rounded-full border border-white/[0.14] px-5 py-2 text-[12.5px] text-[#CFCBC3] cursor-pointer"
              >
                {isId ? 'Batal' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#D4A373] px-5 py-2 text-[12.5px] font-medium text-[#0B0B0D] cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" />
                {isId ? 'Simpan Paket' : 'Save Package'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Add-On Modal */}
      {editingAddon && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setEditingAddon(null)}
        >
          <form
            onSubmit={saveAddon}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg space-y-4 rounded-2xl border border-white/[0.12] bg-[#121216] p-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl text-[#F5F3EE]">
                {isNewAddon ? (isId ? 'Add-On Baru' : 'New Add-On') : isId ? 'Edit Add-On' : 'Edit Add-On'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingAddon(null)}
                className="text-[#8F8B84] hover:text-[#F5F3EE] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <BilingualField
              label={isId ? 'Nama Add-On' : 'Add-On Name'}
              value={editingAddon.name}
              onChange={(name) => setEditingAddon({ ...editingAddon, name })}
            />
            <div className="grid grid-cols-2 gap-3">
              <AdminField label="Harga (IDR)">
                <AdminInput
                  type="number"
                  value={editingAddon.priceIdr}
                  onChange={(e) =>
                    setEditingAddon({ ...editingAddon, priceIdr: Number(e.target.value) })
                  }
                />
              </AdminField>
              <AdminField label="Price (USD)">
                <AdminInput
                  type="number"
                  value={editingAddon.priceUsd}
                  onChange={(e) =>
                    setEditingAddon({ ...editingAddon, priceUsd: Number(e.target.value) })
                  }
                />
              </AdminField>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingAddon(null)}
                className="rounded-full border border-white/[0.14] px-4 py-2 text-[12px] text-[#CFCBC3] cursor-pointer"
              >
                {isId ? 'Batal' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="rounded-full bg-[#D4A373] px-5 py-2 text-[12px] font-medium text-[#0B0B0D] cursor-pointer"
              >
                {isId ? 'Simpan' : 'Save'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
