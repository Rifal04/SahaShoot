import { useEffect } from 'react';
import {
  ArrowUpRight,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Film,
  X,
} from 'lucide-react';
import type { Lang, PortfolioItem } from '../types';
import { CATEGORY_LABELS, UI_COPY } from '../data/content';

interface LightboxModalProps {
  item: PortfolioItem;
  lang: Lang;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onBookSimilar: (item: PortfolioItem) => void;
}

export function LightboxModal({
  item,
  lang,
  onClose,
  onPrev,
  onNext,
  onBookSimilar,
}: LightboxModalProps) {
  const t = UI_COPY[lang].lightbox;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, onPrev, onNext]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060608]/92 p-4 backdrop-blur-xl sm:p-6 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-label={item.title[lang]}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-[#111115] shadow-2xl animate-modal-in lg:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label={t.close}
          className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.16] bg-[#0B0B0D]/80 text-[#F5F3EE] backdrop-blur-md transition-colors hover:border-[#D4A373] hover:text-[#D4A373] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Image / Visual Frame Pane */}
        <div className="relative flex min-h-[260px] flex-1 items-center justify-center bg-[#09090C] lg:min-h-[540px]">
          <img
            src={item.image}
            alt={item.title[lang]}
            className="h-full w-full object-cover lg:max-h-[92vh]"
          />

          {/* Top frame badge */}
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0B0B0D]/75 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#E2B68A] backdrop-blur-md">
              {item.mediaType === 'video' ? (
                <Film className="h-3 w-3" />
              ) : (
                <Camera className="h-3 w-3" />
              )}
              {item.index} · {CATEGORY_LABELS[item.category][lang]}
            </span>
            {item.duration && (
              <span className="rounded-full border border-white/15 bg-[#0B0B0D]/75 px-2.5 py-1 font-mono text-[10.5px] text-[#F5F3EE] backdrop-blur-md">
                {item.duration}
              </span>
            )}
          </div>

          {/* Prev / Next Navigation */}
          <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous project"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#0B0B0D]/70 text-[#F5F3EE] backdrop-blur-md transition-colors hover:border-[#D4A373] hover:text-[#D4A373] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next project"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#0B0B0D]/70 text-[#F5F3EE] backdrop-blur-md transition-colors hover:border-[#D4A373] hover:text-[#D4A373] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Details Sidebar */}
        <div className="flex w-full shrink-0 flex-col justify-between overflow-y-auto p-6 sm:p-8 lg:w-[390px]">
          <div>
            <div className="flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/[0.1] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#A3A09A]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h3 className="mt-4 pr-8 font-serif text-[32px] font-normal leading-[1.1] text-[#F5F3EE]">
              {item.title[lang]}
            </h3>

            <p className="mt-4 text-[14px] font-light leading-[1.7] text-[#C8C3B9]">
              {item.story[lang]}
            </p>

            {/* Metadata Grid */}
            <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-white/[0.08] py-5 text-[12.5px]">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7D7A74]">
                  {t.client}
                </dt>
                <dd className="mt-1 text-[#F5F3EE]">{item.client}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7D7A74]">
                  {t.location}
                </dt>
                <dd className="mt-1 text-[#F5F3EE]">{item.location}</dd>
              </div>
              <div className="col-span-2">
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7D7A74]">
                  {t.camera}
                </dt>
                <dd className="mt-1 font-mono text-[11.5px] text-[#E2B68A]">
                  {item.camera} · {item.lens}
                </dd>
                <dd className="mt-0.5 font-mono text-[11px] text-[#8F8B84]">{item.settings}</dd>
              </div>
            </dl>

            {/* Deliverables */}
            <div className="mt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7D7A74]">
                {t.deliverables}
              </p>
              <ul className="mt-3 space-y-2">
                {item.deliverables.map((del, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-[13px] text-[#D8D4CC]"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4A373]" />
                    <span>{del[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onBookSimilar(item)}
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D4A373] px-5 py-3 text-[13px] font-medium text-[#0B0B0D] transition-colors hover:bg-[#E2B68A] cursor-pointer"
          >
            {t.bookSimilar}
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
