import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { Lang } from '../types';
import { UI_COPY } from '../data/content';
import { useCms } from '../context/CmsContext';
import { formatMMSS, formatTimecode } from '../utils/format';

interface ShowreelModalProps {
  initialChapterIndex: number;
  lang: Lang;
  onClose: () => void;
}

export function ShowreelModal({
  initialChapterIndex,
  lang,
  onClose,
}: ShowreelModalProps) {
  const t = UI_COPY[lang].reelModal;
  const { content } = useCms();
  const chapters = content.showreelChapters;

  const totalDuration = useMemo(
    () => Math.max(1, chapters.reduce((sum, ch) => sum + ch.durationSec, 0)),
    [chapters],
  );

  const chapterStartTime = useCallback(
    (index: number) => {
      return chapters.slice(0, index).reduce((s, c) => s + c.durationSec, 0);
    },
    [chapters],
  );

  const [elapsed, setElapsed] = useState(() =>
    chapterStartTime(Math.min(initialChapterIndex, Math.max(0, chapters.length - 1))),
  );
  const [playing, setPlaying] = useState(true);
  const [cinemascope, setCinemascope] = useState(true);
  const [muted, setMuted] = useState(false);

  // Determine current chapter from elapsed time
  const activeIndex = useMemo(() => {
    let acc = 0;
    for (let i = 0; i < chapters.length; i++) {
      acc += chapters[i].durationSec;
      if (elapsed < acc) return i;
    }
    return Math.max(0, chapters.length - 1);
  }, [elapsed, chapters]);

  const activeChapter = chapters[activeIndex] ?? chapters[0];

  // Lock body scroll & keyboard controls
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === ' ') {
        e.preventDefault();
        setPlaying((p) => !p);
      }
      if (e.key === 'ArrowRight') {
        const nextIdx = (activeIndex + 1) % chapters.length;
        setElapsed(chapterStartTime(nextIdx));
      }
      if (e.key === 'ArrowLeft') {
        const prevIdx =
          (activeIndex - 1 + chapters.length) % chapters.length;
        setElapsed(chapterStartTime(prevIdx));
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex, chapterStartTime, onClose, chapters.length]);

  // Smooth reel playback timer (24fps feel)
  useEffect(() => {
    if (!playing) return;
    const step = 0.08;
    const timer = window.setInterval(() => {
      setElapsed((prev) => {
        const next = prev + step;
        return next >= totalDuration ? 0 : next;
      });
    }, step * 1000);
    return () => window.clearInterval(timer);
  }, [playing, totalDuration]);

  const progressPct = Math.min(100, (elapsed / totalDuration) * 100);

  const jumpToChapter = (idx: number) => {
    setElapsed(chapterStartTime(idx));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#040406]/96 p-4 backdrop-blur-xl md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="SahaShoot 2026 Showreel Player"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0B0B0D] shadow-2xl animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Chrome */}
        <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0E0E12] px-5 py-3.5">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em]">
            <span
              className={`h-2 w-2 rounded-full ${
                playing ? 'bg-red-500 animate-rec' : 'bg-[#7D7A74]'
              }`}
            />
            <span className="text-[#F5F3EE]">{playing ? t.playing : t.paused}</span>
            <span className="hidden text-[#5E5B56] sm:inline">·</span>
            <span className="hidden text-[#D4A373] sm:inline">
              {content.settings.brandName} 2026 Director’s Reel
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCinemascope((c) => !c)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#CFCBC3] transition-colors hover:border-[#D4A373] hover:text-[#E2B68A] cursor-pointer"
            >
              {cinemascope ? (
                <Maximize2 className="h-3 w-3" />
              ) : (
                <Minimize2 className="h-3 w-3" />
              )}
              {cinemascope ? t.cinemascope : t.standard}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close showreel player"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.14] text-[#F5F3EE] transition-colors hover:border-[#D4A373] hover:text-[#D4A373] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Cinema Viewport */}
        <div
          className="relative aspect-[16/9] w-full overflow-hidden bg-black cursor-pointer"
          onClick={() => setPlaying((p) => !p)}
        >
          <img
            key={activeChapter.id}
            src={activeChapter.image}
            alt={activeChapter.title[lang]}
            className={`h-full w-full object-cover ${
              playing ? 'animate-reel-pan' : 'scale-105'
            } transition-opacity duration-500`}
          />

          {/* Cinemascope Anamorphic Matte Bars */}
          <div
            className={`pointer-events-none absolute inset-x-0 top-0 bg-black transition-all duration-500 ${
              cinemascope ? 'h-[11.5%]' : 'h-0'
            }`}
          />
          <div
            className={`pointer-events-none absolute inset-x-0 bottom-0 bg-black transition-all duration-500 ${
              cinemascope ? 'h-[11.5%]' : 'h-0'
            }`}
          />

          {/* Film grain & edge vignette */}
          <div className="film-grain absolute inset-0" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/30" />

          {/* Center Paused Indicator */}
          {!playing && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-20 w-20 items-center justify-center rounded-full border border-[#D4A373] bg-black/60 text-[#D4A373] backdrop-blur-md">
                <Play className="h-8 w-8 fill-current translate-x-[2px]" />
              </span>
            </div>
          )}

          {/* Subtle Lower-Third Title Overlay */}
          <div
            className={`pointer-events-none absolute inset-x-6 flex items-end justify-between gap-4 transition-all duration-500 md:inset-x-10 ${
              cinemascope ? 'bottom-[15%]' : 'bottom-6'
            }`}
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4A373]">
                {String(activeIndex + 1).padStart(2, '0')} / {String(chapters.length).padStart(2, '0')} · {activeChapter.category[lang]}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-normal text-[#F5F3EE] drop-shadow md:text-4xl">
                {activeChapter.title[lang]}
              </h3>
              <p className="mt-1 text-xs text-[#CFCBC3]">
                {activeChapter.client} — {activeChapter.location}
              </p>
            </div>
            <div className="hidden text-right font-mono text-[10.5px] text-[#CFCBC3] sm:block">
              <p className="text-[#E2B68A]">{activeChapter.cameraSpec}</p>
              <p className="mt-0.5 text-[#9F9B94]">{formatTimecode(elapsed)}</p>
            </div>
          </div>
        </div>

        {/* Scrubber & Controls */}
        <div className="border-t border-white/[0.08] bg-[#0E0E12] px-5 py-4 md:px-6">
          {/* Interactive Progress Track */}
          <div
            className="group relative mb-4 h-2 w-full cursor-pointer rounded-full bg-white/10"
            role="slider"
            aria-label="Showreel timeline"
            aria-valuemin={0}
            aria-valuemax={totalDuration}
            aria-valuenow={Math.round(elapsed)}
            tabIndex={0}
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
              setElapsed(ratio * totalDuration);
            }}
          >
            <div
              className="h-full rounded-full bg-[#D4A373] transition-all duration-100"
              style={{ width: `${progressPct}%` }}
            />
            {/* Chapter marker notches */}
            {chapters.map((ch, idx) => {
              if (idx === 0) return null;
              const pct = (chapterStartTime(idx) / totalDuration) * 100;
              return (
                <span
                  key={ch.id}
                  style={{ left: `${pct}%` }}
                  className="absolute top-0 h-full w-px bg-black/70"
                />
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Transport Buttons */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  jumpToChapter(
                    (activeIndex - 1 + chapters.length) % chapters.length,
                  )
                }
                aria-label="Previous chapter"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] text-[#CFCBC3] transition-colors hover:border-[#D4A373] hover:text-[#F5F3EE] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pause' : 'Play'}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4A373] text-[#0B0B0D] transition-colors hover:bg-[#E2B68A] cursor-pointer"
              >
                {playing ? (
                  <Pause className="h-4 w-4 fill-current" />
                ) : (
                  <Play className="h-4 w-4 fill-current translate-x-[1px]" />
                )}
              </button>

              <button
                type="button"
                onClick={() => jumpToChapter((activeIndex + 1) % chapters.length)}
                aria-label="Next chapter"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] text-[#CFCBC3] transition-colors hover:border-[#D4A373] hover:text-[#F5F3EE] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? 'Unmute ambient indicator' : 'Mute ambient indicator'}
                className="ml-1 flex h-9 items-center gap-2 rounded-full border border-white/[0.1] px-3 text-[#CFCBC3] transition-colors hover:border-white/25 cursor-pointer"
              >
                {muted ? (
                  <VolumeX className="h-3.5 w-3.5 text-[#7D7A74]" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5 text-[#D4A373]" />
                )}
                {/* Minimal audio meter bars */}
                <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
                  {[0.5, 0.9, 0.65, 1, 0.45].map((h, i) => (
                    <span
                      key={i}
                      style={{
                        height: playing && !muted ? `${Math.round(h * 12)}px` : '3px',
                        transitionDelay: `${i * 40}ms`,
                      }}
                      className="w-[2px] rounded-full bg-[#D4A373]/80 transition-all duration-200"
                    />
                  ))}
                </span>
              </button>

              <span className="ml-2 font-mono text-[11.5px] text-[#A3A09A]">
                {formatMMSS(elapsed)} / {formatMMSS(totalDuration)}
              </span>
            </div>

            {/* Chapter Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {chapters.map((ch, idx) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => jumpToChapter(idx)}
                  className={`rounded-full px-2.5 py-1 font-mono text-[10px] transition-all cursor-pointer ${
                    idx === activeIndex
                      ? 'bg-[#D4A373] text-[#0B0B0D] font-medium'
                      : 'border border-white/[0.1] text-[#8F8B84] hover:border-white/25 hover:text-[#F5F3EE]'
                  }`}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-3 text-center font-mono text-[10px] tracking-[0.06em] text-[#66635E]">
            {t.hint}
          </p>
        </div>
      </div>
    </div>
  );
}
