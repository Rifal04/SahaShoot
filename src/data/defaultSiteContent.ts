import type { BookingInquiry, SiteContent } from '../types';
import {
  ADD_ONS,
  GEAR_LIST,
  PACKAGES,
  PORTFOLIO_ITEMS,
  SHOWREEL_CHAPTERS,
  TESTIMONIALS,
  UI_COPY,
} from './content';

export const DEFAULT_SITE_CONTENT: SiteContent = {
  settings: {
    brandName: 'SahaShoot',
    logoImage: '',
    logoDisplayMode: 'both',
    faviconImage: '',
    defaultTheme: 'dark',
    heroImage: '/images/hero-cinema.jpg',
    heroEyebrow: {
      en: UI_COPY.en.hero.eyebrow,
      id: UI_COPY.id.hero.eyebrow,
    },
    heroTitleLine1: {
      en: UI_COPY.en.hero.titleLine1,
      id: UI_COPY.id.hero.titleLine1,
    },
    heroTitleItalic: {
      en: UI_COPY.en.hero.titleItalic,
      id: UI_COPY.id.hero.titleItalic,
    },
    heroTitleLine2: {
      en: UI_COPY.en.hero.titleLine2,
      id: UI_COPY.id.hero.titleLine2,
    },
    heroSubtitle: {
      en: UI_COPY.en.hero.subtitle,
      id: UI_COPY.id.hero.subtitle,
    },
    heroMetaLocation: {
      en: UI_COPY.en.hero.metaLocation,
      id: UI_COPY.id.hero.metaLocation,
    },
    heroMetaAvailability: {
      en: UI_COPY.en.hero.metaAvailability,
      id: UI_COPY.id.hero.metaAvailability,
    },
    showreelTitle: {
      en: UI_COPY.en.showreel.title,
      id: UI_COPY.id.showreel.title,
    },
    showreelSubtitle: {
      en: UI_COPY.en.showreel.subtitle,
      id: UI_COPY.id.showreel.subtitle,
    },
    showreelRuntime: {
      en: UI_COPY.en.showreel.runtime,
      id: UI_COPY.id.showreel.runtime,
    },
    showreelBadge: {
      en: UI_COPY.en.showreel.cinemaBadge,
      id: UI_COPY.id.showreel.cinemaBadge,
    },
    studioTitle: {
      en: UI_COPY.en.studio.title,
      id: UI_COPY.id.studio.title,
    },
    studioBio: {
      en: UI_COPY.en.studio.bio,
      id: UI_COPY.id.studio.bio,
    },
    studioPhoto:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=85',
    studioPhotoLabel: 'Bandung HQ · Jl. Braga',
    studioPhotoEst: 'Est. 2020',
    studioStats: UI_COPY.en.studio.stats.map((s, idx) => ({
      value: s.value,
      label: {
        en: s.label,
        id: UI_COPY.id.studio.stats[idx]?.label ?? s.label,
      },
    })),
    workflowSteps: UI_COPY.en.studio.steps.map((step, idx) => ({
      num: step.num,
      title: {
        en: step.title,
        id: UI_COPY.id.studio.steps[idx]?.title ?? step.title,
      },
      desc: {
        en: step.desc,
        id: UI_COPY.id.studio.steps[idx]?.desc ?? step.desc,
      },
    })),
    email: 'hello@sahashoot.studio',
    phone: '+62 812 2048 9104',
    whatsappNumber: '6281220489104',
    hours: {
      en: UI_COPY.en.booking.studioHours,
      id: UI_COPY.id.booking.studioHours,
    },
    branches: [
      { id: 'br-bdg', city: 'Bandung', address: 'Jl. Braga No. 88, Sumur Bandung' },
      { id: 'br-jkt', city: 'Jakarta', address: 'Kemang Raya No. 42, Jakarta Selatan' },
    ],
    footerTagline: {
      en: UI_COPY.en.footer.tagline,
      id: UI_COPY.id.footer.tagline,
    },
    footerCopyright: {
      en: UI_COPY.en.footer.rights,
      id: UI_COPY.id.footer.rights,
    },
    footerNote: 'Crafted in Bandung — 24fps & 35mm',
    socials: [
      { id: 'soc-ig', label: 'Instagram', url: 'https://instagram.com' },
      { id: 'soc-vm', label: 'Vimeo', url: 'https://vimeo.com' },
      { id: 'soc-yt', label: 'YouTube', url: 'https://youtube.com' },
      { id: 'soc-bh', label: 'Behance', url: 'https://behance.net' },
    ],
  },
  portfolio: PORTFOLIO_ITEMS,
  showreelChapters: SHOWREEL_CHAPTERS,
  packages: PACKAGES,
  addOns: ADD_ONS,
  testimonials: TESTIMONIALS,
  gearList: GEAR_LIST,
  marqueeItems: {
    en: [
      'Editorial Photography',
      'Brand Films & Commercials',
      'Intimate Wedding Cinema',
      'Live Concert Aftermovies',
      'Architectural Monographs',
      'Tabletop & Culinary Stills',
      'DaVinci Color Grading',
      '35mm Analog Commissions',
    ],
    id: [
      'Fotografi Editorial',
      'Brand Film & Komersial',
      'Sinema Pernikahan Intim',
      'Aftermovie Konser & Acara',
      'Monograf Arsitektur',
      'Fotografi Kuliner & Produk',
      'Color Grading DaVinci',
      'Komisi Film Analog 35mm',
    ],
  },
};

export const SEED_INQUIRIES: BookingInquiry[] = [
  {
    id: 'inq-seed-1',
    refId: 'SS-2026-8412',
    createdAt: '2026-12-26T09:15:00.000Z',
    name: 'Kirana Dewi & Bima',
    email: 'kirana.dewi@example.com',
    phone: '+62 811 2345 6789',
    date: '2027-03-21',
    location: 'Lembang, Bandung',
    packageId: 'signature-hybrid',
    packageName: 'Signature Narrative',
    addons: ['Handbound Linen Photo Album (30×30 cm)'],
    currency: 'IDR',
    totalAmount: 21700000,
    totalFormatted: 'Rp 21.700.000',
    notes: 'Intimate pine forest wedding with 60 guests, warm sunset ceremony.',
    status: 'new',
    adminNote: '',
  },
  {
    id: 'inq-seed-2',
    refId: 'SS-2026-7904',
    createdAt: '2026-12-22T14:40:00.000Z',
    name: 'Kopi Senja Atelier',
    email: 'brand@kopisenja.id',
    phone: '+62 813 9876 5432',
    date: '2027-01-18',
    location: 'Kemang, Jakarta',
    packageId: 'still-editorial',
    packageName: 'Editorial Still',
    addons: ['35mm Analog Film Roll Add-on (3 Rolls)'],
    currency: 'IDR',
    totalAmount: 8300000,
    totalFormatted: 'Rp 8.300.000',
    notes: 'Menu launch shoot for dark-roast espresso & pastry collection.',
    status: 'confirmed',
    adminNote: 'DP 50% diterima. Moodboard sudah disetujui tim kreatif.',
  },
];
