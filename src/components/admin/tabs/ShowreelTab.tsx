import { useState } from 'react';
import { ArrowDown, ArrowUp, Pencil, Plus, Save, Trash2, X } from 'lucide-react';
import type { Lang, ShowreelChapter } from '../../../types';
import { useCms } from '../../../context/CmsContext';
import {
  AdminField,
  AdminInput,
  AdminSectionHeader,
  BilingualField,
  ImagePickerField,
} from '../AdminShared';
import type { AlertTone, ConfirmDialogOptions } from '../../ConfirmDialog';

interface ShowreelTabProps {
  lang: Lang;
  onToast: (msg: string, tone?: AlertTone) => void;
  onConfirm: (opts: ConfirmDialogOptions) => void;
}

function emptyChapter(idx: number): ShowreelChapter {
  return {
    id: `ch-${Date.now()}`,
    timeLabel: `00:${String(idx * 6).padStart(2, '0')}`,
    durationSec: 6,
    title: { en: '', id: '' },
    client: '',
    location: 'Bandung',
    category: { en: 'Cinema Film', id: 'Film Sinema' },
    image: '',
    cameraSpec: 'FX6 · 35mm · 24fps',
  };
}

export function ShowreelTab({ lang, onToast, onConfirm }: ShowreelTabProps) {
  const {
    content,
    updateSettings,
    addShowreelChapter,
    updateShowreelChapter,
    deleteShowreelChapter,
    moveShowreelChapter,
  } = useCms();

  const [editing, setEditing] = useState<ShowreelChapter | null>(null);
  const [isNew, setIsNew] = useState(false);
  const isId = lang === 'id';
  const s = content.settings;

  const handleSaveChapter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const clean: ShowreelChapter = {
      ...editing,
      durationSec: Math.max(2, Number(editing.durationSec) || 6),
      title: {
        id: editing.title.id.trim() || editing.title.en.trim(),
        en: editing.title.en.trim() || editing.title.id.trim(),
      },
    };
    if (isNew) {
      addShowreelChapter(clean);
      onToast(isId ? 'Bab showreel ditambahkan.' : 'Showreel chapter added.');
    } else {
      updateShowreelChapter(clean.id, clean);
      onToast(isId ? 'Bab showreel diperbarui.' : 'Showreel chapter updated.');
    }
    setEditing(null);
  };

  return (
    <div>
      <AdminSectionHeader
        title={isId ? 'Kelola Showreel' : 'Showreel Manager'}
        subtitle={
          isId
            ? 'Atur judul utama bagian showreel serta setiap bab adegan pemutar sinema.'
            : 'Edit the showreel section copy and manage each cinema player chapter.'
        }
        action={
          <button
            type="button"
            onClick={() => {
              setEditing(emptyChapter(content.showreelChapters.length));
              setIsNew(true);
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#D4A373] px-4 py-2 text-[12.5px] font-medium text-[#0B0B0D] hover:bg-[#E2B68A] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            {isId ? 'Tambah Adegan' : 'Add Chapter'}
          </button>
        }
      />

      {/* Global Showreel Copy */}
      <div className="mb-8 space-y-4 rounded-2xl border border-white/[0.08] bg-[#121216] p-5">
        <h3 className="font-serif text-xl text-[#F5F3EE]">
          {isId ? 'Teks Header Showreel' : 'Showreel Section Copy'}
        </h3>
        <BilingualField
          label={isId ? 'Judul Showreel' : 'Showreel Title'}
          value={s.showreelTitle}
          onChange={(showreelTitle) => updateSettings({ showreelTitle })}
        />
        <BilingualField
          label={isId ? 'Deskripsi Showreel' : 'Showreel Subtitle'}
          value={s.showreelSubtitle}
          onChange={(showreelSubtitle) => updateSettings({ showreelSubtitle })}
          multiline
          rows={2}
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <BilingualField
            label={isId ? 'Label Durasi' : 'Runtime Badge'}
            value={s.showreelRuntime}
            onChange={(showreelRuntime) => updateSettings({ showreelRuntime })}
          />
          <BilingualField
            label={isId ? 'Badge Format' : 'Format Badge'}
            value={s.showreelBadge}
            onChange={(showreelBadge) => updateSettings({ showreelBadge })}
          />
        </div>
      </div>

      {/* Chapters List */}
      <div className="space-y-3">
        {content.showreelChapters.map((ch, idx) => (
          <div
            key={ch.id}
            className="flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-[#121216] p-4 sm:flex-row sm:items-center"
          >
            <div className="relative h-20 w-full shrink-0 overflow-hidden rounded-xl border border-white/[0.08] sm:w-32">
              {ch.image && (
                <img src={ch.image} alt={ch.title[lang]} className="h-full w-full object-cover" />
              )}
              <span className="absolute bottom-1.5 left-1.5 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[9.5px] text-[#E2B68A]">
                {ch.timeLabel} · {ch.durationSec}s
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-serif text-xl text-[#F5F3EE]">{ch.title[lang]}</p>
              <p className="text-[12.5px] text-[#9B9790]">
                {ch.category[lang]} · {ch.client} — {ch.location}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-[#7D7A74]">{ch.cameraSpec}</p>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => moveShowreelChapter(ch.id, -1)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.1] text-[#A3A09A] disabled:opacity-30 cursor-pointer"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                disabled={idx === content.showreelChapters.length - 1}
                onClick={() => moveShowreelChapter(ch.id, 1)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.1] text-[#A3A09A] disabled:opacity-30 cursor-pointer"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditing({
                    ...ch,
                    title: { ...ch.title },
                    category: { ...ch.category },
                  });
                  setIsNew(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] px-3 py-1.5 text-[12px] text-[#F5F3EE] hover:border-[#D4A373] cursor-pointer"
              >
                <Pencil className="h-3 w-3" /> Edit
              </button>
              <button
                type="button"
                disabled={content.showreelChapters.length <= 1}
                onClick={() => {
                  onConfirm({
                    title: isId ? 'Hapus Bab Showreel?' : 'Delete Showreel Chapter?',
                    message: isId
                      ? `Adegan "${ch.title[lang]}" akan dihapus dari pemutar showreel.`
                      : `Chapter "${ch.title[lang]}" will be removed from the showreel.`,
                    tone: 'danger',
                    confirmLabel: isId ? 'Ya, Hapus' : 'Yes, Delete',
                    onConfirm: () => {
                      deleteShowreelChapter(ch.id);
                      onToast(isId ? 'Bab showreel dihapus.' : 'Chapter removed.', 'success');
                    },
                  });
                }}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-red-500/30 text-red-300 disabled:opacity-30 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Chapter Editor Modal */}
      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setEditing(null)}
        >
          <form
            onSubmit={handleSaveChapter}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#121216]"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
              <h3 className="font-serif text-2xl text-[#F5F3EE]">
                {isNew
                  ? isId
                    ? 'Tambah Bab Showreel'
                    : 'Add Showreel Chapter'
                  : isId
                  ? 'Edit Bab Showreel'
                  : 'Edit Showreel Chapter'}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.14] text-[#CFCBC3] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 space-y-4 overflow-y-auto p-6">
              <ImagePickerField
                label={isId ? 'Frame Gambar Adegan' : 'Chapter Frame Image'}
                value={editing.image}
                onChange={(image) => setEditing({ ...editing, image })}
                lang={lang}
              />
              <BilingualField
                label={isId ? 'Judul Adegan' : 'Chapter Title'}
                value={editing.title}
                onChange={(title) => setEditing({ ...editing, title })}
              />
              <BilingualField
                label={isId ? 'Kategori' : 'Category'}
                value={editing.category}
                onChange={(category) => setEditing({ ...editing, category })}
              />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <AdminField label={isId ? 'Klien' : 'Client'}>
                  <AdminInput
                    value={editing.client}
                    onChange={(e) => setEditing({ ...editing, client: e.target.value })}
                  />
                </AdminField>
                <AdminField label={isId ? 'Lokasi' : 'Location'}>
                  <AdminInput
                    value={editing.location}
                    onChange={(e) => setEditing({ ...editing, location: e.target.value })}
                  />
                </AdminField>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <AdminField label={isId ? 'Time Label' : 'Time Label'}>
                  <AdminInput
                    value={editing.timeLabel}
                    onChange={(e) => setEditing({ ...editing, timeLabel: e.target.value })}
                    placeholder="00:06"
                  />
                </AdminField>
                <AdminField label={isId ? 'Durasi (detik)' : 'Duration (sec)'}>
                  <AdminInput
                    type="number"
                    min={2}
                    max={60}
                    value={editing.durationSec}
                    onChange={(e) =>
                      setEditing({ ...editing, durationSec: Number(e.target.value) })
                    }
                  />
                </AdminField>
                <AdminField label={isId ? 'Spesifikasi Kamera' : 'Camera Spec'}>
                  <AdminInput
                    value={editing.cameraSpec}
                    onChange={(e) => setEditing({ ...editing, cameraSpec: e.target.value })}
                  />
                </AdminField>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 border-t border-white/[0.08] px-6 py-4">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-full border border-white/[0.14] px-5 py-2 text-[12.5px] text-[#CFCBC3] cursor-pointer"
              >
                {isId ? 'Batal' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#D4A373] px-5 py-2 text-[12.5px] font-medium text-[#0B0B0D] cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" />
                {isId ? 'Simpan' : 'Save'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
