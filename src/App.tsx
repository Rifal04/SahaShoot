import { useCallback, useEffect, useState } from 'react';
import type { Lang, PortfolioItem, ThemeMode } from './types';
import { CmsProvider, useCms } from './context/CmsContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeBar } from './components/MarqueeBar';
import { PortfolioSection } from './components/PortfolioSection';
import { ShowreelSection } from './components/ShowreelSection';
import { ServicesPackages } from './components/ServicesPackages';
import { StudioProcess } from './components/StudioProcess';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';
import { ShowreelModal } from './components/ShowreelModal';
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminDashboard } from './components/admin/AdminDashboard';
import {
  ConfirmDialog,
  ToastBanner,
  type AlertTone,
  type ConfirmDialogOptions,
  type ToastItem,
} from './components/ConfirmDialog';

function getInitialLang(): Lang {
  try {
    const saved = localStorage.getItem('sahashoot_lang');
    if (saved === 'en' || saved === 'id') return saved;
  } catch {
    // ignore
  }
  return 'id';
}

function getInitialTheme(fallback: ThemeMode): ThemeMode {
  try {
    const saved = localStorage.getItem('sahashoot_theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore
  }
  return fallback;
}

const DEFAULT_FAVICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%230B0B0D'/%3E%3Ccircle cx='16' cy='16' r='8' fill='none' stroke='%23D4A373' stroke-width='2'/%3E%3Ccircle cx='16' cy='16' r='3' fill='%23D4A373'/%3E%3C/svg%3E";

function AppInner() {
  const { content, isAuthenticated } = useCms();
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [theme, setTheme] = useState<ThemeMode>(() =>
    getInitialTheme(content.settings.defaultTheme ?? 'dark'),
  );
  const [currency, setCurrency] = useState<'IDR' | 'USD'>('IDR');
  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    () => content.packages[1]?.id ?? content.packages[0]?.id ?? 'signature-hybrid',
  );
  const [prefillNote, setPrefillNote] = useState<string>('');
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);
  const [reelChapter, setReelChapter] = useState<number | null>(null);
  const [toast, setToast] = useState<ToastItem | null>(null);
  const [dialog, setDialog] = useState<ConfirmDialogOptions | null>(null);
  const [route, setRoute] = useState<'site' | 'admin'>(() =>
    window.location.hash === '#admin' ? 'admin' : 'site',
  );

  const showToast = useCallback((message: string, tone: AlertTone = 'success') => {
    setToast({ message, tone });
  }, []);

  const showConfirm = useCallback((options: ConfirmDialogOptions) => {
    setDialog(options);
  }, []);

  useEffect(() => {
    const onHash = () => {
      setRoute(window.location.hash === '#admin' ? 'admin' : 'site');
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('sahashoot_lang', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  // Apply Dark / Light theme class & persist
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('light', theme === 'light');
    root.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('sahashoot_theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  // Dynamically sync favicon & page title from Admin Settings
  useEffect(() => {
    const favicon = content.settings.faviconImage || DEFAULT_FAVICON;
    let link = document.querySelector<HTMLLinkElement>("link[rel~='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.href = favicon;
    document.title = `${content.settings.brandName} — Photography & Videography Studio`;
  }, [content.settings.faviconImage, content.settings.brandName]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const openAdmin = useCallback(() => {
    window.location.hash = 'admin';
    setRoute('admin');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const backToSite = useCallback(() => {
    history.replaceState(null, '', window.location.pathname + window.location.search);
    setRoute('site');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const scrollToBooking = useCallback(() => {
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleSelectPackage = useCallback(
    (pkgId: string) => {
      setSelectedPackageId(pkgId);
      showToast(
        lang === 'id'
          ? 'Paket dipilih & siap dihitung pada formulir booking.'
          : 'Package selected & added to your booking estimator.',
        'info',
      );
      scrollToBooking();
    },
    [lang, scrollToBooking, showToast],
  );

  const handleBookSimilar = useCallback(
    (item: PortfolioItem) => {
      const targetPkg =
        content.packages.find((p) =>
          item.mediaType === 'video' ? p.category === 'video' : p.category === 'photo',
        )?.id ?? content.packages[0]?.id ?? 'still-editorial';
      setSelectedPackageId(targetPkg);
      setPrefillNote(
        lang === 'id'
          ? `Referensi gaya: "${item.title.id}" (${item.camera}, ${item.location})`
          : `Style reference: "${item.title.en}" (${item.camera}, ${item.location})`,
      );
      setLightboxItem(null);
      window.setTimeout(scrollToBooking, 120);
    },
    [content.packages, lang, scrollToBooking],
  );

  const handleLightboxNav = useCallback(
    (dir: -1 | 1) => {
      if (!lightboxItem || content.portfolio.length === 0) return;
      const idx = content.portfolio.findIndex((p) => p.id === lightboxItem.id);
      const nextIdx = (idx + dir + content.portfolio.length) % content.portfolio.length;
      setLightboxItem(content.portfolio[nextIdx]);
    },
    [lightboxItem, content.portfolio],
  );

  if (route === 'admin') {
    return (
      <>
        {isAuthenticated ? (
          <AdminDashboard
            lang={lang}
            onLangChange={setLang}
            theme={theme}
            onToggleTheme={toggleTheme}
            onBackToSite={backToSite}
            onToast={showToast}
            onConfirm={showConfirm}
          />
        ) : (
          <AdminLogin
            lang={lang}
            theme={theme}
            onToggleTheme={toggleTheme}
            onBackToSite={backToSite}
          />
        )}
        {dialog && (
          <ConfirmDialog options={dialog} lang={lang} onClose={() => setDialog(null)} />
        )}
        {toast && <ToastBanner toast={toast} onClose={() => setToast(null)} />}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-[#F5F3EE]">
      <Navbar
        lang={lang}
        onLangChange={setLang}
        theme={theme}
        onToggleTheme={toggleTheme}
        onBookClick={scrollToBooking}
      />

      <main>
        <HeroSection lang={lang} onPlayReel={() => setReelChapter(0)} />
        <MarqueeBar lang={lang} />
        <PortfolioSection lang={lang} onSelectProject={setLightboxItem} />
        <ShowreelSection lang={lang} onLaunchReel={(idx) => setReelChapter(idx)} />
        <ServicesPackages
          lang={lang}
          currency={currency}
          onCurrencyChange={setCurrency}
          selectedPackageId={selectedPackageId}
          onSelectPackage={handleSelectPackage}
        />
        <StudioProcess lang={lang} />
        <TestimonialsSection lang={lang} />
        <BookingSection
          lang={lang}
          currency={currency}
          selectedPackageId={selectedPackageId}
          onPackageChange={setSelectedPackageId}
          prefillNote={prefillNote}
          onToast={showToast}
          onConfirm={showConfirm}
        />
      </main>

      <Footer
        lang={lang}
        onLangChange={setLang}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenAdmin={openAdmin}
      />

      {lightboxItem && (
        <LightboxModal
          item={lightboxItem}
          lang={lang}
          onClose={() => setLightboxItem(null)}
          onPrev={() => handleLightboxNav(-1)}
          onNext={() => handleLightboxNav(1)}
          onBookSimilar={handleBookSimilar}
        />
      )}

      {reelChapter !== null && content.showreelChapters.length > 0 && (
        <ShowreelModal
          initialChapterIndex={reelChapter}
          lang={lang}
          onClose={() => setReelChapter(null)}
        />
      )}

      {dialog && (
        <ConfirmDialog options={dialog} lang={lang} onClose={() => setDialog(null)} />
      )}

      {toast && <ToastBanner toast={toast} onClose={() => setToast(null)} />}
    </div>
  );
}

export default function App() {
  return (
    <CmsProvider>
      <AppInner />
    </CmsProvider>
  );
}
