import { ArrowUpRight, Lock, Moon, Sun } from 'lucide-react';
import type { Lang, ThemeMode } from '../types';
import { UI_COPY } from '../data/content';
import { useCms } from '../context/CmsContext';
import { BrandMark } from './BrandMark';

interface FooterProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenAdmin: () => void;
}

export function Footer({
  lang,
  onLangChange,
  theme,
  onToggleTheme,
  onOpenAdmin,
}: FooterProps) {
  const t = UI_COPY[lang].footer;
  const nav = UI_COPY[lang].nav;
  const { content } = useCms();
  const s = content.settings;

  return (
    <footer className="border-t border-white/[0.08] bg-[#08080A] py-16">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <a href="#top" className="group inline-flex items-center">
              <BrandMark size="lg" />
            </a>
            <p className="mt-4 max-w-sm text-[14px] font-light leading-[1.7] text-[#8F8B84]">
              {s.footerTagline[lang]}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center rounded-full border border-white/[0.1] bg-white/[0.02] p-0.5 font-mono text-[11px]">
                <button
                  type="button"
                  onClick={() => onLangChange('en')}
                  className={`rounded-full px-3 py-1 cursor-pointer ${
                    lang === 'en' ? 'bg-[#F5F3EE] text-[#0B0B0D] font-medium' : 'text-[#8F8B84]'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => onLangChange('id')}
                  className={`rounded-full px-3 py-1 cursor-pointer ${
                    lang === 'id' ? 'bg-[#F5F3EE] text-[#0B0B0D] font-medium' : 'text-[#8F8B84]'
                  }`}
                >
                  Indonesia
                </button>
              </div>
              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.02] px-3 py-1.5 font-mono text-[11px] text-[#A3A09A] transition-colors hover:border-[#D4A373]/60 hover:text-[#E2B68A] cursor-pointer"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-3 w-3 text-[#D4A373]" /> Light
                  </>
                ) : (
                  <>
                    <Moon className="h-3 w-3 text-[#D4A373]" /> Dark
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Studios */}
          <div className="md:col-span-3">
            <p className="mb-4 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#D4A373]">
              {t.studiosTitle}
            </p>
            <div className="space-y-4 text-[13.5px] text-[#A3A09A]">
              {s.branches.map((branch) => (
                <div key={branch.id}>
                  <p className="font-medium text-[#F5F3EE]">{branch.city}</p>
                  <p className="mt-0.5">{branch.address}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div className="md:col-span-2">
            <p className="mb-4 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#D4A373]">
              {t.linksTitle}
            </p>
            <ul className="space-y-2.5 text-[13.5px] text-[#A3A09A]">
              <li>
                <a href="#work" className="transition-colors hover:text-[#F5F3EE]">
                  {nav.work}
                </a>
              </li>
              <li>
                <a href="#showreel" className="transition-colors hover:text-[#F5F3EE]">
                  {nav.showreel}
                </a>
              </li>
              <li>
                <a href="#packages" className="transition-colors hover:text-[#F5F3EE]">
                  {nav.packages}
                </a>
              </li>
              <li>
                <a href="#studio" className="transition-colors hover:text-[#F5F3EE]">
                  {nav.studio}
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-2">
            <p className="mb-4 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#D4A373]">
              {t.connectTitle}
            </p>
            <ul className="space-y-2.5 text-[13.5px] text-[#A3A09A]">
              {s.socials.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.url || '#booking'}
                    target={social.url.startsWith('http') ? '_blank' : undefined}
                    rel={social.url.startsWith('http') ? 'noreferrer' : undefined}
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#F5F3EE]"
                  >
                    {social.label}
                    <ArrowUpRight className="h-3 w-3 text-[#D4A373]/70" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 font-mono text-[11px] text-[#6E6B65] sm:flex-row sm:items-center">
          <p>{s.footerCopyright[lang]}</p>
          <div className="flex flex-wrap items-center gap-5">
            <span>{s.footerNote}</span>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] px-3 py-1 text-[10.5px] text-[#A3A09A] transition-colors hover:border-[#D4A373]/60 hover:text-[#E2B68A] cursor-pointer"
            >
              <Lock className="h-3 w-3 text-[#D4A373]" />
              Admin CMS
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
