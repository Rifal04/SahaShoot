import { useCms } from '../context/CmsContext';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  showBadgeText?: boolean;
}

export function BrandMark({ size = 'md' }: BrandMarkProps) {
  const { content } = useCms();
  const { brandName, logoImage, logoDisplayMode } = content.settings;

  const imgHeight = size === 'lg' ? 'h-9 max-w-[160px]' : size === 'sm' ? 'h-6 max-w-[120px]' : 'h-7 max-w-[140px]';
  const textSize = size === 'lg' ? 'text-[26px]' : size === 'sm' ? 'text-[20px]' : 'text-[22px]';
  const showLogo = logoDisplayMode !== 'text-only';
  const showText = logoDisplayMode !== 'logo-only' || !logoImage;

  return (
    <span className="inline-flex items-center gap-2.5 text-[#F5F3EE]">
      {showLogo &&
        (logoImage ? (
          <img
            src={logoImage}
            alt={brandName}
            className={`${imgHeight} w-auto object-contain`}
          />
        ) : (
          <span className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#D4A373]/70 transition-transform duration-500 group-hover:rotate-90">
            <span className="h-2 w-2 rounded-full bg-[#D4A373]" />
          </span>
        ))}
      {showText && (
        <span className={`font-serif ${textSize} font-medium leading-none tracking-[-0.01em] text-[#F5F3EE]`}>
          {brandName}
          <span className="text-[#D4A373]">.</span>
        </span>
      )}
    </span>
  );
}
