import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import type { Lang, ThemeMode } from '../types';
import { UI_COPY } from '../data/content';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onBookClick: () => void;
}

export function Navbar({
  lang,
  onLangChange,
  theme,
  onToggleTheme,
  onBookClick,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const t = UI_COPY[lang].nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#work', label: t.work },
    { href: '#showreel', label: t.showreel },
    { href: '#packages', label: t.packages },
    { href: '#studio', label: t.studio },
  ];

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled || menuOpen
          ? 'bg-[#0B0B0D]/88 backdrop-blur-xl border-b border-white/[0.08] py-3.5'
          : 'bg-gradient-to-b from-[#0B0B0D]/80 via-[#0B0B0D]/35 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-10">
        {/* Wordmark */}
        <a
          href="#top"
          className="group flex items-center focus:outline-none"
          aria-label="Home"
        >
          <BrandMark size="md" />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary Navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-normal tracking-[0.02em] text-[#CFCBC3] transition-colors duration-200 hover:text-[#F5F3EE]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 md:flex">
          {/* Dark / Light Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.03] text-[#CFCBC3] transition-colors hover:border-[#D4A373]/60 hover:text-[#E2B68A] cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          {/* Bilingual Switcher */}
          <div
            className="flex items-center rounded-full border border-white/[0.12] bg-white/[0.03] p-0.5 font-mono text-[11px]"
            role="group"
            aria-label="Language switch"
          >
            <button
              type="button"
              onClick={() => onLangChange('en')}
              aria-pressed={lang === 'en'}
              className={`rounded-full px-2.5 py-1 transition-all duration-200 cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#F5F3EE] text-[#0B0B0D] font-medium'
                  : 'text-[#A3A09A] hover:text-[#F5F3EE]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLangChange('id')}
              aria-pressed={lang === 'id'}
              className={`rounded-full px-2.5 py-1 transition-all duration-200 cursor-pointer ${
                lang === 'id'
                  ? 'bg-[#F5F3EE] text-[#0B0B0D] font-medium'
                  : 'text-[#A3A09A] hover:text-[#F5F3EE]'
              }`}
            >
              ID
            </button>
          </div>

          <button
            type="button"
            onClick={onBookClick}
            className="rounded-full bg-[#D4A373] px-5 py-2 text-[12.5px] font-medium tracking-[0.02em] text-[#0B0B0D] transition-all duration-200 hover:bg-[#E2B68A] active:scale-[0.98] cursor-pointer"
          >
            {t.book}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-[#CFCBC3] cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
          <div
            className="flex items-center rounded-full border border-white/[0.12] bg-white/[0.04] p-0.5 font-mono text-[10px]"
            role="group"
            aria-label="Language switch"
          >
            <button
              type="button"
              onClick={() => onLangChange('en')}
              className={`rounded-full px-2 py-1 cursor-pointer ${
                lang === 'en' ? 'bg-[#F5F3EE] text-[#0B0B0D] font-medium' : 'text-[#A3A09A]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLangChange('id')}
              className={`rounded-full px-2 py-1 cursor-pointer ${
                lang === 'id' ? 'bg-[#F5F3EE] text-[#0B0B0D] font-medium' : 'text-[#A3A09A]'
              }`}
            >
              ID
            </button>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] text-[#F5F3EE] cursor-pointer"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-white/[0.08] bg-[#0B0B0D] px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="font-serif text-2xl text-[#F5F3EE] transition-colors hover:text-[#D4A373]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                handleLinkClick();
                onBookClick();
              }}
              className="mt-2 w-full rounded-full bg-[#D4A373] px-5 py-3 text-sm font-medium text-[#0B0B0D] cursor-pointer"
            >
              {t.book}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
