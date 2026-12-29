import { Check, Clock } from 'lucide-react';
import type { Lang } from '../types';
import { UI_COPY } from '../data/content';
import { useCms } from '../context/CmsContext';
import { formatPrice } from '../utils/format';

interface ServicesPackagesProps {
  lang: Lang;
  currency: 'IDR' | 'USD';
  onCurrencyChange: (currency: 'IDR' | 'USD') => void;
  selectedPackageId: string;
  onSelectPackage: (pkgId: string) => void;
}

export function ServicesPackages({
  lang,
  currency,
  onCurrencyChange,
  selectedPackageId,
  onSelectPackage,
}: ServicesPackagesProps) {
  const t = UI_COPY[lang].packages;
  const { content } = useCms();

  return (
    <section id="packages" className="relative bg-[#0B0B0D] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Header + Currency Toggle */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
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

          <div
            className="inline-flex w-fit items-center rounded-full border border-white/[0.12] bg-[#121216] p-1 font-mono text-[11.5px]"
            role="group"
            aria-label="Currency switch"
          >
            <button
              type="button"
              onClick={() => onCurrencyChange('IDR')}
              aria-pressed={currency === 'IDR'}
              className={`rounded-full px-4 py-1.5 transition-all cursor-pointer ${
                currency === 'IDR'
                  ? 'bg-[#F5F3EE] text-[#0B0B0D] font-medium'
                  : 'text-[#A3A09A] hover:text-[#F5F3EE]'
              }`}
            >
              IDR
            </button>
            <button
              type="button"
              onClick={() => onCurrencyChange('USD')}
              aria-pressed={currency === 'USD'}
              className={`rounded-full px-4 py-1.5 transition-all cursor-pointer ${
                currency === 'USD'
                  ? 'bg-[#F5F3EE] text-[#0B0B0D] font-medium'
                  : 'text-[#A3A09A] hover:text-[#F5F3EE]'
              }`}
            >
              USD
            </button>
          </div>
        </div>

        {/* Package Cards Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {content.packages.map((pkg) => {
            const isSelected = selectedPackageId === pkg.id;
            const isPopular = Boolean(pkg.popular);

            return (
              <article
                key={pkg.id}
                className={`relative flex flex-col justify-between rounded-2xl border p-7 transition-all duration-300 md:p-8 ${
                  isPopular
                    ? 'border-[#D4A373]/60 bg-gradient-to-b from-[#1B1713] via-[#131215] to-[#111114] shadow-[0_24px_64px_rgba(0,0,0,0.45)]'
                    : 'border-white/[0.09] bg-[#121216] hover:border-white/[0.2]'
                }`}
              >
                {isPopular && (
                  <span className="absolute -top-3 left-8 rounded-full bg-[#D4A373] px-3.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#0B0B0D]">
                    {t.popularBadge}
                  </span>
                )}

                <div>
                  {/* Top Meta */}
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em]">
                    <span className="text-[#D4A373]">{pkg.code}</span>
                    <span className="rounded-full border border-white/[0.1] px-2.5 py-0.5 text-[#CFCBC3]">
                      {pkg.tier[lang]}
                    </span>
                  </div>

                  {/* Name & Tagline */}
                  <h3 className="mt-5 font-serif text-[32px] font-normal leading-tight text-[#F5F3EE]">
                    {pkg.name[lang]}
                  </h3>
                  <p className="mt-2.5 text-[14px] font-light leading-[1.65] text-[#A3A09A]">
                    {pkg.tagline[lang]}
                  </p>

                  {/* Pricing */}
                  <div className="mt-7 border-y border-white/[0.08] py-5">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-serif text-[42px] font-normal leading-none tracking-[-0.02em] text-[#F5F3EE]">
                        {formatPrice(pkg.priceIdr, pkg.priceUsd, currency)}
                      </span>
                    </div>
                    <p className="mt-2 font-mono text-[11px] tracking-[0.04em] text-[#8F8B84]">
                      {pkg.priceNote[lang]}
                    </p>
                  </div>

                  {/* Turnaround */}
                  <div className="mt-5 flex items-center gap-2 font-mono text-[11.5px] text-[#CFCBC3]">
                    <Clock className="h-3.5 w-3.5 text-[#D4A373]" />
                    <span>
                      {t.turnaroundLabel}: {pkg.turnaround[lang]}
                    </span>
                  </div>

                  {/* Features List */}
                  <ul className="mt-6 space-y-3">
                    {pkg.features.map((feat, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-[13.5px] leading-[1.55] text-[#D8D4CC]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A373]" />
                        <span>{feat[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom CTA */}
                <div className="mt-8 pt-6 border-t border-white/[0.07]">
                  <p className="mb-4 text-[12px] text-[#8F8B84]">
                    <span className="text-[#CFCBC3]">{t.bestForLabel}:</span>{' '}
                    {pkg.recommendedFor[lang]}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg.id)}
                    className={`w-full rounded-full px-5 py-3 text-[13px] font-medium transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-[#F5F3EE] text-[#0B0B0D]'
                        : isPopular
                        ? 'bg-[#D4A373] text-[#0B0B0D] hover:bg-[#E2B68A]'
                        : 'border border-white/[0.16] bg-white/[0.03] text-[#F5F3EE] hover:border-[#D4A373] hover:text-[#E2B68A]'
                    }`}
                  >
                    {isSelected ? t.selectedBtn : t.selectBtn}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Custom production footnote */}
        <p className="mt-10 text-center text-[13px] font-light text-[#8F8B84]">
          {t.customNote}
        </p>
      </div>
    </section>
  );
}
