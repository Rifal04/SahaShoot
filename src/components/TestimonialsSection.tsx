import type { Lang } from '../types';
import { UI_COPY } from '../data/content';
import { useCms } from '../context/CmsContext';

interface TestimonialsSectionProps {
  lang: Lang;
}

export function TestimonialsSection({ lang }: TestimonialsSectionProps) {
  const t = UI_COPY[lang].testimonials;
  const { content } = useCms();

  return (
    <section className="relative border-t border-white/[0.08] bg-[#0B0B0D] py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="max-w-xl">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#D4A373]">
            {t.eyebrow}
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.8vw,3rem)] font-normal leading-[1.1] tracking-[-0.02em] text-[#F5F3EE]">
            {t.title}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {content.testimonials.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121216] p-7 md:p-8"
            >
              <div>
                <span className="font-serif text-4xl leading-none text-[#D4A373]/70">“</span>
                <p className="mt-2 font-serif text-[20px] font-normal italic leading-[1.52] text-[#E9E6E0]">
                  {item.quote[lang]}
                </p>
              </div>
              <footer className="mt-8 border-t border-white/[0.07] pt-5">
                <p className="text-[13.5px] font-medium text-[#F5F3EE]">{item.author}</p>
                <p className="mt-0.5 font-mono text-[11px] text-[#8F8B84]">{item.role[lang]}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
