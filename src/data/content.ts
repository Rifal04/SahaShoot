import type {
  AddOnItem,
  Lang,
  LocalizedText,
  PackageItem,
  PortfolioCategory,
  PortfolioItem,
  ShowreelChapter,
  TestimonialItem,
} from '../types';

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'kawah-dawn',
    index: '01',
    title: { en: 'Before the Caldera Wakes', id: 'Sebelum Kawah Terbangun' },
    client: 'Taman Langit Documentary',
    location: 'Bromo, East Java',
    year: '2026',
    category: 'editorial',
    mediaType: 'video',
    aspect: 'wide',
    image: '/images/hero-cinema.jpg',
    duration: '04:18',
    camera: 'Sony FX6 Cinema Line',
    lens: 'Cooke SP3 32mm T2.4',
    settings: '4K · 24fps · 1/48s · S-Log3',
    story: {
      en: 'A quiet short documentary following highland guides through pre-dawn volcanic mist. Captured with natural golden rim light and minimal crew to preserve the raw hush of the caldera.',
      id: 'Film dokumenter pendek yang mengikuti para pemandu dataran tinggi menembus kabut vulkanik menjelang fajar. Direkam dengan cahaya keemasan alami dan kru ramping agar kesunyian kawah tetap terasa utuh.',
    },
    deliverables: [
      { en: '4K Master Film (4:18)', id: 'Film Master 4K (4:18)' },
      { en: '60s Social Cutdowns (9:16)', id: 'Potongan Reels 60d (9:16)' },
      { en: '25 Behind-the-Scenes Stills', id: '25 Foto di Balik Layar' },
    ],
    tags: ['Documentary', 'Cinema', 'Highland'],
  },
  {
    id: 'kopi-kaldera',
    index: '02',
    title: { en: 'Ritual of Volcanic Roast', id: 'Ritual Sangrai Vulkanik' },
    client: 'Roast & Basalt Co.',
    location: 'Dago, Bandung',
    year: '2026',
    category: 'commercial',
    mediaType: 'photo',
    aspect: 'landscape',
    image: '/images/commercial-coffee.jpg',
    camera: 'Hasselblad X2D 100C',
    lens: 'XCD 90mm f/2.5V',
    settings: 'f/5.6 · 1/125s · ISO 100',
    story: {
      en: 'Chiaroscuro tabletop campaign celebrating single-origin West Java beans. Sculpted solely with a single warm tungsten fresnel and negative fill over hand-cut volcanic basalt.',
      id: 'Kampanye fotografi meja bernuansa chiaroscuro untuk biji kopi single-origin Jawa Barat. Dibentuk dengan satu lampu tungsten hangat dan negative fill di atas batu basal vulkanik.',
    },
    deliverables: [
      { en: '18 Retouched Hero Stills', id: '18 Foto Utama Ter-retouch' },
      { en: 'Packaging & Lookbook Exports', id: 'Format Kemasan & Lookbook' },
      { en: 'Raw Print-Ready TIFFs', id: 'File TIFF Siap Cetak' },
    ],
    tags: ['Product', 'Tabletop', 'Studio'],
  },
  {
    id: 'alya-dimas-wedding',
    index: '03',
    title: { en: 'Alya & Dimas — Quiet Vows', id: 'Alya & Dimas — Janji yang Sunyi' },
    client: 'Private Commission',
    location: 'Lembang, Bandung',
    year: '2026',
    category: 'wedding',
    mediaType: 'photo',
    aspect: 'landscape',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
    camera: 'Leica SL3',
    lens: 'APO-Summicron 50mm f/2',
    settings: 'f/2.2 · 1/500s · ISO 200',
    story: {
      en: 'An intimate late-afternoon celebration tucked beneath towering pines. Photographed in a calm documentary cadence—letting unhurried glances and warm light guide every frame.',
      id: 'Perayaan intim di sore hari yang teduh di bawah pepohonan pinus. Dipotret dengan ritme dokumenter yang tenang—membiarkan tatapan hangat dan cahaya senja memimpin setiap frame.',
    },
    deliverables: [
      { en: '450+ Curated Digital Stills', id: '450+ Foto Digital Terkurasi' },
      { en: 'Linen-Bound Heirloom Album', id: 'Album Fisik Berlapis Linen' },
      { en: 'Same-Day 15 Photo Preview', id: '15 Pratinjau Foto Hari-H' },
    ],
    tags: ['Wedding', 'Intimate', 'Editorial'],
  },
  {
    id: 'nadia-monograph',
    index: '04',
    title: { en: 'Nocturne in Charcoal', id: 'Nokturn dalam Arang' },
    client: 'Karsa Atelier',
    location: 'Kemang, Jakarta',
    year: '2025',
    category: 'portrait',
    mediaType: 'photo',
    aspect: 'portrait',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85',
    camera: 'Sony A7R V',
    lens: 'FE 85mm f/1.4 GM',
    settings: 'f/2.0 · 1/200s · ISO 125',
    story: {
      en: 'Lookbook portrait series exploring quiet presence and tactile tailoring. Shot with feathered tungsten key light to keep skin luminous while shadows settle naturally into obsidian.',
      id: 'Seri potret lookbook yang mengeksplorasi ketenangan dan detail jahitan. Menggunakan cahaya tungsten lembut agar warna kulit tetap hidup sementara bayangan menyatu alami.',
    },
    deliverables: [
      { en: '32 Editorial Lookbook Frames', id: '32 Frame Lookbook Editorial' },
      { en: 'Web & Print Color Profiles', id: 'Profil Warna Web & Cetak' },
      { en: 'Contact Sheet Selection', id: 'Lembar Kontak Pilihan' },
    ],
    tags: ['Portrait', 'Fashion', 'Lookbook'],
  },
  {
    id: 'senja-live-session',
    index: '05',
    title: { en: 'Midnight Resonance Tour', id: 'Tur Resonansi Tengah Malam' },
    client: 'Suara Senja Records',
    location: 'Senayan, Jakarta',
    year: '2025',
    category: 'event',
    mediaType: 'video',
    aspect: 'wide',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1400&q=85',
    duration: '03:05',
    camera: 'RED Komodo-X 6K',
    lens: 'Sirui Saturn 35mm Anamorphic',
    settings: '6K · 50fps · T2.9 · ISO 800',
    story: {
      en: 'Multi-camera live concert film and atmospheric aftermovie capturing crowd electricity through golden stage haze and analog-graded anamorphic flares.',
      id: 'Film konser multi-kamera dan aftermovie penuh atmosfer yang merekam energi penonton menembus kabut panggung keemasan dan flare lensa anamorphic.',
    },
    deliverables: [
      { en: '3-Minute Official Aftermovie', id: 'Aftermovie Resmi 3 Menit' },
      { en: 'Multi-Cam Live Performance Cut', id: 'Rekaman Penampilan Multi-Kamera' },
      { en: '120 Press-Ready Event Stills', id: '120 Foto Liputan Siap Rilis' },
    ],
    tags: ['Concert', 'Aftermovie', 'Anamorphic'],
  },
  {
    id: 'villa-sore',
    index: '06',
    title: { en: 'Concrete & Still Water', id: 'Beton & Air yang Tenang' },
    client: 'Ruang Tropis Studio',
    location: 'Ubud, Bali',
    year: '2026',
    category: 'architecture',
    mediaType: 'photo',
    aspect: 'landscape',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=85',
    camera: 'Canon EOS R5',
    lens: 'TS-E 24mm f/3.5L II',
    settings: 'f/8.0 · 2.5s · ISO 100',
    story: {
      en: 'Architectural monograph captured at blue hour as warm interior timber glow meets crisp slate twilight. Balanced perspective lines built for international design publications.',
      id: 'Monograf arsitektur yang dipotret pada blue hour saat cahaya interior kayu yang hangat berpadu dengan langit senja. Komposisi presisi untuk publikasi desain internasional.',
    },
    deliverables: [
      { en: '28 Twilight & Daylight Frames', id: '28 Foto Senja & Siang' },
      { en: 'Aerial Drone Establishing Shots', id: 'Foto Aerial Drone Lokasi' },
      { en: 'Global Commercial Usage Rights', id: 'Lisensi Komersial Global' },
    ],
    tags: ['Architecture', 'Hospitality', 'Twilight'],
  },
  {
    id: 'ember-table',
    index: '07',
    title: { en: 'Fire, Ash & Heritage Plate', id: 'Api, Abu & Hidangan Warisan' },
    client: 'Dapur Kayu Restaurant',
    location: 'Canggu, Bali',
    year: '2025',
    category: 'commercial',
    mediaType: 'photo',
    aspect: 'portrait',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=85',
    camera: 'Sony A7 IV',
    lens: 'FE 50mm f/1.2 GM',
    settings: 'f/2.8 · 1/160s · ISO 400',
    story: {
      en: 'Seasonal menu photography shaped around hearth smoke, tactile stoneware, and warm side-lighting—crafted to make guests feel the warmth of the kitchen before arriving.',
      id: 'Fotografi menu musiman yang menonjolkan asap tungku, keramik tekstur alami, dan pencahayaan samping hangat—menghadirkan suasana dapur sejak pandangan pertama.',
    },
    deliverables: [
      { en: '40 Styled Dish & Drink Stills', id: '40 Foto Hidangan & Minuman' },
      { en: 'Atmosphere & Chef Portraits', id: 'Suasana & Potret Chef' },
      { en: 'Social Media Crop Package', id: 'Paket Rasio Media Sosial' },
    ],
    tags: ['Culinary', 'Hospitality', 'Moody'],
  },
  {
    id: 'behind-the-frame',
    index: '08',
    title: { en: 'Craft of the Second Take', id: 'Ketenangan di Balik Lensa' },
    client: 'SahaShoot Film Unit',
    location: 'Braga, Bandung',
    year: '2026',
    category: 'editorial',
    mediaType: 'video',
    aspect: 'landscape',
    image: 'https://images.unsplash.com/photo-1541516160071-4bb0c5af65ba?auto=format&fit=crop&w=1200&q=85',
    duration: '02:24',
    camera: 'Sony FX3',
    lens: 'FE 35mm f/1.4 GM',
    settings: '4K · 24fps · 1/50s · ISO 640',
    story: {
      en: 'A studio anthology highlighting how light scouts, colorists, and camera operators collaborate on location to shape emotion before a single cut reaches the timeline.',
      id: 'Antologi studio yang menampilkan kolaborasi penata cahaya, colorist, dan operator kamera di lapangan untuk membangun rasa sebelum proses penyuntingan dimulai.',
    },
    deliverables: [
      { en: 'Studio Brand Film (2:24)', id: 'Film Profil Brand (2:24)' },
      { en: 'Color Grading LUT Breakdown', id: 'Dokumentasi Color Grading' },
      { en: 'Vertical Teaser Trilogy', id: 'Trilogi Teaser Vertikal' },
    ],
    tags: ['Brand Film', 'BTS', 'Production'],
  },
  {
    id: 'raka-sinta-film',
    index: '09',
    title: { en: 'Letters We Kept', id: 'Surat yang Kami Simpan' },
    client: 'Private Commission',
    location: 'Menteng, Jakarta',
    year: '2025',
    category: 'wedding',
    mediaType: 'video',
    aspect: 'landscape',
    image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=85',
    duration: '06:42',
    camera: 'ARRI Alexa Mini LF',
    lens: 'Zeiss Supreme Prime 50mm',
    settings: '4.5K · 24fps · T1.8 · LogC3',
    story: {
      en: 'A voiceover-driven wedding film built around handwritten vows, quiet morning preparations, and candlelit family toasts woven into a warm cinematic keepsake.',
      id: 'Film pernikahan berbasis narasi yang merangkai janji tulisan tangan, pagi yang tenang, dan kehangatan keluarga di bawah cahaya lilin menjadi kenangan sinematik.',
    },
    deliverables: [
      { en: 'Main Wedding Film (6–8 min)', id: 'Film Utama Pernikahan (6–8 mnt)' },
      { en: '60s Teaser Cut (4K)', id: 'Teaser 60 Detik (4K)' },
      { en: 'Full Ceremony & Speech Audio', id: 'Rekaman Penuh Akad & Sambutan' },
    ],
    tags: ['Wedding Film', 'Storytelling', 'Cinema'],
  },
];

export const SHOWREEL_CHAPTERS: ShowreelChapter[] = [
  {
    id: 'ch-01',
    timeLabel: '00:00',
    durationSec: 6,
    title: { en: 'Dawn Over Bromo Caldera', id: 'Fajar di Kawah Bromo' },
    client: 'Taman Langit Documentary',
    location: 'East Java',
    category: { en: 'Documentary Film', id: 'Film Dokumenter' },
    image: '/images/hero-cinema.jpg',
    cameraSpec: 'FX6 · Cooke SP3 32mm · 24fps',
  },
  {
    id: 'ch-02',
    timeLabel: '00:06',
    durationSec: 6,
    title: { en: 'Midnight Resonance Stage', id: 'Panggung Resonansi Malam' },
    client: 'Suara Senja Records',
    location: 'Jakarta',
    category: { en: 'Live Music & Event', id: 'Konser & Acara' },
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1400&q=85',
    cameraSpec: 'Komodo-X · 35mm Anamorphic · 50fps',
  },
  {
    id: 'ch-03',
    timeLabel: '00:12',
    durationSec: 6,
    title: { en: 'Quiet Morning Rituals', id: 'Ritual Pagi yang Tenang' },
    client: 'Roast & Basalt Co.',
    location: 'Bandung',
    category: { en: 'Commercial Campaign', id: 'Kampanye Komersial' },
    image: '/images/commercial-coffee.jpg',
    cameraSpec: 'X2D 100C · 90mm f/2.5 · Tungsten',
  },
  {
    id: 'ch-04',
    timeLabel: '00:18',
    durationSec: 6,
    title: { en: 'Letters We Kept', id: 'Surat yang Kami Simpan' },
    client: 'Raka & Sinta',
    location: 'Jakarta',
    category: { en: 'Wedding Cinema', id: 'Sinema Pernikahan' },
    image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=85',
    cameraSpec: 'Alexa Mini LF · Supreme Prime 50mm',
  },
  {
    id: 'ch-05',
    timeLabel: '00:24',
    durationSec: 6,
    title: { en: 'After Hours Architecture', id: 'Arsitektur Selepas Senja' },
    client: 'Ruang Tropis Studio',
    location: 'Bali',
    category: { en: 'Hospitality Film', id: 'Film Hospitaliti' },
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85',
    cameraSpec: 'FX3 · 24mm f/1.4 · 4K 10-bit',
  },
];

export const PACKAGES: PackageItem[] = [
  {
    id: 'still-editorial',
    code: 'PKG — 01',
    tier: { en: 'Photography', id: 'Fotografi' },
    name: { en: 'Editorial Still', id: 'Editorial Still' },
    tagline: {
      en: 'Focused photography coverage for portraits, lookbooks, products, and intimate spaces.',
      id: 'Sesi fotografi terarah untuk potret, lookbook, produk, maupun ruang interior intim.',
    },
    priceIdr: 6500000,
    priceUsd: 420,
    priceNote: { en: 'Half-day (up to 5 hrs)', id: 'Setengah hari (maks. 5 jam)' },
    category: 'photo',
    turnaround: { en: '7 business days', id: '7 hari kerja' },
    features: [
      { en: '1 Lead Photographer + Lighting Assistant', id: '1 Fotografer Utama + Asisten Lighting' },
      { en: '80+ Color-Graded High-Res Stills', id: '80+ Foto Resolusi Tinggi Ter-grading' },
      { en: 'Studio Lighting & Creative Direction', id: 'Penataan Cahaya & Arahan Kreatif' },
      { en: 'Private Online Proofing Gallery', id: 'Galeri Pemilihan Online Privat' },
      { en: '2 Rounds of Fine Retouching', id: '2 Kali Revisi Retouching' },
    ],
    recommendedFor: {
      en: 'Brands, founders, lookbooks, cafes & portraits',
      id: 'Brand lokal, lookbook, kafe & potret personal',
    },
  },
  {
    id: 'signature-hybrid',
    code: 'PKG — 02',
    tier: { en: 'Photo + Video', id: 'Foto + Video' },
    name: { en: 'Signature Narrative', id: 'Signature Narrative' },
    tagline: {
      en: 'Our flagship combined photography & cinema unit for cohesive visual storytelling.',
      id: 'Unit gabungan unggulan fotografi & sinematografi untuk cerita visual yang utuh.',
    },
    priceIdr: 18500000,
    priceUsd: 1180,
    priceNote: { en: 'Full-day (up to 10 hrs)', id: 'Sehari penuh (maks. 10 jam)' },
    popular: true,
    category: 'hybrid',
    turnaround: { en: '14 business days', id: '14 hari kerja' },
    features: [
      { en: '2 Photographers + 2 Cinematographers', id: '2 Fotografer + 2 Sinematografer' },
      { en: '350+ Edited Stills + Same-Day Preview', id: '350+ Foto Teredit + Pratinjau Hari-H' },
      { en: '4K Cinema Film (4–6 min) + 60s Teaser', id: 'Film Sinema 4K (4–6 mnt) + Teaser 60d' },
      { en: 'Licensed Score & Multi-Track Audio', id: 'Musik Berlisensi & Rekam Audio Bersih' },
      { en: 'Aerial Drone Coverage Included', id: 'Termasuk Liputan Aerial Drone' },
      { en: 'Bespoke Linen USB Box / Archival Cloud', id: 'Boks Arsip Linen USB & Cloud 1 Tahun' },
    ],
    recommendedFor: {
      en: 'Weddings, brand campaigns & flagship launches',
      id: 'Pernikahan, kampanye brand & peluncuran produk',
    },
  },
  {
    id: 'motion-cinema',
    code: 'PKG — 03',
    tier: { en: 'Videography', id: 'Videografi' },
    name: { en: 'Motion Production', id: 'Motion Production' },
    tagline: {
      en: 'Full commercial film crew crafted for brand stories, documentaries, and live events.',
      id: 'Kru produksi film komersial lengkap untuk brand film, dokumenter, dan liputan acara.',
    },
    priceIdr: 14000000,
    priceUsd: 890,
    priceNote: { en: 'Per shoot day', id: 'Per hari produksi' },
    category: 'video',
    turnaround: { en: '10–14 business days', id: '10–14 hari kerja' },
    features: [
      { en: 'Director of Photography + Gaffer + Sound', id: 'Director of Photography + Gaffer + Sound' },
      { en: 'Sony FX6 / RED Komodo-X 4K–6K Package', id: 'Paket Kamera Sony FX6 / RED Komodo-X' },
      { en: 'Pre-Production Storyboard & Shotlist', id: 'Pra-Produksi, Storyboard & Shotlist' },
      { en: 'Master Film + 3 Vertical Reels Cutdowns', id: 'Film Master + 3 Potongan Reels Vertikal' },
      { en: 'DaVinci Resolve Cinema Color Grading', id: 'Color Grading Sinema DaVinci Resolve' },
    ],
    recommendedFor: {
      en: 'Agencies, concerts, hospitality & documentaries',
      id: 'Agensi, konser, hotel/vila & film dokumenter',
    },
  },
];

export const ADD_ONS: AddOnItem[] = [
  {
    id: 'addon-drone',
    name: { en: 'FPV / 4K Aerial Drone Unit', id: 'Unit Drone Aerial 4K / FPV' },
    priceIdr: 2500000,
    priceUsd: 160,
  },
  {
    id: 'addon-album',
    name: { en: 'Handbound Linen Photo Album (30×30 cm)', id: 'Album Foto Linen Eksklusif (30×30 cm)' },
    priceIdr: 3200000,
    priceUsd: 210,
  },
  {
    id: 'addon-analog',
    name: { en: '35mm Analog Film Roll Add-on (3 Rolls)', id: 'Tambahan Foto Analog 35mm (3 Roll)' },
    priceIdr: 1800000,
    priceUsd: 115,
  },
  {
    id: 'addon-sameday',
    name: { en: 'Same-Day Express Reel Edit', id: 'Edit Reels Ekspres di Hari-H' },
    priceIdr: 3500000,
    priceUsd: 225,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-1',
    quote: {
      en: 'SahaShoot never asked us to pose stiffly. They moved through our entire wedding like quiet friends—and every frame feels warm, honest, and timeless.',
      id: 'SahaShoot tidak pernah memaksa kami bergaya kaku. Mereka hadir seperti sahabat yang tenang—dan setiap frame terasa hangat, jujur, dan tak lekang oleh waktu.',
    },
    author: 'Alya & Dimas Pratama',
    role: { en: 'Wedding Couple · Lembang', id: 'Pasangan Pengantin · Lembang' },
    project: 'Quiet Vows',
  },
  {
    id: 't-2',
    quote: {
      en: 'From moody lighting sketches to final DaVinci color delivery, their coffee campaign elevated our brand story far beyond what a standard agency shoot achieves.',
      id: 'Dari sketsa pencahayaan hingga hasil akhir color grading DaVinci, kampanye kopi mereka mengangkat cerita brand kami jauh melampaui ekspektasi.',
    },
    author: 'Reza Mahendra',
    role: { en: 'Founder · Roast & Basalt Co.', id: 'Pendiri · Roast & Basalt Co.' },
    project: 'Volcanic Roast',
  },
  {
    id: 't-3',
    quote: {
      en: 'Disciplined crew, sharp cinema instincts, and effortless communication in both Indonesian and English. Our twilight villa monograph ran globally within a week.',
      id: 'Kru yang sangat disiplin, naluri sinema tajam, serta komunikasi luwes. Monograf vila senja kami langsung tayang di publikasi internasional dalam seminggu.',
    },
    author: 'Nadia Kusuma',
    role: { en: 'Principal Architect · Ruang Tropis', id: 'Arsitek Utama · Ruang Tropis' },
    project: 'Concrete & Still Water',
  },
];

export const GEAR_LIST = [
  'ARRI Alexa Mini LF',
  'RED Komodo-X 6K',
  'Sony FX6 & FX3',
  'Hasselblad X2D 100C',
  'Leica SL3',
  'Cooke SP3 Primes',
  'DaVinci Resolve Studio',
  'DJI Inspire 3',
];

export const CATEGORY_LABELS: Record<PortfolioCategory, LocalizedText> = {
  all: { en: 'All Works', id: 'Semua Karya' },
  wedding: { en: 'Weddings', id: 'Pernikahan' },
  commercial: { en: 'Commercial', id: 'Komersial' },
  portrait: { en: 'Portrait', id: 'Potret' },
  event: { en: 'Events', id: 'Acara & Konser' },
  architecture: { en: 'Architecture', id: 'Arsitektur' },
  editorial: { en: 'Editorial', id: 'Editorial' },
};

export const UI_COPY: Record<Lang, {
  nav: { work: string; showreel: string; packages: string; studio: string; book: string };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleItalic: string;
    titleLine2: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    metaLocation: string;
    metaAvailability: string;
    scrollHint: string;
  };
  portfolio: {
    eyebrow: string;
    title: string;
    subtitle: string;
    typeAll: string;
    typePhoto: string;
    typeVideo: string;
    empty: string;
    viewCase: string;
    showingCount: (n: number) => string;
  };
  showreel: {
    eyebrow: string;
    title: string;
    subtitle: string;
    playBtn: string;
    runtime: string;
    chaptersLabel: string;
    cinemaBadge: string;
  };
  packages: {
    eyebrow: string;
    title: string;
    subtitle: string;
    popularBadge: string;
    turnaroundLabel: string;
    bestForLabel: string;
    selectBtn: string;
    selectedBtn: string;
    customNote: string;
  };
  studio: {
    eyebrow: string;
    title: string;
    bio: string;
    stats: { value: string; label: string }[];
    stepsTitle: string;
    steps: { num: string; title: string; desc: string }[];
    gearLabel: string;
  };
  testimonials: {
    eyebrow: string;
    title: string;
  };
  booking: {
    eyebrow: string;
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    dateLabel: string;
    locationLabel: string;
    locationPlaceholder: string;
    serviceLabel: string;
    addonsLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    estimateTitle: string;
    estimateBase: string;
    estimateAddons: string;
    estimateTotal: string;
    estimateNote: string;
    submitBtn: string;
    successTitle: string;
    successDesc: string;
    successRef: string;
    newBookingBtn: string;
    validationError: string;
    studioEmail: string;
    studioHours: string;
  };
  footer: {
    tagline: string;
    studiosTitle: string;
    linksTitle: string;
    connectTitle: string;
    rights: string;
  };
  lightbox: {
    client: string;
    location: string;
    year: string;
    camera: string;
    deliverables: string;
    bookSimilar: string;
    close: string;
  };
  reelModal: {
    cinemascope: string;
    standard: string;
    playing: string;
    paused: string;
    hint: string;
  };
}> = {
  en: {
    nav: {
      work: 'Selected Work',
      showreel: 'Showreel',
      packages: 'Packages',
      studio: 'Studio',
      book: 'Book a Shoot',
    },
    hero: {
      eyebrow: 'Photography & Videography House · Bandung — Jakarta',
      titleLine1: 'Quiet cinema &',
      titleItalic: 'honest stills',
      titleLine2: 'built to outlast trends.',
      subtitle:
        'SahaShoot crafts editorial photography, brand films, and intimate wedding cinema shaped by natural light, deliberate pacing, and analog texture.',
      ctaPrimary: 'Play 2026 Showreel',
      ctaSecondary: 'Explore Portfolio',
      metaLocation: '6°54′S · 107°36′E — Available Nationwide & Abroad',
      metaAvailability: 'Booking Q1–Q3 2027',
      scrollHint: 'Scroll to view archive',
    },
    portfolio: {
      eyebrow: 'Selected Archive · 2025 — 2026',
      title: 'Stories in Still & Motion',
      subtitle:
        'Filter by discipline or format. Select any frame to inspect camera metadata, lighting notes, and full project deliverables.',
      typeAll: 'All Media',
      typePhoto: 'Photography',
      typeVideo: 'Videography',
      empty: 'No works match that filter combination yet.',
      viewCase: 'Inspect Frame',
      showingCount: (n) => `${n} ${n === 1 ? 'project' : 'projects'} shown`,
    },
    showreel: {
      eyebrow: 'Feature Presentation · 2026 Reel',
      title: 'One year of light, movement & quiet tension.',
      subtitle:
        'Watch our curated director’s reel across volcanic documentaries, intimate weddings, live stages, and commercial table-tops — complete with chapter scrubbing and cinemascope matte preview.',
      playBtn: 'Launch Cinema Reel',
      runtime: '00:30 PREVIEW · 4K MASTER',
      chaptersLabel: 'Jump to Chapter',
      cinemaBadge: '2.39:1 Anamorphic Ready',
    },
    packages: {
      eyebrow: 'Investment & Production Tiers',
      title: 'Transparent Packages',
      subtitle:
        'Tailored scopes for intimate commissions and commercial sets alike. Choose a base tier below to pre-fill our booking estimator.',
      popularBadge: 'Most Requested',
      turnaroundLabel: 'Delivery',
      bestForLabel: 'Ideal for',
      selectBtn: 'Select Package',
      selectedBtn: 'Selected for Booking',
      customNote:
        'Need multi-day travel, cast sourcing, or full commercial agency production? Mention it in the booking notes for a bespoke treatment.',
    },
    studio: {
      eyebrow: 'About SahaShoot',
      title: 'Named after the Sundanese word “Saha” — meaning who.',
      bio: 'Because every compelling photograph or film begins with the people inside the frame. Founded in Bandung and working between Jakarta, Bali, and abroad, our collective blends fine-art stillness with disciplined cinema craft.',
      stats: [
        { value: '140+', label: 'Stories Captured' },
        { value: '6 Yrs', label: 'Studio Practice' },
        { value: '48 Hr', label: 'Inquiry Response' },
        { value: '4K–6K', label: 'Cinema Pipeline' },
      ],
      stepsTitle: 'Production Workflow',
      steps: [
        {
          num: '01',
          title: 'Discovery & Mood',
          desc: 'We align on visual references, locations, light timing, and tone before locking a single date.',
        },
        {
          num: '02',
          title: 'Production Day',
          desc: 'A calm, well-rehearsed crew guides composition and audio without ever interrupting authentic moments.',
        },
        {
          num: '03',
          title: 'Edit & Color Grade',
          desc: 'Hand-paced timeline edits and film-emulated DaVinci color grading for cohesive warmth across photo and video.',
        },
        {
          num: '04',
          title: 'Curated Delivery',
          desc: 'Private gallery downloads, 4K master streams, print-ready TIFFs, and optional linen archival keepsakes.',
        },
      ],
      gearLabel: 'In Our Flight Cases',
    },
    testimonials: {
      eyebrow: 'Client Notes',
      title: 'Words from People We’ve Framed',
    },
    booking: {
      eyebrow: 'Reserve a Production Date',
      title: 'Let’s make something lasting.',
      subtitle:
        'Share your date, location, and creative direction. You’ll receive a tailored PDF treatment, availability confirmation, and exact quote within 48 hours.',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Raka Wijaya',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@domain.com',
      phoneLabel: 'WhatsApp / Phone',
      phonePlaceholder: '+62 812 xxxx xxxx',
      dateLabel: 'Preferred Shoot Date',
      locationLabel: 'City / Venue',
      locationPlaceholder: 'Bandung, Jakarta, Bali…',
      serviceLabel: 'Production Package',
      addonsLabel: 'Optional Add-Ons',
      notesLabel: 'Project Story & References',
      notesPlaceholder:
        'Tell us about the occasion, brand goals, preferred mood, or any link to references…',
      estimateTitle: 'Estimated Scope',
      estimateBase: 'Selected Package',
      estimateAddons: 'Add-Ons',
      estimateTotal: 'Estimated Total',
      estimateNote: 'Estimate excludes out-of-town travel & permits when applicable. No payment due today.',
      submitBtn: 'Submit Booking Inquiry',
      successTitle: 'Inquiry Received — Thank You',
      successDesc:
        'Your creative brief has been saved and logged for our producer. We will reach out with availability and a tailored moodboard within 48 hours.',
      successRef: 'Reference ID',
      newBookingBtn: 'Submit Another Inquiry',
      validationError: 'Please fill in your name, email, and preferred shoot date.',
      studioEmail: 'hello@sahashoot.studio',
      studioHours: 'Mon – Sat · 09:00 – 18:00 WIB',
    },
    footer: {
      tagline: 'Editorial photography & cinema house crafting unhurried visual stories across Indonesia.',
      studiosTitle: 'Studios',
      linksTitle: 'Navigation',
      connectTitle: 'Direct Contact',
      rights: '© 2026 SahaShoot Studio. All visual works reserved.',
    },
    lightbox: {
      client: 'Client',
      location: 'Location',
      year: 'Year',
      camera: 'Camera & Specs',
      deliverables: 'Deliverables',
      bookSimilar: 'Book Similar Style',
      close: 'Close',
    },
    reelModal: {
      cinemascope: '2.39:1 Matte',
      standard: '16:9 Full',
      playing: 'PLAYING',
      paused: 'PAUSED',
      hint: 'Space to play/pause · Arrow keys to jump chapters · Esc to close',
    },
  },
  id: {
    nav: {
      work: 'Portofolio',
      showreel: 'Showreel',
      packages: 'Paket',
      studio: 'Studio',
      book: 'Pesan Sesi',
    },
    hero: {
      eyebrow: 'Rumah Fotografi & Videografi · Bandung — Jakarta',
      titleLine1: 'Sinema tenang &',
      titleItalic: 'foto yang jujur',
      titleLine2: 'melampaui tren sesaat.',
      subtitle:
        'SahaShoot merancang fotografi editorial, brand film, dan sinema pernikahan intim dengan cahaya alami, ritme yang matang, dan tekstur analog.',
      ctaPrimary: 'Putar Showreel 2026',
      ctaSecondary: 'Jelajahi Karya',
      metaLocation: '6°54′S · 107°36′E — Melayani Seluruh Indonesia & Mancanegara',
      metaAvailability: 'Jadwal Terbuka Q1–Q3 2027',
      scrollHint: 'Gulir untuk melihat arsip',
    },
    portfolio: {
      eyebrow: 'Arsip Terpilih · 2025 — 2026',
      title: 'Cerita dalam Diam & Gerak',
      subtitle:
        'Saring berdasarkan kategori atau format. Klik karya mana saja untuk melihat metadata kamera, catatan cahaya, dan hasil akhir proyek.',
      typeAll: 'Semua Media',
      typePhoto: 'Fotografi',
      typeVideo: 'Videografi',
      empty: 'Belum ada karya yang sesuai dengan kombinasi filter tersebut.',
      viewCase: 'Lihat Detail',
      showingCount: (n) => `${n} karya ditampilkan`,
    },
    showreel: {
      eyebrow: 'Presentasi Utama · Reel 2026',
      title: 'Satu tahun cahaya, gerak & rasa yang hening.',
      subtitle:
        'Saksikan kurasi reel sutradara kami dari dokumenter vulkanik, pernikahan intim, panggung konser, hingga kampanye komersial — lengkap dengan lompatan bab dan mode layar lebar.',
      playBtn: 'Putar Layar Sinema',
      runtime: 'PRATINJAU 00:30 · MASTER 4K',
      chaptersLabel: 'Pilih Adegan',
      cinemaBadge: 'Format Anamorphic 2.39:1',
    },
    packages: {
      eyebrow: 'Investasi & Pilihan Produksi',
      title: 'Paket Transparan',
      subtitle:
        'Dirancang fleksibel untuk kebutuhan intim maupun produksi komersial. Pilih paket di bawah untuk mengisi otomatis estimasi pemesanan.',
      popularBadge: 'Paling Diminati',
      turnaroundLabel: 'Estimasi Kirim',
      bestForLabel: 'Cocok untuk',
      selectBtn: 'Pilih Paket Ini',
      selectedBtn: 'Terpilih untuk Booking',
      customNote:
        'Butuh produksi multi-hari, pencarian talenta, atau perjalanan luar kota? Tuliskan pada catatan pemesanan untuk penawaran khusus.',
    },
    studio: {
      eyebrow: 'Tentang SahaShoot',
      title: 'Diambil dari kata Sunda “Saha” — yang berarti siapa.',
      bio: 'Karena setiap foto atau film yang bermakna selalu berawal dari siapa yang ada di dalam frame. Lahir di Bandung dan berkarya lintas Jakarta, Bali, hingga mancanegara, kolektif kami memadukan ketenangan fotografi seni dengan disiplin sinema.',
      stats: [
        { value: '140+', label: 'Cerita Terabadikan' },
        { value: '6 Thn', label: 'Pengalaman Studio' },
        { value: '48 Jam', label: 'Respons Produser' },
        { value: '4K–6K', label: 'Alur Kerja Sinema' },
      ],
      stepsTitle: 'Alur Produksi',
      steps: [
        {
          num: '01',
          title: 'Diskusi & Moodboard',
          desc: 'Menyelaraskan referensi visual, lokasi, waktu cahaya terbaik, serta karakter warna sebelum mengunci tanggal.',
        },
        {
          num: '02',
          title: 'Hari Produksi',
          desc: 'Kru yang tenang dan terstruktur mengarahkan komposisi serta audio tanpa merusak momen autentik Anda.',
        },
        {
          num: '03',
          title: 'Editing & Color Grade',
          desc: 'Penyuntingan ritme visual yang halus dengan color grading DaVinci bernuansa film agar foto dan video serasi.',
        },
        {
          num: '04',
          title: 'Pengiriman Terkurasi',
          desc: 'Akses galeri unduhan privat, streaming master 4K, file siap cetak, serta opsi album linen fisik eksklusif.',
        },
      ],
      gearLabel: 'Perangkat Andalan Kami',
    },
    testimonials: {
      eyebrow: 'Catatan Klien',
      title: 'Cerita dari Mereka yang Pernah Kami Potret',
    },
    booking: {
      eyebrow: 'Pesan Tanggal Produksi',
      title: 'Mari abadikan sesuatu yang bermakna.',
      subtitle:
        'Bagikan tanggal, lokasi, dan gambaran cerita Anda. Produser kami akan mengirimkan konfirmasi jadwal, moodboard awal, dan estimasi pasti dalam 48 jam.',
      nameLabel: 'Nama Lengkap',
      namePlaceholder: 'cth. Raka Wijaya',
      emailLabel: 'Alamat Email',
      emailPlaceholder: 'nama@domain.com',
      phoneLabel: 'WhatsApp / Telepon',
      phonePlaceholder: '+62 812 xxxx xxxx',
      dateLabel: 'Rencana Tanggal Sesi',
      locationLabel: 'Kota / Lokasi',
      locationPlaceholder: 'Bandung, Jakarta, Bali…',
      serviceLabel: 'Pilih Paket Produksi',
      addonsLabel: 'Layanan Tambahan (Opsional)',
      notesLabel: 'Cerita Proyek & Referensi',
      notesPlaceholder:
        'Ceritakan kebutuhan acara, target brand, nuansa yang diinginkan, atau tautan referensi visual…',
      estimateTitle: 'Estimasi Biaya',
      estimateBase: 'Paket Terpilih',
      estimateAddons: 'Tambahan',
      estimateTotal: 'Total Estimasi',
      estimateNote: 'Estimasi belum termasuk akomodasi luar kota & perizinan lokasi bila diperlukan. Belum ada pembayaran hari ini.',
      submitBtn: 'Kirim Permintaan Jadwal',
      successTitle: 'Permintaan Diterima — Terima Kasih',
      successDesc:
        'Brief kreatif Anda telah tercatat untuk produser kami. Kami akan menghubungi Anda dengan ketersediaan jadwal serta referensi awal dalam 48 jam.',
      successRef: 'ID Referensi',
      newBookingBtn: 'Buat Permintaan Baru',
      validationError: 'Mohon lengkapi nama, email, dan rencana tanggal sesi terlebih dahulu.',
      studioEmail: 'hello@sahashoot.studio',
      studioHours: 'Sen – Sab · 09:00 – 18:00 WIB',
    },
    footer: {
      tagline: 'Rumah fotografi editorial & sinema yang merangkai cerita visual tanpa tergesa di seluruh Indonesia.',
      studiosTitle: 'Studio Kami',
      linksTitle: 'Navigasi',
      connectTitle: 'Kontak Langsung',
      rights: '© 2026 SahaShoot Studio. Seluruh karya visual dilindungi.',
    },
    lightbox: {
      client: 'Klien',
      location: 'Lokasi',
      year: 'Tahun',
      camera: 'Kamera & Teknis',
      deliverables: 'Hasil Akhir',
      bookSimilar: 'Pesan Gaya Serupa',
      close: 'Tutup',
    },
    reelModal: {
      cinemascope: 'Matte 2.39:1',
      standard: 'Penuh 16:9',
      playing: 'MEMUTAR',
      paused: 'JEDA',
      hint: 'Spasi untuk putar/jeda · Panah untuk ganti adegan · Esc untuk tutup',
    },
  },
};
