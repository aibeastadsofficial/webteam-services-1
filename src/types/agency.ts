export type CardTheme = "black" | "white" | "orange" | "blue";

export type ProjectCategory =
  | "E-commerce"
  | "Creative Agency"
  | "Mobile App"
  | "Corporate"
  | "Branding"
  | "SaaS Dashboard"
  | "3D Landing Page";

export interface SocialLinks {
  instagram: string;
  dribbble: string;
  behance: string;
  linkedin: string;
  x: string;
  github: string;
}

export interface SiteSettings {
  id: string;
  agencyName: string;
  tagline: string;
  heroIntro: string;
  contactEmail: string;
  phone: string;
  whatsappNumber: string;
  officeAddress: string;
  city: string;
  country: string;
  seoTitle: string;
  seoDescription: string;
  ogImage: string;
  socialLinks: SocialLinks;
  updatedAt: string;
}

export interface CompanyStat {
  id: string;
  label: string;
  value: number;
  suffix: string;
  prefix: string;
  description: string;
  sortOrder: number;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  colorTheme: CardTheme;
  features: string[];
  deliverables: string[];
  techStack: string[];
  timeline: string;
  startingPrice: string;
  sortOrder: number;
  isFeatured: boolean;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: ProjectCategory;
  year: string;
  shortDesc: string;
  challenge: string;
  solution: string;
  outcome: string;
  metrics: ProjectMetric[];
  imageUrl: string;
  hoverVideoUrl: string;
  galleryImages: string[];
  beforeImageUrl: string;
  afterImageUrl: string;
  beforeLabel: string;
  afterLabel: string;
  liveUrl: string;
  tags: string[];
  isFeatured: boolean;
  sortOrder: number;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  role: string;
  company: string;
  quote: string;
  imageUrl: string;
  projectSlug: string;
  isFeatured: boolean;
  sortOrder: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  specialty: string;
  sortOrder: number;
}

export interface MediaAsset {
  id: string;
  title: string;
  url: string;
  type: "image" | "video";
  category: string;
  altText: string;
  createdAt: string;
}

export type EnquiryStatus = "new" | "in_review" | "contacted" | "archived";

export interface EnquiryItem {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  description: string;
  status: EnquiryStatus;
  notes: string;
  createdAt: string;
}

export interface PageContent {
  slug: string;
  title: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  content: Record<string, unknown>;
  seoTitle: string;
  seoDescription: string;
  updatedAt: string;
}

export interface AgencySnapshot {
  settings: SiteSettings;
  stats: CompanyStat[];
  services: ServiceItem[];
  projects: ProjectItem[];
  testimonials: TestimonialItem[];
  team: TeamMember[];
  media: MediaAsset[];
  pages: PageContent[];
}
