export interface ApiResponse<T = unknown> {
  data?: T;
  error?: string;
  message?: string;
}

export interface ProgramWithStats {
  id: string;
  slug: string;
  title: string;
  trackSlug: string;
  trackName: string;
  tier: string;
  durationWeeks: number;
  priceInr: number;
  originalPriceInr?: number | null;
  description: string;
  highlights: string[];
  syllabus: Array<{ module: string; topics: string[] }>;
  techStack: string[];
  batchStart?: string | null;
}

export interface TutorialWithModule {
  id: string;
  trackSlug: string;
  articleSlug: string;
  title: string;
  excerpt: string;
  difficulty: string;
  readMinutes: number;
  isPreview: boolean;
  order: number;
  tags: string[];
  module: { title: string; slug: string };
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}
