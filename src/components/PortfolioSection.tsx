import { useMemo, useState } from 'react';
import { ArrowUpRight, Camera, Film, Play } from 'lucide-react';
import type { Lang, MediaType, PortfolioCategory, PortfolioItem } from '../types';
import { CATEGORY_LABELS, UI_COPY } from '../data/content';
import { useCms } from '../context/CmsContext';

interface PortfolioSectionProps {
  lang: Lang;
  onSelectProject: (item: PortfolioItem) => void;
}

const CATEGORIES: PortfolioCategory[] = [
  'all',
  'wedding',
  'commercial',
  'portrait',
  'event',
  'architecture',
  'editorial',
];

export function PortfolioSection({ lang, onSelectProject }: PortfolioSectionProps) {
  const [category, setCategory] = useState<PortfolioCategory>('all');
  const [mediaFilter, setMediaFilter] = useState<'all' | MediaType>('all');
  const { content } = useCms();
  const t = UI_COPY[lang].portfolio;

  const filtered = useMemo(() => {
    return content.portfolio.filter((item) => {
      const catOk = category === 'all' || item.category === category;
      const mediaOk = mediaFilter === 'all' || item.mediaType === mediaFilter;
      return catOk && mediaOk;
    });
  }, [category, mediaFilter, content.portfolio]);

  return (
    <section id="work" className="relative bg-[#0B0B0D] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#D4A373]">
              {t.eyebrow}
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,4.5vw,3.6rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[#F5F3EE]">
              {t.title}
            </h2>
            <p className="mt-4 text-[15px] font-light leading-[1.7] text-[#A3A09A]">
              {t.subtitle}
            </p>
          </div>

          {/* Media Type Switch (Photo vs Video) */}
          <div
            className="inline-flex w-fit items-center rounded-full border border-white/[0.1] bg-[#121216] p-1"
            role="group"
            aria-label="Filter by media type"
          >
            {(
              [
                { key: 'all', label: t.typeAll, icon: null },
                { key: 'photo', label: t.typePhoto, icon: Camera },
                { key: 'video', label: t.typeVideo, icon: Film },
              ] as const
            ).map(({ key, label, icon: Icon }) => {
              const active = mediaFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setMediaFilter(key)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-medium transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-[#D4A373] text-[#0B0B0D]'
                      : 'text-[#A3A09A] hover:text-[#F5F3EE]'
                  }`}
                >
                  {Icon && <Icon className="h-3.5 w-3.5" />}
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-white/[0.08] py-4">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Portfolio categories">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-[12.5px] transition-all duration-200 cursor-pointer ${
                    active
                      ? 'border border-[#D4A373]/70 bg-[#D4A373]/12 text-[#E2B68A]'
                      : 'border border-transparent text-[#A3A09A] hover:border-white/[0.1] hover:text-[#F5F3EE]'
                  }`}
                >
                  {CATEGORY_LABELS[cat][lang]}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[11px] tracking-[0.06em] text-[#7D7A74]">
            {t.showingCount(filtered.length)}
          </span>
        </div>

        {/* Gallery Grid */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <p className="font-serif text-2xl text-[#A3A09A]">{t.empty}</p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setMediaFilter('all');
              }}
              className="mt-5 rounded-full border border-[#D4A373]/50 px-5 py-2 text-xs text-[#D4A373] transition-colors hover:bg-[#D4A373]/10 cursor-pointer"
            >
              {CATEGORY_LABELS.all[lang]}
            </button>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => {
              const spanWide =
                category === 'all' &&
                mediaFilter === 'all' &&
                (idx === 0 || idx === 4);

              return (
                <article
                  key={item.id}
                  className={`group flex flex-col ${
                    spanWide ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  {/* Visual Frame */}
                  <button
                    type="button"
                    onClick={() => onSelectProject(item)}
                    className={`relative w-full overflow-hidden rounded-lg border border-white/[0.07] bg-[#141418] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A373] cursor-pointer ${
                      spanWide ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title[lang]}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-all duration-700 ease-out brightness-[0.9] contrast-[1.04] saturate-[0.88] group-hover:scale-[1.045] group-hover:brightness-100 group-hover:saturate-100"
                    />

                    {/* Subtle dark bottom gradient */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/80 via-transparent to-[#0B0B0D]/20 opacity-75 transition-opacity duration-500 group-hover:opacity-90" />

                    {/* Top badges: frame index + media indicator */}
                    <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                      <span className="rounded-full border border-white/15 bg-[#0B0B0D]/60 px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] text-[#E5E2DC] backdrop-blur-md">
                        {item.index} · {CATEGORY_LABELS[item.category][lang]}
                      </span>

                      {item.mediaType === 'video' ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A373]/40 bg-[#0B0B0D]/75 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-[#E2B68A] backdrop-blur-md">
                          <Play className="h-2.5 w-2.5 fill-current" />
                          {item.duration}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#0B0B0D]/60 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-[#CFCBC3] backdrop-blur-md">
                          <Camera className="h-2.5 w-2.5" />
                          RAW
                        </span>
                      )}
                    </div>

                    {/* Hover play circle for videos */}
                    {item.mediaType === 'video' && (
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#F5F3EE]/40 bg-[#0B0B0D]/55 text-[#F5F3EE] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#D4A373] group-hover:bg-[#D4A373] group-hover:text-[#0B0B0D]">
                          <Play className="h-5 w-5 fill-current translate-x-[1px]" />
                        </span>
                      </div>
                    )}

                    {/* Bottom EXIF bar revealed gently on hover */}
                    <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
                      <span className="font-mono text-[10.5px] tracking-[0.04em] text-[#D8D4CC] opacity-85 transition-opacity group-hover:opacity-100">
                        {item.camera} · {item.lens}
                      </span>
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#0B0B0D]/65 text-[#F5F3EE] opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100 group-hover:border-[#D4A373] group-hover:text-[#D4A373]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </button>

                  {/* Caption Below Frame */}
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-[23px] font-normal leading-snug text-[#F5F3EE] transition-colors group-hover:text-[#E2B68A]">
                        <button
                          type="button"
                          onClick={() => onSelectProject(item)}
                          className="text-left cursor-pointer focus:outline-none"
                        >
                          {item.title[lang]}
                        </button>
                      </h3>
                      <p className="mt-1 text-[13px] text-[#A3A09A]">
                        {item.client} — {item.location}
                      </p>
                    </div>
                    <span className="pt-1 font-mono text-[11px] text-[#7D7A74]">
                      {item.year}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
