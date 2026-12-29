import { useState, type FormEvent } from 'react';
import { ArrowLeft, Eye, EyeOff, Moon, Sun } from 'lucide-react';
import type { Lang, ThemeMode } from '../../types';
import { useCms } from '../../context/CmsContext';
import { BrandMark } from '../BrandMark';

interface AdminLoginProps {
  lang: Lang;
  theme?: ThemeMode;
  onToggleTheme?: () => void;
  onBackToSite: () => void;
}

export function AdminLogin({ lang, theme = 'dark', onToggleTheme, onBackToSite }: AdminLoginProps) {
  const { loginAsync, content, sheetsUrl } = useCms();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isId = lang === 'id';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const res = await loginAsync(username, password);
    setLoading(false);
    if (!res.ok) {
      setError(
        res.error ??
          (isId
            ? 'Username atau kata sandi tidak sesuai.'
            : 'Invalid username or password.'),
      );
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[#09090B] px-6 py-12">
      {/* Subtle atmospheric backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={content.settings.heroImage}
          alt=""
          className="h-full w-full object-cover opacity-[0.14] blur-sm"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/85 to-[#09090B]/90" />
      </div>

      <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/[0.1] bg-[#121216]/95 p-8 shadow-2xl backdrop-blur-xl sm:p-10">
        <div className="mb-8 flex items-center justify-between">
          <button
            type="button"
            onClick={onBackToSite}
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#A3A09A] transition-colors hover:text-[#E2B68A] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {isId ? 'Kembali ke Website' : 'Back to Website'}
          </button>
          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.12] text-[#CFCBC3] hover:border-[#D4A373] cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
          )}
        </div>

        <div className="mb-3">
          <BrandMark size="md" />
        </div>
        <h1 className="font-serif text-2xl text-[#F5F3EE]">
          {isId ? 'Masuk Panel Admin' : 'Admin Sign In'}
        </h1>

        <p className="mt-4 text-[13.5px] font-light leading-relaxed text-[#9B9790]">
          {isId
            ? 'Kelola portofolio, showreel, paket harga, testimoni, pesanan masuk, dan seluruh teks website secara langsung.'
            : 'Manage portfolio items, showreel chapters, packages, testimonials, booking inquiries, and all site copy live.'}
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div>
            <label
              htmlFor="admin-username"
              className="mb-1.5 block text-[12px] font-medium text-[#CFCBC3]"
            >
              Username
            </label>
            <input
              id="admin-username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              className="w-full rounded-lg border border-white/[0.12] bg-[#0B0B0D] px-4 py-3 text-[14px] text-[#F5F3EE] placeholder-[#5F5C57] outline-none transition-colors focus:border-[#D4A373]"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-[12px] font-medium text-[#CFCBC3]"
            >
              {isId ? 'Kata Sandi' : 'Password'}
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPass ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-white/[0.12] bg-[#0B0B0D] py-3 pr-11 pl-4 text-[14px] text-[#F5F3EE] placeholder-[#5F5C57] outline-none transition-colors focus:border-[#D4A373]"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                aria-label={showPass ? 'Hide password' : 'Show password'}
                className="absolute top-3 right-3 text-[#8F8B84] hover:text-[#F5F3EE] cursor-pointer"
              >
                {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-[12.5px] text-red-300"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full rounded-full bg-[#D4A373] px-5 py-3 text-[13.5px] font-medium text-[#0B0B0D] transition-colors hover:bg-[#E2B68A] disabled:opacity-60 cursor-pointer"
          >
            {loading
              ? isId
                ? 'Memverifikasi...'
                : 'Signing in...'
              : isId
              ? 'Masuk Dashboard'
              : 'Enter Dashboard'}
          </button>
        </form>

        {/* Helpful local demo note */}
        <div className="mt-6 rounded-xl border border-white/[0.07] bg-[#0B0B0D]/80 px-4 py-3 font-mono text-[11px] text-[#8F8B84]">
          <p className="text-[#CFCBC3]">
            {sheetsUrl
              ? isId
                ? 'Mode Database: Google Sheets Aktif'
                : 'Database Mode: Google Sheets Live'
              : isId
              ? 'Akses default (Mode Lokal):'
              : 'Default credentials (Local Mode):'}
          </p>
          <p className="mt-1">
            user: <span className="text-[#E2B68A]">admin</span> · pass:{' '}
            <span className="text-[#E2B68A]">sahashoot2026</span>
          </p>
        </div>
      </div>
    </div>
  );
}
