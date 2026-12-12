/**
 * Structured site content. Text lives in the i18n files (referenced by key);
 * this file only holds keys and non-translatable data (icons, links, numbers).
 */

export interface ServiceItem {
  key: string;      // i18n namespace under "services"
  icon: IconName;
}

export interface ServiceSection {
  key: string;              // i18n namespace under "servicePages.<slug>.sections"
  kind: 'text' | 'cards' | 'chips' | 'steps' | 'faq';
  items: string[];          // i18n keys inside that namespace
  icons?: IconName[];       // 'cards' only, parallel to items
  lead?: boolean;
}

export interface ServicePage {
  slug: string;
  icon: IconName;           // shown in the hero eyebrow row
  sections: ServiceSection[];
}

export interface MegaLink {
  key: string;          // i18n key under "nav.mega.links"
  path: (lang: string) => string[];
}

export interface CarePlan {
  key: string;       // i18n namespace under "care.plans.items"
  price: number;     // monthly price in EGP
  features: string[];// i18n keys under "care.plans.items.<key>.features"
  featured: boolean; // the highlighted middle plan
}

export interface CareReason {
  key: string;       // i18n namespace under "care.reasons.items"
  icon: IconName;
}

export interface ProjectItem {
  key: string;      // i18n namespace under "projects.items"
  slug: string | null;  // detail-page slug; null = the card links straight to `url`
  category: 'suite' | 'website' | 'webapp' | 'mobileweb' | 'platform';
  url: string;
  image: string | null; // card thumbnail served from public/
  tags: string[];   // i18n keys under "projects.items.<key>.tags"
  accent: string;   // gradient accent used when there is no image
}

export interface ProjectSection {
  key: string;            // i18n namespace under "projectDetail.items.<project>.sections"
  kind: 'text' | 'list';  // paragraphs, or a ticked bullet list
  items: string[];        // i18n keys inside that namespace
}

export interface ProjectDetail {
  key: string;      // matches the ProjectItem key
  slug: string;
  year?: string;
  gallery: string[];  // image paths served from public/
  links: { visit?: string; googlePlay?: string; appStore?: string };
  sections: ProjectSection[];
}

export interface Partner {
  key: string;   // i18n namespace under 'projects.items' — supplies the display name
  slug: string;  // detail-page slug, for the router link
  logo: string;  // square logo served from public/
}

export interface Pillar {
  key: string;      // i18n namespace under "about.pillars"
  icon: IconName;
}

export interface JourneyStep {
  key: string;      // i18n namespace under "journey.steps"
  emoji: string;
  x: number;        // % along the arc, measured from the reading-start edge
  y: number;        // % up from the arc baseline
}

export interface JourneyPromise {
  key: string;      // i18n namespace under "journey.promises"
  emoji: string;
}

export interface Solution {
  key: string;      // i18n namespace under "solutions.items"
  icon: IconName;   // shown on the tab that selects this solution
  image: string;
  chips: string[];  // i18n keys under "solutions.items.<key>.chips"
  points: string[]; // i18n keys under "solutions.items.<key>.points"
}

export interface CaseStudy {
  name: string;
  sectorKey: string;   // i18n key under "results.sectors"
  sales: number;
  engagement: number;
  awareness: number;
}

export interface StatItem {
  value: number;
  suffix: string;
  key: string;      // i18n key under "stats"
}

export interface TechItem {
  name: string;
}

export type IconName =
  | 'home' | 'grid' | 'code' | 'server' | 'megaphone' | 'chart' | 'palette' | 'compass'
  | 'devices' | 'automation' | 'target' | 'cloud' | 'database'
  | 'spark' | 'gauge' | 'handshake' | 'check' | 'shield' | 'globe'
  | 'calendar' | 'link' | 'share' | 'copy' | 'chevron' | 'tag'
  | 'google-play' | 'apple' | 'whatsapp' | 'telegram' | 'x' | 'facebook';

export const SERVICES: ServiceItem[] = [
  { key: 'software',   icon: 'code' },
  { key: 'it',         icon: 'server' },
  { key: 'marketing',  icon: 'megaphone' },
  { key: 'analytics',  icon: 'chart' },
  { key: 'design',     icon: 'palette' },
  { key: 'consulting', icon: 'compass' },
  { key: 'automation', icon: 'automation' },
  { key: 'erp',        icon: 'database' },
];

export const SERVICES_MEGA_LINKS: MegaLink[] = [
  { key: 'care',      path: (l) => ['/', l, 'services', 'care'] },
  { key: 'software',  path: (l) => ['/', l, 'services'] },
  { key: 'security',  path: (l) => ['/', l, 'services'] },
  { key: 'erp',       path: (l) => ['/', l, 'services'] },
  { key: 'marketing', path: (l) => ['/', l, 'services'] },
  { key: 'all',       path: (l) => ['/', l, 'services'] },
];

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: 'web',
    icon: 'code',
    sections: [
      { key: 'intro',   kind: 'text',  items: ['p1', 'p2', 'p3'] },
      { key: 'offer',   kind: 'cards', items: ['corporate', 'ecommerce', 'platforms', 'landing'],
        icons: ['globe', 'tag', 'grid', 'target'] },
      { key: 'sectors', kind: 'chips', items: ['ecommerce', 'education', 'health', 'realestate', 'food', 'corporate', 'gov'], lead: true },
      { key: 'why',     kind: 'cards', items: ['experience', 'responsive', 'seo', 'speed', 'security', 'cms', 'support'],
        icons: ['spark', 'devices', 'chart', 'gauge', 'shield', 'palette', 'handshake'] },
      { key: 'tech',    kind: 'cards', items: ['frontend', 'backend', 'mobile', 'db', 'cloud'],
        icons: ['code', 'server', 'devices', 'database', 'cloud'], lead: true },
      { key: 'process', kind: 'steps', items: ['discovery', 'design', 'build', 'test', 'launch', 'support'] },
      { key: 'related', kind: 'text',  items: ['p1'] },
      { key: 'faq',     kind: 'faq',   items: ['duration', 'cost', 'seo', 'mobile', 'ecommerce', 'selfManage', 'hosting', 'afterLaunch'] },
    ],
  },
  {
    slug: 'security',
    icon: 'shield',
    sections: [
      { key: 'intro',   kind: 'text',  items: ['p1', 'p2'] },
      { key: 'offer',   kind: 'cards', items: ['scan', 'pentest', 'appsec', 'netsec', 'data', 'monitor', 'cleanup', 'consult'],
        icons: ['target', 'shield', 'code', 'server', 'database', 'gauge', 'spark', 'compass'] },
      { key: 'sectors', kind: 'chips', items: ['ecommerce', 'health', 'education', 'corporate', 'gov'], lead: true },
      { key: 'why',     kind: 'cards', items: ['experience', 'team', 'privacy', 'reports', 'proactive', 'ongoing'],
        icons: ['spark', 'handshake', 'shield', 'chart', 'target', 'gauge'] },
      { key: 'process', kind: 'steps', items: ['assess', 'pentest', 'fix', 'monitor'] },
      { key: 'related', kind: 'text',  items: ['p1'] },
      { key: 'faq',     kind: 'faq',   items: ['pentest', 'frequency', 'hacked', 'cost', 'scope', 'report', 'duration'] },
    ],
  },
];

export function servicePageBySlug(slug: string): ServicePage | undefined {
  return SERVICE_PAGES.find((p) => p.slug === slug);
}

export const CARE_PLANS: CarePlan[] = [
  { key: 'basic',    price: 1269, featured: false, features: ['monitoring','errorLog','updates','smallFixes','report','anyPlatform','tickets'] },
  { key: 'pro',      price: 2734, featured: true,  features: ['monitoring','errorLog','fullReview','securityScan','fixes','report','priority'] },
  { key: 'business', price: 4395, featured: false, features: ['monitoring','audit','breach','extendedFixes','securityTriage','report','priorityWhatsapp'] },
];

export const CARE_REASONS: CareReason[] = [
  { key: 'anyPlatform', icon: 'devices' },
  { key: 'monitoring',  icon: 'gauge' },
  { key: 'earlyDetect', icon: 'target' },
  { key: 'breach',      icon: 'shield' },
  { key: 'reporting',   icon: 'chart' },
  { key: 'team',        icon: 'handshake' },
];

export const CARE_PERKS: string[] = ['report', 'noLockIn', 'payment', 'response'];

export const CARE_FAQ: string[] = ['platform', 'vsHosting', 'scope', 'overage'];

export const PARTNERS: Partner[] = [
  { key: 'insta-souq', slug: 'insta-souq', logo: '/partners/insta-souq.webp' },
  { key: 'stride', slug: 'stride', logo: '/partners/stride.webp' },
  { key: 'workwise', slug: 'workwise', logo: '/partners/workwise.webp' },
  { key: 'zahra-egypt', slug: 'zahra-egypt', logo: '/partners/zahra-egypt.webp' },
];

export const PROJECTS: ProjectItem[] = [
  {
    key: 'insta-souq',
    slug: 'insta-souq',
    category: 'suite',
    url: 'https://instaelsouq.com/',
    image: '/projects/insta-souq/cover.webp',
    tags: ['app', 'web', 'dash'],
    accent: 'linear-gradient(135deg,#6aa42f,#3f7a1a)',
  },
  {
    key: 'stride',
    slug: 'stride',
    category: 'platform',
    url: 'https://play.google.com/store/apps/details?id=co.itplus.stride&hl=ar',
    image: '/projects/stride/cover.webp',
    tags: ['app', 'dash'],
    accent: 'linear-gradient(135deg,#22c07a,#0f7a4c)',
  },
  {
    key: 'workwise',
    slug: 'workwise',
    category: 'platform',
    url: 'https://workwiseegy.com/',
    image: '/projects/workwise/cover.webp',
    tags: ['web', 'dash'],
    accent: 'linear-gradient(135deg,#1a63bf,#0d3f7f)',
  },
  {
    key: 'zahra-egypt',
    slug: 'zahra-egypt',
    category: 'suite',
    url: 'https://zahraegypt.com/',
    image: '/projects/zahra-egypt/cover.webp',
    tags: ['app', 'web', 'dash'],
    accent: 'linear-gradient(135deg,#e0264a,#a8102f)',
  },
];

export const PROJECT_DETAILS: ProjectDetail[] = [
  {
    key: 'insta-souq',
    slug: 'insta-souq',
    year: '2025',
    gallery: [
      '/projects/insta-souq/shot-1.webp',
      '/projects/insta-souq/shot-2.webp',
      '/projects/insta-souq/shot-3.webp',
    ],
    links: {
      visit: 'https://instaelsouq.com/',
      googlePlay: 'https://play.google.com/store/apps/details?id=co.itplus.dalilelsouqapp&hl=en',
      appStore:
        'https://apps.apple.com/eg/app/%D8%A7%D9%86%D8%B3%D8%AA%D8%A7-%D8%A7%D9%84%D8%B3%D9%88%D9%82-%D8%B3%D9%87%D9%84%D9%86%D8%A7-%D8%B9%D9%84%D9%8A%D9%83-%D8%A7%D9%84%D8%B3%D9%88%D9%82/id6503652755',
    },
    sections: [
      { key: 'about', kind: 'text', items: ['p1', 'p2', 'p3'] },
      { key: 'features', kind: 'list', items: ['f1', 'f2', 'f3', 'f4', 'f5', 'f6'] },
    ],
  },
  {
    key: 'stride',
    slug: 'stride',
    year: '2026',
    gallery: ['/projects/stride/shot-1.webp'],
    links: {
      googlePlay: 'https://play.google.com/store/apps/details?id=co.itplus.stride&hl=ar',
      appStore: 'https://apps.apple.com/us/app/stride/id6759954902',
    },
    sections: [
      { key: 'about', kind: 'text', items: ['p1', 'p2', 'p3'] },
      { key: 'capabilities', kind: 'list', items: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'] },
      { key: 'modules', kind: 'text', items: ['p1', 'p2', 'p3', 'p4'] },
      { key: 'tech', kind: 'list', items: ['t1', 't2', 't3', 't4', 't5'] },
      { key: 'challenge', kind: 'text', items: ['p1'] },
      { key: 'why', kind: 'list', items: ['w1', 'w2', 'w3', 'w4', 'w5', 'w6'] },
    ],
  },
  {
    key: 'workwise',
    slug: 'workwise',
    year: '2026',
    gallery: [
      '/projects/workwise/shot-1.webp',
      '/projects/workwise/shot-2.webp',
      '/projects/workwise/shot-3.webp',
      '/projects/workwise/shot-4.webp',
    ],
    links: { visit: 'https://workwiseegy.com/' },
    sections: [
      { key: 'about', kind: 'text', items: ['p1', 'p2', 'p3'] },
      { key: 'capabilities', kind: 'list', items: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'] },
      { key: 'modules', kind: 'text', items: ['p1', 'p2', 'p3', 'p4'] },
      { key: 'tech', kind: 'list', items: ['t1', 't2', 't3', 't4', 't5'] },
      { key: 'why', kind: 'list', items: ['w1', 'w2', 'w3', 'w4', 'w5'] },
    ],
  },
  {
    key: 'zahra-egypt',
    slug: 'zahra-egypt',
    gallery: [
      '/projects/zahra-egypt/shot-1.webp',
      '/projects/zahra-egypt/shot-2.webp',
      '/projects/zahra-egypt/shot-3.webp',
      '/projects/zahra-egypt/shot-4.webp',
    ],
    links: {
      visit: 'https://zahraegypt.com/',
      googlePlay: 'https://play.google.com/store/apps/details?id=app.zahra.egypt',
      appStore: 'https://apps.apple.com/eg/app/zahra-eg/id6448218709',
    },
    sections: [
      { key: 'about', kind: 'text', items: ['p1', 'p2', 'p3'] },
      { key: 'features', kind: 'list', items: ['f1','f2','f3','f4','f5','f6','f7','f8','f9','f10','f11','f12','f13'] },
      { key: 'challenge', kind: 'text', items: ['p1'] },
      { key: 'why', kind: 'list', items: ['w1','w2','w3','w4','w5'] },
    ],
  },
];

export function projectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function projectDetailBySlug(slug: string): ProjectDetail | undefined {
  return PROJECT_DETAILS.find((d) => d.slug === slug);
}

export const PILLARS: Pillar[] = [
  { key: 'innovation',  icon: 'spark' },
  { key: 'performance', icon: 'gauge' },
  { key: 'human',       icon: 'handshake' },
];

/** Six milestones plotted along the rising arc in the journey section. */
export const JOURNEY_STEPS: JourneyStep[] = [
  { key: 'idea',      emoji: '💡', x: 7,    y: 18.7 },
  { key: 'design',    emoji: '✏️', x: 22.5, y: 20.3 },
  { key: 'build',     emoji: '💻', x: 38,   y: 25.2 },
  { key: 'hosting',   emoji: '☁️', x: 53.5, y: 33.3 },
  { key: 'marketing', emoji: '📢', x: 69,   y: 44.7 },
  { key: 'launch',    emoji: '🚀', x: 84.5, y: 59.3 },
];

export const JOURNEY_PROMISES: JourneyPromise[] = [
  { key: 'support',     emoji: '🎧' },
  { key: 'onTime',      emoji: '⏱️' },
  { key: 'transparent', emoji: '📋' },
  { key: 'team',        emoji: '👥' },
];

/** Illustrated deep-dive blocks: what we build, one offer per block. */
export const SOLUTIONS: Solution[] = [
  {
    key: 'security',
    icon: 'shield',
    image: '/solution-security.webp',
    chips: ['ssl', 'servers', 'backup', 'monitoring'],
    points: ['review', 'setup', 'recovery'],
  },
  {
    key: 'mobile',
    icon: 'devices',
    image: '/solution-mobile.webp',
    chips: ['ios', 'android', 'push', 'ux'],
    points: ['journey', 'architecture', 'launch'],
  },
  {
    key: 'website',
    icon: 'globe',
    image: '/solution-website.webp',
    chips: ['design', 'dashboard', 'web', 'seo'],
    points: ['structure', 'conversion', 'content'],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  { name: 'Case Study 01',     sectorKey: 'furniture',  sales: 55, engagement: 75, awareness: 89 },
  { name: 'Case Study 02',     sectorKey: 'consulting', sales: 52, engagement: 72, awareness: 88 },
  { name: 'Case Study 03',     sectorKey: 'supply',     sales: 53, engagement: 74, awareness: 92 },
  { name: 'Case Study 04',     sectorKey: 'fashion',    sales: 51, engagement: 73, awareness: 89 },
  { name: 'Case Study 05',     sectorKey: 'bakery',     sales: 54, engagement: 76, awareness: 91 },
];

export const STATS: StatItem[] = [
  { value: 31, suffix: '',  key: 'clients' },
  { value: 43, suffix: '',  key: 'experts' },
  { value: 135, suffix: '+', key: 'projects' },
  { value: 13, suffix: '+', key: 'years' },
];

export const TECH_STACK: TechItem[] = [
  { name: 'Linux' }, { name: 'Odoo' }, { name: 'Microsoft' },
  { name: 'Flutter' }, { name: 'React' }, { name: 'Laravel' },
  { name: 'PHP' }, { name: 'Angular' }, { name: 'Node.js' },
];

/** Contact constants (shared across contact section, footer, whatsapp fab). */
export const CONTACT = {
  email: 'contact@nexora.com',
  phone: '+20 12 7538 8239',
  phoneRaw: '201275388239',
  whatsapp: 'https://wa.me/201275388239',
  instagram: 'https://instagram.com/nexora',
  facebook: 'https://facebook.com/nexora',
  tiktok: 'https://www.tiktok.com/@nexora',
  linkedin: 'https://www.linkedin.com/company/nexora',
} as const;

/** Web3Forms access key — get it from web3forms.com, delivered to the target inbox. */
export const WEB3FORMS_ACCESS_KEY = 'd0fe7a25-b4ff-4e78-bcfe-2a9c6ad23d02';
