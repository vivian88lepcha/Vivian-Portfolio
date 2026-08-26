// Sanity image type (compatible with urlFor helper)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type SanityImageSource = any;

// Hero Section
export interface HeroData {
  _id: string;
  profileImage?: SanityImageSource;
  /** Cut-out objects scattered behind the hero, in placement order. */
  deskObjects?: SanityImageSource[];
  name: string;
  title: string;
  description?: string;
  highlightedText?: string;
  socialLinks?: {
    github?: string;
    linkedin?: string;
    twitter?: string;
  };
  stats?: {
    yearsExperience?: string;
    projectsCount?: string;
    locationCode?: string;
    locationName?: string;
  };
  availableForWork?: boolean;
  availabilityText?: string;
}

// Skill Category
export interface Skill {
  name: string;
  proficiency: number;
}

export interface SkillCategory {
  _id: string;
  name: string;
  slug: { current: string };
  icon?: string;
  order: number;
  skills: Skill[];
}

// Contact Section
export type SocialPlatform =
  | "github"
  | "linkedin"
  | "twitter"
  | "instagram"
  | "youtube"
  | "dribbble";

export interface SocialLink {
  platform: SocialPlatform;
  url: string;
}

export interface ContactData {
  _id: string;
  email: string;
  introText?: string;
  socialLinks?: SocialLink[];
  location?: {
    city?: string;
    country?: string;
    timezone?: string;
  };
  availabilityStatus?: {
    available?: boolean;
    message?: string;
    responseTime?: string;
  };
}

// Site Settings
export interface NavItem {
  label: string;
  href: string;
  number?: string;
}

export interface SiteSettings {
  _id: string;
  siteTitle: string;
  siteDescription?: string;
  keywords?: string[];
  ogImage?: SanityImageSource;
  navigation?: NavItem[];
  footerText?: string;
}

// Experience (existing type for reference)
export interface Experience {
  _id: string;
  company: string;
  role: string;
  description?: string;
  startDate: string;
  endDate?: string;
  current?: boolean;
  technologies?: string[];
  companyLogo?: SanityImageSource;
}

// Project (existing type for reference)
export interface Project {
  _id: string;
  title: string;
  slug: { current: string };
  description?: string;
  mainImage?: SanityImageSource;
  technologies?: string[];
  projectUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}
