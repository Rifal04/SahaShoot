import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type {
  AddOnItem,
  AdminAuthConfig,
  BookingInquiry,
  InquiryStatus,
  PackageItem,
  PortfolioItem,
  ShowreelChapter,
  SiteContent,
  SiteSettings,
  TestimonialItem,
} from '../types';
import { DEFAULT_SITE_CONTENT, SEED_INQUIRIES } from '../data/defaultSiteContent';
import { DEFAULT_SHEETS_API_URL } from '../config/sheetsConfig';
import {
  sheetsAddInquiry,
  sheetsChangeCredentials,
  sheetsDeleteInquiry,
  sheetsFormatSheets,
  sheetsGetPublicContent,
  sheetsLogin,
  sheetsPing,
  sheetsSaveContent,
  sheetsUpdateInquiry,
} from '../services/sheetsApi';

const CONTENT_KEY = 'sahashoot_cms_content_v1';
const INQUIRIES_KEY = 'sahashoot_inquiries_v1';
const AUTH_CONFIG_KEY = 'sahashoot_admin_auth_v1';
const SESSION_KEY = 'sahashoot_admin_session_v1';
const SESSION_AUTH_KEY = 'sahashoot_admin_session_creds_v1';
const SHEETS_URL_KEY = 'sahashoot_sheets_url_v1';

const DEFAULT_AUTH: AdminAuthConfig = {
  username: 'admin',
  password: 'sahashoot2026',
};

export type SyncState = 'local' | 'syncing' | 'synced' | 'error';

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function mergeContent(saved: Partial<SiteContent> | null): SiteContent {
  if (!saved) return DEFAULT_SITE_CONTENT;
  return {
    ...DEFAULT_SITE_CONTENT,
    ...saved,
    settings: {
      ...DEFAULT_SITE_CONTENT.settings,
      ...(saved.settings ?? {}),
    },
    portfolio: Array.isArray(saved.portfolio)
      ? saved.portfolio
      : DEFAULT_SITE_CONTENT.portfolio,
    showreelChapters: Array.isArray(saved.showreelChapters)
      ? saved.showreelChapters
      : DEFAULT_SITE_CONTENT.showreelChapters,
    packages: Array.isArray(saved.packages)
      ? saved.packages
      : DEFAULT_SITE_CONTENT.packages,
    addOns: Array.isArray(saved.addOns)
      ? saved.addOns
      : DEFAULT_SITE_CONTENT.addOns,
    testimonials: Array.isArray(saved.testimonials)
      ? saved.testimonials
      : DEFAULT_SITE_CONTENT.testimonials,
    gearList: Array.isArray(saved.gearList)
      ? saved.gearList
      : DEFAULT_SITE_CONTENT.gearList,
    marqueeItems: saved.marqueeItems ?? DEFAULT_SITE_CONTENT.marqueeItems,
  };
}

function reindexPortfolio(items: PortfolioItem[]): PortfolioItem[] {
  return items.map((item, i) => ({
    ...item,
    index: String(i + 1).padStart(2, '0'),
  }));
}

function loadInitialContent(): SiteContent {
  try {
    const saved = safeParse<Partial<SiteContent> | null>(
      localStorage.getItem(CONTENT_KEY),
      null,
    );
    return mergeContent(saved);
  } catch {
    return DEFAULT_SITE_CONTENT;
  }
}

function loadInitialInquiries(): BookingInquiry[] {
  try {
    const raw = localStorage.getItem(INQUIRIES_KEY);
    if (!raw) return SEED_INQUIRIES;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SEED_INQUIRIES;
  } catch {
    return SEED_INQUIRIES;
  }
}

function loadInitialSheetsUrl(): string {
  try {
    const saved = localStorage.getItem(SHEETS_URL_KEY);
    if (saved && saved.trim()) return saved.trim();
  } catch {
    // ignore
  }
  return DEFAULT_SHEETS_API_URL.trim();
}

interface CmsContextValue {
  content: SiteContent;
  inquiries: BookingInquiry[];
  isAuthenticated: boolean;
  adminUsername: string;
  storageError: string | null;
  clearStorageError: () => void;

  // Google Sheets Database Sync
  sheetsUrl: string;
  syncState: SyncState;
  lastSyncedAt: string | null;
  syncMessage: string | null;
  setSheetsUrl: (url: string) => void;
  testSheetsConnection: (url?: string) => Promise<{ ok: boolean; message: string }>;
  pushAllToSheets: () => Promise<{ ok: boolean; message: string }>;
  pullFromSheets: () => Promise<{ ok: boolean; message: string }>;
  formatSheetsLayout: () => Promise<{ ok: boolean; message: string }>;

  // Auth
  login: (username: string, password: string) => boolean;
  loginAsync: (username: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
  changeCredentials: (username: string, password: string) => Promise<{ ok: boolean; error?: string }>;

  // Settings
  updateSettings: (patch: Partial<SiteSettings>) => void;
  updateGearList: (gear: string[]) => void;
  updateMarqueeItems: (marquee: { en: string[]; id: string[] }) => void;

  // Portfolio CRUD
  addPortfolioItem: (item: Omit<PortfolioItem, 'index'>) => void;
  updatePortfolioItem: (id: string, item: PortfolioItem) => void;
  deletePortfolioItem: (id: string) => void;
  movePortfolioItem: (id: string, dir: -1 | 1) => void;

  // Showreel CRUD
  addShowreelChapter: (ch: ShowreelChapter) => void;
  updateShowreelChapter: (id: string, ch: ShowreelChapter) => void;
  deleteShowreelChapter: (id: string) => void;
  moveShowreelChapter: (id: string, dir: -1 | 1) => void;

  // Packages & Add-ons CRUD
  addPackage: (pkg: PackageItem) => void;
  updatePackage: (id: string, pkg: PackageItem) => void;
  deletePackage: (id: string) => void;
  addAddOn: (addon: AddOnItem) => void;
  updateAddOn: (id: string, addon: AddOnItem) => void;
  deleteAddOn: (id: string) => void;

  // Testimonials CRUD
  addTestimonial: (t: TestimonialItem) => void;
  updateTestimonial: (id: string, t: TestimonialItem) => void;
  deleteTestimonial: (id: string) => void;

  // Inquiries CRUD
  addInquiry: (inquiry: Omit<BookingInquiry, 'id' | 'createdAt' | 'status' | 'adminNote'>) => BookingInquiry;
  updateInquiry: (id: string, patch: Partial<Pick<BookingInquiry, 'status' | 'adminNote'>>) => void;
  deleteInquiry: (id: string) => void;

  // Backup / Reset
  resetAllContent: () => void;
  exportJsonBackup: () => string;
  importJsonBackup: (json: string) => { ok: boolean; error?: string };
}

const CmsContext = createContext<CmsContextValue | null>(null);

export function CmsProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(loadInitialContent);
  const [inquiries, setInquiries] = useState<BookingInquiry[]>(loadInitialInquiries);
  const [authConfig, setAuthConfig] = useState<AdminAuthConfig>(() =>
    safeParse<AdminAuthConfig>(
      typeof window !== 'undefined' ? localStorage.getItem(AUTH_CONFIG_KEY) : null,
      DEFAULT_AUTH,
    ),
  );
  const [sessionCreds, setSessionCreds] = useState<AdminAuthConfig | null>(() =>
    safeParse<AdminAuthConfig | null>(
      typeof window !== 'undefined' ? sessionStorage.getItem(SESSION_AUTH_KEY) : null,
      null,
    ),
  );
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [sheetsUrl, setSheetsUrlState] = useState<string>(loadInitialSheetsUrl);
  const [syncState, setSyncState] = useState<SyncState>(() =>
    loadInitialSheetsUrl() ? 'syncing' : 'local',
  );
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);
  const [storageError, setStorageError] = useState<string | null>(null);

  const isDirtyForSheetsRef = useRef(false);
  const saveTimerRef = useRef<number | null>(null);

  // Persist local cache
  useEffect(() => {
    try {
      localStorage.setItem(CONTENT_KEY, JSON.stringify(content));
      setStorageError(null);
    } catch {
      setStorageError(
        'Penyimpanan browser penuh. Gunakan URL gambar atau gambar beresolusi lebih kecil.',
      );
    }
  }, [content]);

  useEffect(() => {
    try {
      localStorage.setItem(INQUIRIES_KEY, JSON.stringify(inquiries));
    } catch {
      // ignore
    }
  }, [inquiries]);

  useEffect(() => {
    try {
      localStorage.setItem(AUTH_CONFIG_KEY, JSON.stringify(authConfig));
    } catch {
      // ignore
    }
  }, [authConfig]);

  // Helper to mark content mutated by user/admin so auto-sync pushes to Sheets
  const mutateContent = useCallback((updater: (prev: SiteContent) => SiteContent) => {
    isDirtyForSheetsRef.current = true;
    setContent(updater);
  }, []);

  // Load live public content from Google Sheets on initial mount
  useEffect(() => {
    if (!sheetsUrl) {
      setSyncState('local');
      return;
    }
    let active = true;
    setSyncState('syncing');
    sheetsGetPublicContent(sheetsUrl).then((res) => {
      if (!active) return;
      if (res.ok) {
        if (res.hasContent && res.content) {
          isDirtyForSheetsRef.current = false;
          setContent(mergeContent(res.content));
        }
        setLastSyncedAt(res.updatedAt ?? new Date().toISOString());
        setSyncState('synced');
        setSyncMessage(null);
      } else {
        setSyncState('error');
        setSyncMessage(res.error ?? 'Gagal sinkron dari Google Sheets.');
      }
    });
    return () => {
      active = false;
    };
  }, [sheetsUrl]);

  // Debounced auto-save to Google Sheets when admin edits content
  useEffect(() => {
    if (!sheetsUrl || !isAuthenticated || !isDirtyForSheetsRef.current) return;
    const creds = sessionCreds ?? authConfig;
    if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    setSyncState('syncing');
    saveTimerRef.current = window.setTimeout(async () => {
      const res = await sheetsSaveContent(sheetsUrl, creds, content);
      if (res.ok) {
        isDirtyForSheetsRef.current = false;
        setSyncState('synced');
        setLastSyncedAt(res.updatedAt ?? new Date().toISOString());
        setSyncMessage(null);
      } else {
        setSyncState('error');
        setSyncMessage(res.error ?? 'Gagal menyimpan ke Google Sheets.');
      }
    }, 900);
    return () => {
      if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    };
  }, [content, sheetsUrl, isAuthenticated, sessionCreds, authConfig]);

  const setSheetsUrl = useCallback((url: string) => {
    const clean = url.trim();
    setSheetsUrlState(clean);
    try {
      if (clean) localStorage.setItem(SHEETS_URL_KEY, clean);
      else localStorage.removeItem(SHEETS_URL_KEY);
    } catch {
      // ignore
    }
    if (!clean) {
      setSyncState('local');
      setSyncMessage(null);
    }
  }, []);

  const testSheetsConnection = useCallback(
    async (candidateUrl?: string) => {
      const url = (candidateUrl ?? sheetsUrl).trim();
      if (!url) return { ok: false, message: 'Masukkan URL Web App terlebih dahulu.' };
      const res = await sheetsPing(url);
      if (res.ok) {
        return {
          ok: true,
          message: res.spreadsheetName
            ? `Terhubung ke "${res.spreadsheetName}"!`
            : res.message ?? 'Koneksi berhasil!',
        };
      }
      return { ok: false, message: res.error ?? 'Koneksi gagal. Pastikan deployment "Anyone".' };
    },
    [sheetsUrl],
  );

  const pushAllToSheets = useCallback(async () => {
    if (!sheetsUrl) return { ok: false, message: 'URL Google Sheets belum terhubung.' };
    const creds = sessionCreds ?? authConfig;
    setSyncState('syncing');
    const res = await sheetsSaveContent(sheetsUrl, creds, content);
    if (res.ok) {
      isDirtyForSheetsRef.current = false;
      setSyncState('synced');
      setLastSyncedAt(res.updatedAt ?? new Date().toISOString());
      setSyncMessage(null);
      return { ok: true, message: 'Seluruh konten berhasil dikirim ke Google Sheets!' };
    }
    setSyncState('error');
    setSyncMessage(res.error ?? 'Gagal mengirim data.');
    return { ok: false, message: res.error ?? 'Gagal mengirim data ke Google Sheets.' };
  }, [sheetsUrl, sessionCreds, authConfig, content]);

  const pullFromSheets = useCallback(async () => {
    if (!sheetsUrl) return { ok: false, message: 'URL Google Sheets belum terhubung.' };
    setSyncState('syncing');
    const pub = await sheetsGetPublicContent(sheetsUrl);
    if (!pub.ok) {
      setSyncState('error');
      return { ok: false, message: pub.error ?? 'Gagal menarik data.' };
    }
    if (pub.hasContent && pub.content) {
      isDirtyForSheetsRef.current = false;
      setContent(mergeContent(pub.content));
    }
    if (isAuthenticated && (sessionCreds ?? authConfig)) {
      const loginRes = await sheetsLogin(
        sheetsUrl,
        (sessionCreds ?? authConfig).username,
        (sessionCreds ?? authConfig).password,
      );
      if (loginRes.ok && Array.isArray(loginRes.inquiries)) {
        setInquiries(loginRes.inquiries);
      }
    }
    setSyncState('synced');
    setLastSyncedAt(pub.updatedAt ?? new Date().toISOString());
    setSyncMessage(null);
    return { ok: true, message: 'Data terbaru berhasil ditarik dari Google Sheets!' };
  }, [sheetsUrl, isAuthenticated, sessionCreds, authConfig]);

  const formatSheetsLayout = useCallback(async () => {
    if (!sheetsUrl) return { ok: false, message: 'URL Google Sheets belum terhubung.' };
    const res = await sheetsFormatSheets(sheetsUrl, sessionCreds ?? authConfig);
    if (res.ok) {
      return {
        ok: true,
        message: res.message ?? 'Tampilan Google Sheets & Kop Surat berhasil dirapikan!',
      };
    }
    return {
      ok: false,
      message: res.error ?? 'Gagal merapikan Sheets. Pastikan Code.gs sudah diperbarui ke versi terbaru (New version).',
    };
  }, [sheetsUrl, sessionCreds, authConfig]);

  const clearStorageError = useCallback(() => setStorageError(null), []);

  // Sync login helper
  const finishLogin = useCallback((creds: AdminAuthConfig) => {
    setIsAuthenticated(true);
    setSessionCreds(creds);
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
      sessionStorage.setItem(SESSION_AUTH_KEY, JSON.stringify(creds));
    } catch {
      // ignore
    }
  }, []);

  const login = useCallback(
    (username: string, password: string) => {
      const ok =
        username.trim().toLowerCase() === authConfig.username.trim().toLowerCase() &&
        password === authConfig.password;
      if (ok) finishLogin({ username: username.trim(), password });
      return ok;
    },
    [authConfig, finishLogin],
  );

  const loginAsync = useCallback(
    async (username: string, password: string) => {
      const cleanUser = username.trim();
      if (sheetsUrl) {
        const res = await sheetsLogin(sheetsUrl, cleanUser, password);
        if (res.ok) {
          finishLogin({ username: cleanUser, password });
          setAuthConfig({ username: cleanUser, password });
          if (Array.isArray(res.inquiries)) setInquiries(res.inquiries);
          if (res.content) {
            isDirtyForSheetsRef.current = false;
            setContent(mergeContent(res.content));
          }
          setSyncState('synced');
          return { ok: true };
        }
        return { ok: false, error: res.error ?? 'Username atau kata sandi tidak sesuai.' };
      }
      const ok = login(cleanUser, password);
      return ok ? { ok: true } : { ok: false, error: 'Username atau kata sandi tidak sesuai.' };
    },
    [sheetsUrl, finishLogin, login],
  );

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setSessionCreds(null);
    try {
      sessionStorage.removeItem(SESSION_KEY);
      sessionStorage.removeItem(SESSION_AUTH_KEY);
    } catch {
      // ignore
    }
  }, []);

  const changeCredentials = useCallback(
    async (username: string, password: string) => {
      const nextUser = username.trim() || 'admin';
      const nextPass = password || DEFAULT_AUTH.password;
      if (sheetsUrl) {
        const res = await sheetsChangeCredentials(
          sheetsUrl,
          sessionCreds ?? authConfig,
          nextUser,
          nextPass,
        );
        if (!res.ok) return { ok: false, error: res.error };
      }
      const updated = { username: nextUser, password: nextPass };
      setAuthConfig(updated);
      setSessionCreds(updated);
      try {
        sessionStorage.setItem(SESSION_AUTH_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      return { ok: true };
    },
    [sheetsUrl, sessionCreds, authConfig],
  );

  // Settings
  const updateSettings = useCallback(
    (patch: Partial<SiteSettings>) => {
      mutateContent((prev) => ({
        ...prev,
        settings: { ...prev.settings, ...patch },
      }));
    },
    [mutateContent],
  );

  const updateGearList = useCallback(
    (gearList: string[]) => mutateContent((prev) => ({ ...prev, gearList })),
    [mutateContent],
  );

  const updateMarqueeItems = useCallback(
    (marqueeItems: { en: string[]; id: string[] }) =>
      mutateContent((prev) => ({ ...prev, marqueeItems })),
    [mutateContent],
  );

  // Portfolio CRUD
  const addPortfolioItem = useCallback(
    (item: Omit<PortfolioItem, 'index'>) => {
      mutateContent((prev) => ({
        ...prev,
        portfolio: reindexPortfolio([{ ...item, index: '01' }, ...prev.portfolio]),
      }));
    },
    [mutateContent],
  );

  const updatePortfolioItem = useCallback(
    (id: string, updated: PortfolioItem) => {
      mutateContent((prev) => ({
        ...prev,
        portfolio: reindexPortfolio(
          prev.portfolio.map((p) => (p.id === id ? updated : p)),
        ),
      }));
    },
    [mutateContent],
  );

  const deletePortfolioItem = useCallback(
    (id: string) => {
      mutateContent((prev) => ({
        ...prev,
        portfolio: reindexPortfolio(prev.portfolio.filter((p) => p.id !== id)),
      }));
    },
    [mutateContent],
  );

  const movePortfolioItem = useCallback(
    (id: string, dir: -1 | 1) => {
      mutateContent((prev) => {
        const idx = prev.portfolio.findIndex((p) => p.id === id);
        const target = idx + dir;
        if (idx < 0 || target < 0 || target >= prev.portfolio.length) return prev;
        const copy = [...prev.portfolio];
        const [moved] = copy.splice(idx, 1);
        copy.splice(target, 0, moved);
        return { ...prev, portfolio: reindexPortfolio(copy) };
      });
    },
    [mutateContent],
  );

  // Showreel CRUD
  const addShowreelChapter = useCallback(
    (ch: ShowreelChapter) => {
      mutateContent((prev) => ({
        ...prev,
        showreelChapters: [...prev.showreelChapters, ch],
      }));
    },
    [mutateContent],
  );

  const updateShowreelChapter = useCallback(
    (id: string, updated: ShowreelChapter) => {
      mutateContent((prev) => ({
        ...prev,
        showreelChapters: prev.showreelChapters.map((c) => (c.id === id ? updated : c)),
      }));
    },
    [mutateContent],
  );

  const deleteShowreelChapter = useCallback(
    (id: string) => {
      mutateContent((prev) => ({
        ...prev,
        showreelChapters: prev.showreelChapters.filter((c) => c.id !== id),
      }));
    },
    [mutateContent],
  );

  const moveShowreelChapter = useCallback(
    (id: string, dir: -1 | 1) => {
      mutateContent((prev) => {
        const idx = prev.showreelChapters.findIndex((c) => c.id === id);
        const target = idx + dir;
        if (idx < 0 || target < 0 || target >= prev.showreelChapters.length) return prev;
        const copy = [...prev.showreelChapters];
        const [moved] = copy.splice(idx, 1);
        copy.splice(target, 0, moved);
        return { ...prev, showreelChapters: copy };
      });
    },
    [mutateContent],
  );

  // Packages CRUD
  const addPackage = useCallback(
    (pkg: PackageItem) => mutateContent((prev) => ({ ...prev, packages: [...prev.packages, pkg] })),
    [mutateContent],
  );

  const updatePackage = useCallback(
    (id: string, updated: PackageItem) => {
      mutateContent((prev) => ({
        ...prev,
        packages: prev.packages.map((p) => (p.id === id ? updated : p)),
      }));
    },
    [mutateContent],
  );

  const deletePackage = useCallback(
    (id: string) => {
      mutateContent((prev) => ({
        ...prev,
        packages: prev.packages.filter((p) => p.id !== id),
      }));
    },
    [mutateContent],
  );

  // Add-ons CRUD
  const addAddOn = useCallback(
    (addon: AddOnItem) => mutateContent((prev) => ({ ...prev, addOns: [...prev.addOns, addon] })),
    [mutateContent],
  );

  const updateAddOn = useCallback(
    (id: string, updated: AddOnItem) => {
      mutateContent((prev) => ({
        ...prev,
        addOns: prev.addOns.map((a) => (a.id === id ? updated : a)),
      }));
    },
    [mutateContent],
  );

  const deleteAddOn = useCallback(
    (id: string) => {
      mutateContent((prev) => ({
        ...prev,
        addOns: prev.addOns.filter((a) => a.id !== id),
      }));
    },
    [mutateContent],
  );

  // Testimonials CRUD
  const addTestimonial = useCallback(
    (item: TestimonialItem) => {
      mutateContent((prev) => ({ ...prev, testimonials: [item, ...prev.testimonials] }));
    },
    [mutateContent],
  );

  const updateTestimonial = useCallback(
    (id: string, updated: TestimonialItem) => {
      mutateContent((prev) => ({
        ...prev,
        testimonials: prev.testimonials.map((t) => (t.id === id ? updated : t)),
      }));
    },
    [mutateContent],
  );

  const deleteTestimonial = useCallback(
    (id: string) => {
      mutateContent((prev) => ({
        ...prev,
        testimonials: prev.testimonials.filter((t) => t.id !== id),
      }));
    },
    [mutateContent],
  );

  // Inquiries (langsung terkirim ke Google Sheets bila terhubung!)
  const addInquiry = useCallback(
    (data: Omit<BookingInquiry, 'id' | 'createdAt' | 'status' | 'adminNote'>) => {
      const record: BookingInquiry = {
        ...data,
        id: `inq-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        createdAt: new Date().toISOString(),
        status: 'new',
        adminNote: '',
      };
      setInquiries((prev) => [record, ...prev]);
      if (sheetsUrl) {
        sheetsAddInquiry(sheetsUrl, record).catch(() => {
          // Fallback tetap tersimpan lokal
        });
      }
      return record;
    },
    [sheetsUrl],
  );

  const updateInquiry = useCallback(
    (id: string, patch: Partial<Pick<BookingInquiry, 'status' | 'adminNote'>>) => {
      setInquiries((prev) =>
        prev.map((inq) => (inq.id === id ? { ...inq, ...patch } : inq)),
      );
      if (sheetsUrl && isAuthenticated) {
        sheetsUpdateInquiry(sheetsUrl, sessionCreds ?? authConfig, id, patch).catch(() => {});
      }
    },
    [sheetsUrl, isAuthenticated, sessionCreds, authConfig],
  );

  const deleteInquiry = useCallback(
    (id: string) => {
      setInquiries((prev) => prev.filter((inq) => inq.id !== id));
      if (sheetsUrl && isAuthenticated) {
        sheetsDeleteInquiry(sheetsUrl, sessionCreds ?? authConfig, id).catch(() => {});
      }
    },
    [sheetsUrl, isAuthenticated, sessionCreds, authConfig],
  );

  // Backup / Reset
  const resetAllContent = useCallback(() => {
    isDirtyForSheetsRef.current = true;
    setContent(DEFAULT_SITE_CONTENT);
    try {
      localStorage.removeItem(CONTENT_KEY);
    } catch {
      // ignore
    }
  }, []);

  const exportJsonBackup = useCallback(() => {
    return JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        app: 'SahaShoot CMS',
        content,
        inquiries,
      },
      null,
      2,
    );
  }, [content, inquiries]);

  const importJsonBackup = useCallback((json: string) => {
    try {
      const parsed = JSON.parse(json) as {
        content?: SiteContent;
        inquiries?: BookingInquiry[];
      };
      if (!parsed.content || !Array.isArray(parsed.content.portfolio)) {
        return { ok: false, error: 'Format backup JSON tidak valid.' };
      }
      isDirtyForSheetsRef.current = true;
      setContent(mergeContent(parsed.content));
      if (Array.isArray(parsed.inquiries)) {
        setInquiries(parsed.inquiries);
      }
      return { ok: true };
    } catch {
      return { ok: false, error: 'Gagal membaca file JSON.' };
    }
  }, []);

  return (
    <CmsContext.Provider
      value={{
        content,
        inquiries,
        isAuthenticated,
        adminUsername: authConfig.username,
        storageError,
        clearStorageError,
        sheetsUrl,
        syncState,
        lastSyncedAt,
        syncMessage,
        setSheetsUrl,
        testSheetsConnection,
        pushAllToSheets,
        pullFromSheets,
        formatSheetsLayout,
        login,
        loginAsync,
        logout,
        changeCredentials,
        updateSettings,
        updateGearList,
        updateMarqueeItems,
        addPortfolioItem,
        updatePortfolioItem,
        deletePortfolioItem,
        movePortfolioItem,
        addShowreelChapter,
        updateShowreelChapter,
        deleteShowreelChapter,
        moveShowreelChapter,
        addPackage,
        updatePackage,
        deletePackage,
        addAddOn,
        updateAddOn,
        deleteAddOn,
        addTestimonial,
        updateTestimonial,
        deleteTestimonial,
        addInquiry,
        updateInquiry,
        deleteInquiry,
        resetAllContent,
        exportJsonBackup,
        importJsonBackup,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
}

export function useCms(): CmsContextValue {
  const ctx = useContext(CmsContext);
  if (!ctx) throw new Error('useCms must be used inside <CmsProvider>');
  return ctx;
}

export const INQUIRY_STATUS_META: Record<
  InquiryStatus,
  { label: { en: string; id: string }; className: string }
> = {
  new: {
    label: { en: 'New', id: 'Baru' },
    className: 'border-amber-400/40 bg-amber-400/12 text-amber-300',
  },
  contacted: {
    label: { en: 'Contacted', id: 'Dihubungi' },
    className: 'border-sky-400/40 bg-sky-400/12 text-sky-300',
  },
  confirmed: {
    label: { en: 'Confirmed', id: 'Terkonfirmasi' },
    className: 'border-emerald-400/40 bg-emerald-400/12 text-emerald-300',
  },
  completed: {
    label: { en: 'Completed', id: 'Selesai' },
    className: 'border-white/20 bg-white/10 text-[#E5E2DC]',
  },
  cancelled: {
    label: { en: 'Cancelled', id: 'Dibatalkan' },
    className: 'border-red-400/40 bg-red-400/12 text-red-300',
  },
};
