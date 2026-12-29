import type { Lang } from '../types';
import { UI_COPY } from '../data/content';
import { useCms } from '../context/CmsContext';

interface StudioProcessProps {
  lang: Lang;
}

export function StudioProcess({ lang }: StudioProcessProps) {
  const t = UI_COPY[lang].studio;
  const { content } = useCms();
  const s = content.settings;

  return (
    <section
      id="studio"
      className="relative border-t border-white/[0.08] bg-[#101014] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Top Story Split */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#D4A373]">
              {t.eyebrow}
            </p>
            <h2 className="font-serif text-[clamp(2.1rem,4vw,3.3rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#F5F3EE]">
              {s.studioTitle[lang]}
            </h2>
            <p className="mt-6 text-[15.5px] font-light leading-[1.75] text-[#B8B4AC]">
              {s.studioBio[lang]}
            </p>

            {/* Stats Row */}
            <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/[0.09] pt-8 sm:grid-cols-4">
              {s.studioStats.map((stat, idx) => (
                <div key={`${stat.value}-${idx}`}>
                  <p className="font-serif text-[32px] font-normal leading-none text-[#E2B68A]">
                    {stat.value}
                  </p>
                  <p className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#8F8B84]">
                    {stat.label[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#15151A]">
              <img
                src={s.studioPhoto}
                alt={`${s.brandName} camera optics and studio equipment`}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover brightness-[0.86] contrast-[1.06]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#CFCBC3]">
                <span>{s.studioPhotoLabel}</span>
                <span className="text-[#D4A373]">{s.studioPhotoEst}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Step Workflow */}
        <div className="mt-20 border-t border-white/[0.08] pt-14">
          <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.18em] text-[#D4A373]">
            {t.stepsTitle}
          </p>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {s.workflowSteps.map((step) => (
              <div key={step.num} className="group flex flex-col">
                <span className="font-mono text-[12px] tracking-[0.12em] text-[#D4A373]">
                  {step.num}
                </span>
                <h3 className="mt-3 font-serif text-[25px] font-normal text-[#F5F3EE]">
                  {step.title[lang]}
                </h3>
                <p className="mt-2.5 text-[14px] font-light leading-[1.68] text-[#A3A09A]">
                  {step.desc[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Flight Case Gear Inventory */}
        <div className="mt-16 rounded-xl border border-white/[0.08] bg-[#0B0B0D]/70 p-6 md:p-8">
          <p className="mb-4 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#8F8B84]">
            {t.gearLabel}
          </p>
          <div className="flex flex-wrap gap-2.5">
            {content.gearList.map((gear) => (
              <span
                key={gear}
                className="rounded-full border border-white/[0.1] bg-[#141418] px-3.5 py-1.5 font-mono text-[11.5px] text-[#CFCBC3]"
              >
                {gear}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
