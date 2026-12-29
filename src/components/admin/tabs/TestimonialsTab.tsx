import { useState } from 'react';
import { Pencil, Plus, Save, Trash2, X } from 'lucide-react';
import type { Lang, TestimonialItem } from '../../../types';
import { useCms } from '../../../context/CmsContext';
import {
  AdminField,
  AdminInput,
  AdminSectionHeader,
  BilingualField,
} from '../AdminShared';
import type { AlertTone, ConfirmDialogOptions } from '../../ConfirmDialog';

interface TestimonialsTabProps {
  lang: Lang;
  onToast: (msg: string, tone?: AlertTone) => void;
  onConfirm: (opts: ConfirmDialogOptions) => void;
}

export function TestimonialsTab({ lang, onToast, onConfirm }: TestimonialsTabProps) {
  const {
    content,
    addTestimonial,
    updateTestimonial,
    deleteTestimonial,
    updateGearList,
    updateMarqueeItems,
  } = useCms();

  const [editing, setEditing] = useState<TestimonialItem | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [newGear, setNewGear] = useState('');
  const [marqueeIdDraft, setMarqueeIdDraft] = useState(content.marqueeItems.id.join('\n'));
  const [marqueeEnDraft, setMarqueeEnDraft] = useState(content.marqueeItems.en.join('\n'));
  const isId = lang === 'id';

  const saveTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (isNew) {
      addTestimonial(editing);
      onToast(isId ? 'Testimoni ditambahkan.' : 'Testimonial added.');
    } else {
      updateTestimonial(editing.id, editing);
      onToast(isId ? 'Testimoni diperbarui.' : 'Testimonial updated.');
    }
    setEditing(null);
  };

  const handleAddGear = () => {
    const val = newGear.trim();
    if (!val) return;
    updateGearList([...content.gearList, val]);
    setNewGear('');
    onToast(isId ? 'Alat ditambahkan.' : 'Gear added.');
  };

  const saveMarquee = () => {
    updateMarqueeItems({
      id: marqueeIdDraft
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      en: marqueeEnDraft
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    });
    onToast(isId ? 'Teks marquee diperbarui.' : 'Marquee text updated.');
  };

  return (
    <div className="space-y-10">
      <div>
        <AdminSectionHeader
          title={isId ? 'Testimoni, Gear & Marquee' : 'Testimonials, Gear & Marquee'}
          subtitle={
            isId
              ? 'Kelola ulasan klien, daftar perangkat kamera, dan teks berjalan di bawah hero.'
              : 'Manage client quotes, flight-case equipment list, and hero marquee ticker.'
          }
          action={
            <button
              type="button"
              onClick={() => {
                setEditing({
                  id: `t-${Date.now()}`,
                  quote: { en: '', id: '' },
                  author: '',
                  role: { en: '', id: '' },
                  project: '',
                });
                setIsNew(true);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#D4A373] px-4 py-2 text-[12.5px] font-medium text-[#0B0B0D] cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              {isId ? 'Tambah Testimoni' : 'Add Testimonial'}
            </button>
          }
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {content.testimonials.map((t) => (
            <div
              key={t.id}
              className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121216] p-5"
            >
              <div>
                <p className="font-serif text-lg italic leading-relaxed text-[#E9E6E0]">
                  “{t.quote[lang]}”
                </p>
                <p className="mt-4 text-[13.5px] font-medium text-[#F5F3EE]">{t.author}</p>
                <p className="font-mono text-[11px] text-[#8F8B84]">{t.role[lang]}</p>
              </div>
              <div className="mt-5 flex items-center gap-2 border-t border-white/[0.07] pt-3.5">
                <button
                  type="button"
                  onClick={() => {
                    setEditing({
                      ...t,
                      quote: { ...t.quote },
                      role: { ...t.role },
                    });
                    setIsNew(false);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-white/[0.14] py-1.5 text-[12px] text-[#F5F3EE] hover:border-[#D4A373] cursor-pointer"
                >
                  <Pencil className="h-3 w-3" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onConfirm({
                      title: isId ? 'Hapus Testimoni?' : 'Delete Testimonial?',
                      message: isId
                        ? `Testimoni dari "${t.author}" akan dihapus dari website.`
                        : `Testimonial by "${t.author}" will be removed.`,
                      tone: 'danger',
                      confirmLabel: isId ? 'Ya, Hapus' : 'Yes, Delete',
                      onConfirm: () => {
                        deleteTestimonial(t.id);
                        onToast(isId ? 'Testimoni dihapus.' : 'Testimonial deleted.', 'success');
                      },
                    });
                  }}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-red-500/30 text-red-300 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gear List */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#121216] p-6">
        <h3 className="font-serif text-2xl text-[#F5F3EE]">
          {isId ? 'Daftar Perangkat (Gear Inventory)' : 'Gear Inventory'}
        </h3>
        <p className="mt-1 text-[12.5px] text-[#9B9790]">
          {isId
            ? 'Tampil sebagai badge pada bagian Tentang Studio.'
            : 'Displayed as tags inside the About Studio section.'}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {content.gearList.map((gear, idx) => (
            <span
              key={`${gear}-${idx}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#0B0B0D] px-3.5 py-1.5 font-mono text-[12px] text-[#E5E2DC]"
            >
              {gear}
              <button
                type="button"
                aria-label={`Remove ${gear}`}
                onClick={() => updateGearList(content.gearList.filter((_, i) => i !== idx))}
                className="text-[#8F8B84] hover:text-red-300 cursor-pointer"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>

        <div className="mt-4 flex gap-2 max-w-md">
          <AdminInput
            value={newGear}
            onChange={(e) => setNewGear(e.target.value)}
            placeholder={isId ? 'cth. Canon R5 Mark II' : 'e.g. Canon R5 Mark II'}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddGear();
              }
            }}
          />
          <button
            type="button"
            onClick={handleAddGear}
            className="shrink-0 rounded-full bg-[#D4A373] px-4 py-2 text-[12.5px] font-medium text-[#0B0B0D] cursor-pointer"
          >
            {isId ? 'Tambah' : 'Add'}
          </button>
        </div>
      </div>

      {/* Marquee Editor */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#121216] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-serif text-2xl text-[#F5F3EE]">
              {isId ? 'Teks Berjalan (Marquee)' : 'Marquee Capability Ticker'}
            </h3>
            <p className="mt-1 text-[12.5px] text-[#9B9790]">
              {isId ? 'Satu baris untuk setiap item.' : 'One item per line.'}
            </p>
          </div>
          <button
            type="button"
            onClick={saveMarquee}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#D4A373] px-4 py-2 text-[12px] font-medium text-[#0B0B0D] cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" /> {isId ? 'Simpan Marquee' : 'Save Marquee'}
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <AdminField label="Bahasa Indonesia (ID)">
            <textarea
              rows={6}
              value={marqueeIdDraft}
              onChange={(e) => setMarqueeIdDraft(e.target.value)}
              className="w-full rounded-lg border border-white/[0.1] bg-[#0B0B0D] px-3.5 py-2.5 text-[13px] text-[#F5F3EE] outline-none focus:border-[#D4A373]"
            />
          </AdminField>
          <AdminField label="English (EN)">
            <textarea
              rows={6}
              value={marqueeEnDraft}
              onChange={(e) => setMarqueeEnDraft(e.target.value)}
              className="w-full rounded-lg border border-white/[0.1] bg-[#0B0B0D] px-3.5 py-2.5 text-[13px] text-[#F5F3EE] outline-none focus:border-[#D4A373]"
            />
          </AdminField>
        </div>
      </div>

      {/* Testimonial Modal */}
      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setEditing(null)}
        >
          <form
            onSubmit={saveTestimonial}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl space-y-4 rounded-2xl border border-white/[0.12] bg-[#121216] p-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl text-[#F5F3EE]">
                {isNew
                  ? isId
                    ? 'Tambah Testimoni'
                    : 'Add Testimonial'
                  : isId
                  ? 'Edit Testimoni'
                  : 'Edit Testimonial'}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="text-[#8F8B84] hover:text-[#F5F3EE] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <BilingualField
              label={isId ? 'Kutipan Ulasan' : 'Quote'}
              value={editing.quote}
              onChange={(quote) => setEditing({ ...editing, quote })}
              multiline
              rows={3}
            />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <AdminField label={isId ? 'Nama Klien' : 'Client Name'}>
                <AdminInput
                  value={editing.author}
                  onChange={(e) => setEditing({ ...editing, author: e.target.value })}
                />
              </AdminField>
              <AdminField label={isId ? 'Nama Proyek' : 'Project'}>
                <AdminInput
                  value={editing.project}
                  onChange={(e) => setEditing({ ...editing, project: e.target.value })}
                />
              </AdminField>
            </div>
            <BilingualField
              label={isId ? 'Peran / Lokasi Klien' : 'Role / Location'}
              value={editing.role}
              onChange={(role) => setEditing({ ...editing, role })}
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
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
