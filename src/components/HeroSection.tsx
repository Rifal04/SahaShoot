import { ArrowDown, ArrowUpRight, Play } from 'lucide-react';
import type { Lang } from '../types';
import { UI_COPY } from '../data/content';
import { useCms } from '../context/CmsContext';

interface HeroSectionProps {
  lang: Lang;
  onPlayReel: () => void;
}

export function HeroSection({ lang, onPlayReel }: HeroSectionProps) {
  const t = UI_COPY[lang].hero;
  const { content } = useCms();
  const s = content.settings;

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#0B0B0D]"
    >
      {/* Background Cinematic Image */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={s.heroImage}
          alt={`${s.brandName} hero showcase`}
          className="h-full w-full object-cover object-[72%_40%] animate-ken-burns opacity-90"
        />
        {/* Layered Editorial Scrims for razor-sharp contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/45 to-[#0B0B0D]/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0D]/92 via-[#0B0B0D]/52 to-transparent" />
        <div className="film-grain absolute inset-0" />
      </div>

      {/* Subtle Viewfinder Corner Ticks (pure cinema craft touch) */}
      <div
        className="pointer-events-none absolute inset-6 hidden rounded-sm md:block md:inset-10"
        aria-hidden="true"
      >
        <span className="absolute top-16 left-0 h-4 w-4 border-t border-l border-[#F5F3EE]/20" />
        <span className="absolute top-16 right-0 h-4 w-4 border-t border-r border-[#F5F3EE]/20" />
        <span className="absolute bottom-2 left-0 h-4 w-4 border-b border-l border-[#F5F3EE]/20" />
        <span className="absolute bottom-2 right-0 h-4 w-4 border-b border-r border-[#F5F3EE]/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col px-6 pb-12 pt-36 md:px-10 md:pb-16">
        <div className="max-w-3xl animate-fade-up">
          {/* Eyebrow */}
          <div className="mb-6 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#D4A373]">
            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-[#D4A373] animate-rec" />
            <span>{s.heroEyebrow[lang]}</span>
          </div>

          {/* Editorial Display Headline */}
          <h1 className="font-serif text-[clamp(2.75rem,6.8vw,5.6rem)] font-normal leading-[1.02] tracking-[-0.02em] text-[#F5F3EE]">
            {s.heroTitleLine1[lang]}{' '}
            <em className="font-serif italic font-normal text-[#E2B68A]">
              {s.heroTitleItalic[lang]}
            </em>{' '}
            <span className="block">{s.heroTitleLine2[lang]}</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 max-w-xl text-[15.5px] font-light leading-[1.7] text-[#C8C3B9] md:text-[16.5px]">
            {s.heroSubtitle[lang]}
          </p>

          {/* CTA Pair */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onPlayReel}
              className="group inline-flex items-center gap-3 rounded-full bg-[#D4A373] px-6 py-3.5 text-[13.5px] font-medium text-[#0B0B0D] transition-all duration-300 hover:bg-[#E2B68A] hover:shadow-[0_0_32px_rgba(212,163,115,0.28)] active:scale-[0.98] cursor-pointer"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0B0B0D] text-[#D4A373] transition-transform duration-300 group-hover:scale-105">
                <Play className="h-2.5 w-2.5 fill-current translate-x-[0.5px]" />
              </span>
              {t.ctaPrimary}
            </button>

            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full border border-white/[0.18] bg-white/[0.03] px-6 py-3.5 text-[13.5px] font-normal text-[#F5F3EE] backdrop-blur-sm transition-all duration-300 hover:border-[#D4A373]/60 hover:bg-white/[0.07]"
            >
              {t.ctaSecondary}
              <ArrowUpRight className="h-4 w-4 text-[#D4A373] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Bottom Metadata Strip */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/[0.1] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.06em] text-[#A3A09A]">
            <span>{s.heroMetaLocation[lang]}</span>
            <span className="hidden h-3 w-px bg-white/15 sm:inline-block" />
            <span className="inline-flex items-center gap-2 text-[#D4A373]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/90" />
              {s.heroMetaAvailability[lang]}
            </span>
          </div>

          <a
            href="#work"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#A3A09A] transition-colors hover:text-[#F5F3EE]"
          >
            {t.scrollHint}
            <ArrowDown className="h-3.5 w-3.5 text-[#D4A373]" />
          </a>
        </div>
      </div>
    </section>
  );
}
