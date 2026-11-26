export type Lang = "es" | "en";

export interface NavTranslations {
  experience: string;
  projects: string;
  stack: string;
  languageLabel: string;
}

export interface HeroTranslations {
  badge: string;
  greeting: string;
  role: string;
  bio: string;
  ctaContact: string;
  ctaGithub: string;
  ctaLinkedin: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
  stack: string[];
}

export interface ExperienceTranslations {
  title: string;
  subtitle: string;
  items: ExperienceItem[];
}

export interface ProjectsTranslations {
  title: string;
  subtitle: string;
  otherTitle: string;
  toolsLabel: string;
  readMore: string;
  viewRepo: string;
  viewDemo: string;
  backHome: string;
}

export interface TechCategory {
  id: "backend" | "frontend" | "data" | "infra";
  title: string;
  description: string;
  items: string[];
}

export interface TechStackTranslations {
  title: string;
  subtitle: string;
  categories: TechCategory[];
}

export interface FooterTranslations {
  tagline: string;
  rights: string;
}

export interface MetaTranslations {
  defaultTitle: string;
  description: string;
  locale: string;
}

export interface NotFoundTranslations {
  title: string;
  heading: string;
  message: string;
  backHome: string;
}

export interface Translations {
  lang: Lang;
  meta: MetaTranslations;
  nav: NavTranslations;
  hero: HeroTranslations;
  experience: ExperienceTranslations;
  projects: ProjectsTranslations;
  stack: TechStackTranslations;
  footer: FooterTranslations;
  notFound: NotFoundTranslations;
}
