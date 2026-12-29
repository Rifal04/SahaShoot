import type { Lang } from '../types';
import { useCms } from '../context/CmsContext';

interface MarqueeBarProps {
  lang: Lang;
}

export function MarqueeBar({ lang }: MarqueeBarProps) {
  const { content } = useCms();
  const list = content.marqueeItems[lang];
  if (!list.length) return null;
  const doubled = [...list, ...list];

  return (
    <div
      className="relative overflow-hidden border-y border-white/[0.08] bg-[#101014] py-4 select-none"
      aria-label="Studio capabilities"
    >
      <div className="flex w-max items-center animate-marquee">
        {doubled.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center shrink-0">
            <span className="px-7 font-serif text-[17px] italic tracking-[0.02em] text-[#CFCBC3]">
              {item}
            </span>
            <span className="h-1 w-1 rounded-full bg-[#D4A373]/70" />
          </div>
        ))}
      </div>
    </div>
  );
}
