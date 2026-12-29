export type Lang = 'en' | 'id';

export type PortfolioCategory =
  | 'all'
  | 'wedding'
  | 'commercial'
  | 'portrait'
  | 'event'
  | 'architecture'
  | 'editorial';

export type MediaType = 'photo' | 'video';

export interface LocalizedText {
  en: string;
  id: string;
}

export interface PortfolioItem {
  id: string;
  index: string;
  title: LocalizedText;
  client: string;
  location: string;
  year: string;
  category: Exclude<PortfolioCategory, 'all'>;
  mediaType: MediaType;
  aspect: 'landscape' | 'portrait' | 'wide';
  image: string;
  duration?: string;
  camera: string;
  lens: string;
  settings: string;
  story: LocalizedText;
  deliverables: LocalizedText[];
  tags: string[];
}

export interface ShowreelChapter {
  id: string;
  timeLabel: string;
  durationSec: number;
  title: LocalizedText;
  client: string;
  location: string;
  category: LocalizedText;
  image: string;
  cameraSpec: string;
}

export interface PackageItem {
  id: string;
  code: string;
  tier: LocalizedText;
  name: LocalizedText;
  tagline: LocalizedText;
  priceIdr: number;
  priceUsd: number;
  priceNote: LocalizedText;
  popular?: boolean;
  category: 'photo' | 'video' | 'hybrid';
  turnaround: LocalizedText;
  features: LocalizedText[];
  recommendedFor: LocalizedText;
}

export interface AddOnItem {
  id: string;
  name: LocalizedText;
  priceIdr: number;
  priceUsd: number;
}

export interface TestimonialItem {
  id: string;
  quote: LocalizedText;
  author: string;
  role: LocalizedText;
  project: string;
}

export interface StudioStat {
  value: string;
  label: LocalizedText;
}

export interface WorkflowStep {
  num: string;
  title: LocalizedText;
  desc: LocalizedText;
}

export interface SocialLinkItem {
  id: string;
  label: string;
  url: string;
}

export interface StudioBranch {
  id: string;
  city: string;
  address: string;
}

export type ThemeMode = 'dark' | 'light';
export type LogoDisplayMode = 'both' | 'logo-only' | 'text-only';

export interface SiteSettings {
  brandName: string;
  logoImage: string;
  logoDisplayMode: LogoDisplayMode;
  faviconImage: string;
  defaultTheme: ThemeMode;
  heroImage: string;
  heroEyebrow: LocalizedText;
  heroTitleLine1: LocalizedText;
  heroTitleItalic: LocalizedText;
  heroTitleLine2: LocalizedText;
  heroSubtitle: LocalizedText;
  heroMetaLocation: LocalizedText;
  heroMetaAvailability: LocalizedText;
  showreelTitle: LocalizedText;
  showreelSubtitle: LocalizedText;
  showreelRuntime: LocalizedText;
  showreelBadge: LocalizedText;
  studioTitle: LocalizedText;
  studioBio: LocalizedText;
  studioPhoto: string;
  studioPhotoLabel: string;
  studioPhotoEst: string;
  studioStats: StudioStat[];
  workflowSteps: WorkflowStep[];
  email: string;
  phone: string;
  whatsappNumber: string;
  hours: LocalizedText;
  branches: StudioBranch[];
  footerTagline: LocalizedText;
  footerCopyright: LocalizedText;
  footerNote: string;
  socials: SocialLinkItem[];
}

export interface SiteContent {
  settings: SiteSettings;
  portfolio: PortfolioItem[];
  showreelChapters: ShowreelChapter[];
  packages: PackageItem[];
  addOns: AddOnItem[];
  testimonials: TestimonialItem[];
  gearList: string[];
  marqueeItems: {
    en: string[];
    id: string[];
  };
}

export type InquiryStatus = 'new' | 'contacted' | 'confirmed' | 'completed' | 'cancelled';

export interface BookingInquiry {
  id: string;
  refId: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  location: string;
  packageId: string;
  packageName: string;
  addons: string[];
  currency: 'IDR' | 'USD';
  totalAmount: number;
  totalFormatted: string;
  notes: string;
  status: InquiryStatus;
  adminNote: string;
}

export interface AdminAuthConfig {
  username: string;
  password: string;
}
