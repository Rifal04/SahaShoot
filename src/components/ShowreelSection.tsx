import { Play } from 'lucide-react';
import type { Lang } from '../types';
import { UI_COPY } from '../data/content';
import { useCms } from '../context/CmsContext';

interface ShowreelSectionProps {
  lang: Lang;
  onLaunchReel: (chapterIndex: number) => void;
}

export function ShowreelSection({ lang, onLaunchReel }: ShowreelSectionProps) {
  const t = UI_COPY[lang].showreel;
  const { content } = useCms();
  const chapters = content.showreelChapters;
  const s = content.settings;
  const previewChapter = chapters[1] ?? chapters[0];

  if (!chapters.length) return null;

  return (
    <section
      id="showreel"
      className="relative border-y border-white/[0.08] bg-[#101014] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Top Row */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#D4A373]">
              {t.eyebrow}
            </p>
            <h2 className="font-serif text-[clamp(2.1rem,4.3vw,3.4rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#F5F3EE]">
              {s.showreelTitle[lang]}
            </h2>
          </div>
          <p className="max-w-md text-[14.5px] font-light leading-[1.7] text-[#A3A09A]">
            {s.showreelSubtitle[lang]}
          </p>
        </div>

        {/* Main Cinema Stage Preview */}
        <button
          type="button"
          onClick={() => onLaunchReel(0)}
          className="group relative mt-12 block w-full overflow-hidden rounded-xl border border-white/[0.1] bg-[#0B0B0D] aspect-[16/9] md:aspect-[21/9] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A373]"
          aria-label={t.playBtn}
        >
          <img
            src={previewChapter.image}
            alt={`${s.brandName} Showreel preview frame`}
            loading="lazy"
            className="h-full w-full object-cover brightness-[0.65] contrast-[1.08] transition-all duration-1000 ease-out group-hover:scale-[1.04] group-hover:brightness-[0.8]"
          />

          {/* Subtle anamorphic cinema matte bars */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[10%] bg-[#070709]/85 transition-all duration-500 group-hover:h-[12%]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[10%] bg-[#070709]/85 transition-all duration-500 group-hover:h-[12%]" />
          <div className="film-grain absolute inset-0" />

          {/* Top Bar Info */}
          <div className="absolute inset-x-6 top-[13%] flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#CFCBC3] md:inset-x-10">
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-red-500/90 animate-rec" />
              {s.showreelRuntime[lang]}
            </span>
            <span className="hidden rounded-full border border-white/15 bg-black/40 px-3 py-1 sm:inline-block">
              {s.showreelBadge[lang]}
            </span>
          </div>

          {/* Center Play Button */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-6 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full border border-[#D4A373]/80 bg-[#0B0B0D]/60 text-[#D4A373] backdrop-blur-md transition-all duration-500 group-hover:scale-110 group-hover:bg-[#D4A373] group-hover:text-[#0B0B0D] md:h-24 md:w-24">
              <Play className="h-7 w-7 fill-current translate-x-[2px] md:h-8 md:w-8" />
            </span>
            <span className="font-serif text-xl italic tracking-[0.02em] text-[#F5F3EE] md:text-2xl">
              {t.playBtn}
            </span>
          </div>

          {/* Bottom Bar Timeline Decor */}
          <div className="absolute inset-x-6 bottom-[13%] flex items-center justify-between gap-4 font-mono text-[10px] tracking-[0.1em] text-[#A3A09A] md:inset-x-10">
            <span>00:00:00:00</span>
            <div className="relative h-px flex-1 bg-white/20">
              <div className="h-full w-[38%] bg-[#D4A373] transition-all duration-500 group-hover:w-[52%]" />
            </div>
            <span>00:00:30:00</span>
          </div>
        </button>

        {/* Chapter Jump Strip */}
        <div className="mt-8">
          <p className="mb-4 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#7D7A74]">
            {t.chaptersLabel}
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {chapters.map((ch, idx) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => onLaunchReel(idx)}
                className="group flex flex-col overflow-hidden rounded-lg border border-white/[0.08] bg-[#141418] text-left transition-all duration-300 hover:border-[#D4A373]/60 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A373]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={ch.image}
                    alt={ch.title[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover brightness-[0.8] transition-all duration-500 group-hover:scale-105 group-hover:brightness-100"
                  />
                  <span className="absolute bottom-2 left-2 rounded bg-[#0B0B0D]/80 px-1.5 py-0.5 font-mono text-[10px] text-[#E2B68A] backdrop-blur-sm">
                    {ch.timeLabel}
                  </span>
                </div>
                <div className="p-3">
                  <p className="truncate font-serif text-[15px] text-[#F5F3EE] group-hover:text-[#E2B68A]">
                    {ch.title[lang]}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[10px] text-[#7D7A74]">
                    {ch.category[lang]}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
