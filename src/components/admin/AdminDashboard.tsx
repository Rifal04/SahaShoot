import { useState } from 'react';
import {
  ExternalLink,
  Film,
  Images,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Package,
  Quote,
  Settings,
  Sun,
  X,
} from 'lucide-react';
import type { Lang, ThemeMode } from '../../types';
import { useCms } from '../../context/CmsContext';
import { BrandMark } from '../BrandMark';
import type { AlertTone, ConfirmDialogOptions } from '../ConfirmDialog';
import { OverviewTab, type AdminTabKey } from './tabs/OverviewTab';
import { InquiriesTab } from './tabs/InquiriesTab';
import { PortfolioTab } from './tabs/PortfolioTab';
import { ShowreelTab } from './tabs/ShowreelTab';
import { PackagesTab } from './tabs/PackagesTab';
import { TestimonialsTab } from './tabs/TestimonialsTab';
import { SettingsTab } from './tabs/SettingsTab';

interface AdminDashboardProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onBackToSite: () => void;
  onToast: (msg: string, tone?: AlertTone) => void;
  onConfirm: (opts: ConfirmDialogOptions) => void;
}

export function AdminDashboard({
  lang,
  onLangChange,
  theme,
  onToggleTheme,
  onBackToSite,
  onToast,
  onConfirm,
}: AdminDashboardProps) {
  const {
    content,
    inquiries,
    logout,
    adminUsername,
    storageError,
    clearStorageError,
    syncState,
    syncMessage,
  } = useCms();
  const [activeTab, setActiveTab] = useState<AdminTabKey>('overview');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isId = lang === 'id';
  const newCount = inquiries.filter((i) => i.status === 'new').length;

  const navItems: { key: AdminTabKey; label: string; icon: typeof LayoutDashboard; badge?: number }[] = [
    { key: 'overview', label: isId ? 'Ringkasan' : 'Overview', icon: LayoutDashboard },
    {
      key: 'inquiries',
      label: isId ? 'Pesanan Masuk' : 'Inquiries',
      icon: Inbox,
      badge: newCount || undefined,
    },
    { key: 'portfolio', label: isId ? 'Portofolio' : 'Portfolio', icon: Images },
    { key: 'showreel', label: 'Showreel', icon: Film },
    { key: 'packages', label: isId ? 'Paket & Add-On' : 'Packages', icon: Package },
    { key: 'testimonials', label: isId ? 'Testimoni & Gear' : 'Testimonials', icon: Quote },
    { key: 'settings', label: isId ? 'Pengaturan Web' : 'Site Settings', icon: Settings },
  ];

  const selectTab = (key: AdminTabKey) => {
    setActiveTab(key);
    setDrawerOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-[#09090B] text-[#F5F3EE]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-white/[0.08] bg-[#0D0D11] p-5 lg:flex">
        <div>
          <div className="mb-8 px-2">
            <BrandMark size="sm" />
            <p className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#D4A373]">
              Admin CMS
            </p>
          </div>

          <nav className="space-y-1">
            {navItems.map(({ key, label, icon: Icon, badge }) => {
              const active = activeTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => selectTab(key)}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-[13.5px] transition-all cursor-pointer ${
                    active
                      ? 'bg-[#D4A373] text-[#0B0B0D] font-medium'
                      : 'text-[#A3A09A] hover:bg-white/[0.04] hover:text-[#F5F3EE]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4" />
                    {label}
                  </span>
                  {badge !== undefined && (
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                        active
                          ? 'bg-[#0B0B0D] text-[#E2B68A]'
                          : 'bg-[#D4A373]/20 text-[#E2B68A]'
                      }`}
                    >
                      {badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-3 border-t border-white/[0.08] pt-5">
          <div className="px-2 font-mono text-[11px] text-[#7D7A74]">
            {isId ? 'Masuk sebagai:' : 'Signed in as:'}{' '}
            <span className="text-[#CFCBC3]">{adminUsername}</span>
          </div>
          <button
            type="button"
            onClick={onBackToSite}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-white/[0.14] px-4 py-2 text-[12.5px] text-[#F5F3EE] hover:border-[#D4A373] hover:text-[#E2B68A] cursor-pointer"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            {isId ? 'Lihat Website' : 'View Website'}
          </button>
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-white/[0.08] px-4 py-2 text-[12.5px] text-[#9B9790] hover:border-red-500/40 hover:text-red-300 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            {isId ? 'Keluar' : 'Sign Out'}
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm lg:hidden"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="flex h-full w-72 flex-col justify-between border-r border-white/[0.1] bg-[#0D0D11] p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="mb-6 flex items-center justify-between">
                <span className="font-serif text-xl text-[#F5F3EE]">
                  {content.settings.brandName} CMS
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="text-[#A3A09A] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="space-y-1">
                {navItems.map(({ key, label, icon: Icon, badge }) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => selectTab(key)}
                    className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-[13.5px] cursor-pointer ${
                      activeTab === key
                        ? 'bg-[#D4A373] text-[#0B0B0D] font-medium'
                        : 'text-[#A3A09A]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4" />
                      {label}
                    </span>
                    {badge !== undefined && (
                      <span className="rounded-full bg-[#D4A373]/20 px-2 py-0.5 font-mono text-[10px]">
                        {badge}
                      </span>
                    )}
                  </button>
                ))}
              </nav>
            </div>
            <div className="space-y-2 border-t border-white/[0.08] pt-4">
              <button
                type="button"
                onClick={onBackToSite}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-white/[0.14] py-2 text-[12.5px] text-[#F5F3EE] cursor-pointer"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                {isId ? 'Lihat Website' : 'View Website'}
              </button>
              <button
                type="button"
                onClick={logout}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-white/[0.08] py-2 text-[12.5px] text-red-300 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                {isId ? 'Keluar' : 'Sign Out'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/[0.08] bg-[#0B0B0D]/90 px-5 py-3.5 backdrop-blur-xl md:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open admin menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] text-[#F5F3EE] lg:hidden cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8F8B84]">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  syncState === 'synced'
                    ? 'bg-emerald-400'
                    : syncState === 'syncing'
                    ? 'bg-amber-400 animate-pulse'
                    : syncState === 'error'
                    ? 'bg-red-400'
                    : 'bg-sky-400'
                }`}
              />
              <span className="truncate max-w-[200px] sm:max-w-none">
                {syncState === 'synced'
                  ? isId
                    ? 'Tersinkron ke Google Sheets'
                    : 'Synced to Google Sheets'
                  : syncState === 'syncing'
                  ? isId
                    ? 'Menyimpan ke Sheets...'
                    : 'Syncing with Sheets...'
                  : syncState === 'error'
                  ? syncMessage ?? (isId ? 'Gagal Sinkron Sheets' : 'Sheets Sync Error')
                  : isId
                  ? 'Mode Lokal (Browser)'
                  : 'Local Mode (Browser)'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.03] text-[#CFCBC3] transition-colors hover:border-[#D4A373] hover:text-[#E2B68A] cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
            <div className="flex items-center rounded-full border border-white/[0.12] bg-white/[0.03] p-0.5 font-mono text-[10.5px]">
              <button
                type="button"
                onClick={() => onLangChange('id')}
                className={`rounded-full px-2.5 py-1 cursor-pointer ${
                  lang === 'id' ? 'bg-[#F5F3EE] text-[#0B0B0D] font-medium' : 'text-[#8F8B84]'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => onLangChange('en')}
                className={`rounded-full px-2.5 py-1 cursor-pointer ${
                  lang === 'en' ? 'bg-[#F5F3EE] text-[#0B0B0D] font-medium' : 'text-[#8F8B84]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={onBackToSite}
              className="hidden items-center gap-1.5 rounded-full bg-[#D4A373]/12 border border-[#D4A373]/40 px-3.5 py-1.5 text-[12px] text-[#E2B68A] hover:bg-[#D4A373]/20 sm:inline-flex cursor-pointer"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              {isId ? 'Pratinjau' : 'Preview'}
            </button>
          </div>
        </header>

        {storageError && (
          <div className="flex items-center justify-between gap-4 border-b border-red-500/30 bg-red-500/10 px-6 py-3 text-[12.5px] text-red-200">
            <span>{storageError}</span>
            <button
              type="button"
              onClick={clearStorageError}
              className="text-red-100 underline cursor-pointer"
            >
              OK
            </button>
          </div>
        )}

        {/* Active Tab Body */}
        <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 md:px-8 md:py-10">
          {activeTab === 'overview' && (
            <OverviewTab lang={lang} onNavigateTab={selectTab} onToast={onToast} />
          )}
          {activeTab === 'inquiries' && (
            <InquiriesTab lang={lang} onToast={onToast} onConfirm={onConfirm} />
          )}
          {activeTab === 'portfolio' && (
            <PortfolioTab lang={lang} onToast={onToast} onConfirm={onConfirm} />
          )}
          {activeTab === 'showreel' && (
            <ShowreelTab lang={lang} onToast={onToast} onConfirm={onConfirm} />
          )}
          {activeTab === 'packages' && (
            <PackagesTab lang={lang} onToast={onToast} onConfirm={onConfirm} />
          )}
          {activeTab === 'testimonials' && (
            <TestimonialsTab lang={lang} onToast={onToast} onConfirm={onConfirm} />
          )}
          {activeTab === 'settings' && (
            <SettingsTab
              lang={lang}
              theme={theme}
              onSetTheme={(mode) => {
                if (mode !== theme) onToggleTheme();
              }}
              onToast={onToast}
              onConfirm={onConfirm}
            />
          )}
        </main>
      </div>
    </div>
  );
}
