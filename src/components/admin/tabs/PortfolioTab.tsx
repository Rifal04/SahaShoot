import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Camera,
  Film,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import type { Lang, LocalizedText, MediaType, PortfolioCategory, PortfolioItem } from '../../../types';
import { CATEGORY_LABELS } from '../../../data/content';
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

interface PortfolioTabProps {
  lang: Lang;
  onToast: (msg: string, tone?: AlertTone) => void;
  onConfirm: (opts: ConfirmDialogOptions) => void;
}

const EDIT_CATEGORIES: Exclude<PortfolioCategory, 'all'>[] = [
  'wedding',
  'commercial',
  'portrait',
  'event',
  'architecture',
  'editorial',
];

function emptyPortfolio(): PortfolioItem {
  return {
    id: `proj-${Date.now()}`,
    index: '01',
    title: { en: '', id: '' },
    client: '',
    location: 'Bandung',
    year: String(new Date().getFullYear()),
    category: 'editorial',
    mediaType: 'photo',
    aspect: 'landscape',
    image: '',
    duration: '',
    camera: 'Sony A7R V',
    lens: 'FE 50mm f/1.2 GM',
    settings: 'f/2.0 · 1/250s · ISO 100',
    story: { en: '', id: '' },
    deliverables: [{ en: 'High-Res Edited Gallery', id: 'Galeri Foto Resolusi Tinggi' }],
    tags: ['Editorial'],
  };
}

export function PortfolioTab({ lang, onToast, onConfirm }: PortfolioTabProps) {
  const {
    content,
    addPortfolioItem,
    updatePortfolioItem,
    deletePortfolioItem,
    movePortfolioItem,
  } = useCms();

  const [editing, setEditing] = useState<PortfolioItem | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [tagsDraft, setTagsDraft] = useState('');
  const isId = lang === 'id';

  const openNew = () => {
    const fresh = emptyPortfolio();
    setEditing(fresh);
    setTagsDraft(fresh.tags.join(', '));
    setIsNew(true);
  };

  const openEdit = (item: PortfolioItem) => {
    setEditing({
      ...item,
      title: { ...item.title },
      story: { ...item.story },
      deliverables: item.deliverables.map((d) => ({ ...d })),
      tags: [...item.tags],
    });
    setTagsDraft(item.tags.join(', '));
    setIsNew(false);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (!editing.title.id.trim() && !editing.title.en.trim()) {
      onToast(isId ? 'Isi minimal satu judul proyek.' : 'Please enter a project title.');
      return;
    }
    const clean: PortfolioItem = {
      ...editing,
      title: {
        id: editing.title.id.trim() || editing.title.en.trim(),
        en: editing.title.en.trim() || editing.title.id.trim(),
      },
      story: {
        id: editing.story.id.trim() || editing.story.en.trim(),
        en: editing.story.en.trim() || editing.story.id.trim(),
      },
      tags: tagsDraft
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      deliverables: editing.deliverables.filter((d) => d.en.trim() || d.id.trim()),
    };

    if (isNew) {
      addPortfolioItem(clean);
      onToast(isId ? 'Karya baru ditambahkan ke portofolio.' : 'New project added to portfolio.');
    } else {
      updatePortfolioItem(clean.id, clean);
      onToast(isId ? 'Perubahan karya disimpan.' : 'Project updated.');
    }
    setEditing(null);
  };

  const updateDeliverable = (idx: number, patch: Partial<LocalizedText>) => {
    if (!editing) return;
    const copy = editing.deliverables.map((d, i) => (i === idx ? { ...d, ...patch } : d));
    setEditing({ ...editing, deliverables: copy });
  };

  return (
    <div>
      <AdminSectionHeader
        title={isId ? 'Kelola Portofolio' : 'Portfolio Manager'}
        subtitle={
          isId
            ? 'Tambah, edit, urutkan, atau hapus karya foto & video yang tampil di website.'
            : 'Add, edit, reorder, or remove photo & video works shown on the site.'
        }
        action={
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center gap-2 rounded-full bg-[#D4A373] px-4 py-2 text-[12.5px] font-medium text-[#0B0B0D] hover:bg-[#E2B68A] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            {isId ? 'Tambah Karya' : 'Add Project'}
          </button>
        }
      />

      {/* Portfolio Items List */}
      <div className="space-y-3">
        {content.portfolio.map((item, idx) => (
          <div
            key={item.id}
            className="flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-[#121216] p-4 transition-colors hover:border-white/[0.16] sm:flex-row sm:items-center"
          >
            <div className="relative h-24 w-full shrink-0 overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B0B0D] sm:h-20 sm:w-32">
              {item.image ? (
                <img src={item.image} alt={item.title[lang]} className="h-full w-full object-cover" />
              ) : null}
              <span className="absolute top-1.5 left-1.5 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[9.5px] text-[#E2B68A]">
                {item.index}
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-serif text-xl text-[#F5F3EE]">{item.title[lang]}</h3>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/[0.1] px-2 py-0.5 font-mono text-[10px] text-[#CFCBC3]">
                  {item.mediaType === 'video' ? (
                    <Film className="h-2.5 w-2.5 text-[#D4A373]" />
                  ) : (
                    <Camera className="h-2.5 w-2.5 text-[#D4A373]" />
                  )}
                  {item.mediaType === 'video' ? `Video ${item.duration ?? ''}` : 'Photo'}
                </span>
                <span className="rounded-full border border-[#D4A373]/30 bg-[#D4A373]/10 px-2 py-0.5 font-mono text-[10px] text-[#E2B68A]">
                  {CATEGORY_LABELS[item.category][lang]}
                </span>
              </div>
              <p className="mt-1 text-[12.5px] text-[#9B9790]">
                {item.client} · {item.location} · {item.year} —{' '}
                <span className="font-mono text-[11px] text-[#7D7A74]">{item.camera}</span>
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => movePortfolioItem(item.id, -1)}
                aria-label="Move up"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.1] text-[#A3A09A] hover:border-[#D4A373] hover:text-[#F5F3EE] disabled:opacity-30 cursor-pointer"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                disabled={idx === content.portfolio.length - 1}
                onClick={() => movePortfolioItem(item.id, 1)}
                aria-label="Move down"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.1] text-[#A3A09A] hover:border-[#D4A373] hover:text-[#F5F3EE] disabled:opacity-30 cursor-pointer"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => openEdit(item)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] px-3 py-1.5 text-[12px] text-[#F5F3EE] hover:border-[#D4A373] hover:text-[#E2B68A] cursor-pointer"
              >
                <Pencil className="h-3 w-3" />
                {isId ? 'Edit' : 'Edit'}
              </button>
              <button
                type="button"
                onClick={() => {
                  onConfirm({
                    title: isId ? 'Hapus Karya Portofolio?' : 'Delete Portfolio Project?',
                    message: isId
                      ? `Karya "${item.title[lang]}" akan dihapus dari portofolio website dan Google Sheets.`
                      : `"${item.title[lang]}" will be removed from the portfolio.`,
                    tone: 'danger',
                    confirmLabel: isId ? 'Ya, Hapus' : 'Yes, Delete',
                    onConfirm: () => {
                      deletePortfolioItem(item.id);
                      onToast(isId ? 'Karya berhasil dihapus.' : 'Project deleted.', 'success');
                    },
                  });
                }}
                aria-label="Delete project"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-red-500/30 text-red-300 hover:bg-red-500/10 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Editor */}
      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setEditing(null)}
        >
          <form
            onSubmit={handleSave}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#121216] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
              <h3 className="font-serif text-2xl text-[#F5F3EE]">
                {isNew
                  ? isId
                    ? 'Tambah Karya Baru'
                    : 'Add New Project'
                  : isId
                  ? 'Edit Karya Portofolio'
                  : 'Edit Portfolio Project'}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.14] text-[#CFCBC3] hover:text-[#F5F3EE] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-6">
              <ImagePickerField
                label={isId ? 'Gambar Utama / Thumbnail' : 'Cover Image / Thumbnail'}
                value={editing.image}
                onChange={(image) => setEditing({ ...editing, image })}
                lang={lang}
              />

              <BilingualField
                label={isId ? 'Judul Karya' : 'Project Title'}
                value={editing.title}
                onChange={(title) => setEditing({ ...editing, title })}
              />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <AdminField label={isId ? 'Klien' : 'Client'}>
                  <AdminInput
                    value={editing.client}
                    onChange={(e) => setEditing({ ...editing, client: e.target.value })}
                    placeholder="Private Commission"
                  />
                </AdminField>
                <AdminField label={isId ? 'Lokasi' : 'Location'}>
                  <AdminInput
                    value={editing.location}
                    onChange={(e) => setEditing({ ...editing, location: e.target.value })}
                  />
                </AdminField>
                <AdminField label={isId ? 'Tahun' : 'Year'}>
                  <AdminInput
                    value={editing.year}
                    onChange={(e) => setEditing({ ...editing, year: e.target.value })}
                  />
                </AdminField>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <AdminField label={isId ? 'Kategori' : 'Category'}>
                  <AdminSelect
                    value={editing.category}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        category: e.target.value as Exclude<PortfolioCategory, 'all'>,
                      })
                    }
                  >
                    {EDIT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat} className="bg-[#0B0B0D]">
                        {CATEGORY_LABELS[cat][lang]}
                      </option>
                    ))}
                  </AdminSelect>
                </AdminField>
                <AdminField label={isId ? 'Format Media' : 'Media Type'}>
                  <AdminSelect
                    value={editing.mediaType}
                    onChange={(e) =>
                      setEditing({ ...editing, mediaType: e.target.value as MediaType })
                    }
                  >
                    <option value="photo" className="bg-[#0B0B0D]">
                      Photography
                    </option>
                    <option value="video" className="bg-[#0B0B0D]">
                      Videography
                    </option>
                  </AdminSelect>
                </AdminField>
                <AdminField label={isId ? 'Durasi (jika video)' : 'Duration (video)'}>
                  <AdminInput
                    value={editing.duration ?? ''}
                    onChange={(e) => setEditing({ ...editing, duration: e.target.value })}
                    placeholder="03:45"
                  />
                </AdminField>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <AdminField label={isId ? 'Kamera' : 'Camera'}>
                  <AdminInput
                    value={editing.camera}
                    onChange={(e) => setEditing({ ...editing, camera: e.target.value })}
                  />
                </AdminField>
                <AdminField label={isId ? 'Lensa' : 'Lens'}>
                  <AdminInput
                    value={editing.lens}
                    onChange={(e) => setEditing({ ...editing, lens: e.target.value })}
                  />
                </AdminField>
                <AdminField label={isId ? 'Pengaturan Eksposur' : 'Settings'}>
                  <AdminInput
                    value={editing.settings}
                    onChange={(e) => setEditing({ ...editing, settings: e.target.value })}
                  />
                </AdminField>
              </div>

              <BilingualField
                label={isId ? 'Cerita / Catatan Cahaya' : 'Story / Lighting Notes'}
                value={editing.story}
                onChange={(story) => setEditing({ ...editing, story })}
                multiline
                rows={3}
              />

              <AdminField
                label={isId ? 'Tag (pisahkan dengan koma)' : 'Tags (comma-separated)'}
              >
                <AdminInput
                  value={tagsDraft}
                  onChange={(e) => setTagsDraft(e.target.value)}
                  placeholder="Wedding, Intimate, Editorial"
                />
              </AdminField>

              <div className="rounded-xl border border-white/[0.07] bg-[#0F0F13] p-3.5">
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#D4A373]">
                    {isId ? 'Daftar Hasil Akhir (Deliverables)' : 'Deliverables'}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setEditing({
                        ...editing,
                        deliverables: [...editing.deliverables, { en: '', id: '' }],
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-white/[0.12] px-2.5 py-1 text-[11px] text-[#E2B68A] hover:border-[#D4A373] cursor-pointer"
                  >
                    <Plus className="h-3 w-3" /> {isId ? 'Tambah' : 'Add'}
                  </button>
                </div>
                <div className="space-y-2">
                  {editing.deliverables.map((del, idx) => (
                    <div key={idx} className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_auto]">
                      <AdminInput
                        placeholder="Indonesia"
                        value={del.id}
                        onChange={(e) => updateDeliverable(idx, { id: e.target.value })}
                      />
                      <AdminInput
                        placeholder="English"
                        value={del.en}
                        onChange={(e) => updateDeliverable(idx, { en: e.target.value })}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setEditing({
                            ...editing,
                            deliverables: editing.deliverables.filter((_, i) => i !== idx),
                          })
                        }
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-red-500/30 text-red-300 hover:bg-red-500/10 cursor-pointer"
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
                onClick={() => setEditing(null)}
                className="rounded-full border border-white/[0.14] px-5 py-2 text-[12.5px] text-[#CFCBC3] cursor-pointer"
              >
                {isId ? 'Batal' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#D4A373] px-5 py-2 text-[12.5px] font-medium text-[#0B0B0D] hover:bg-[#E2B68A] cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" />
                {isId ? 'Simpan Karya' : 'Save Project'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
