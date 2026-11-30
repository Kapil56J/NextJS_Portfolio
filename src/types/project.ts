export type ProjectCategory = "Trading" | "Mutual Funds & IPO" | "Real-Time Data" | "Mobile Apps";

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

/** A single engineering problem, written up from problem through to result. */
export interface CaseStudy {
  title: string;
  problem: string;
  constraints: string;
  approach: string;
  implementation: string;
  tradeoffs: string;
  result: string;
}

export interface Project {
  slug: string;
  title: string;
  /** One-line positioning shown under the title. */
  tagline: string;
  /** Short description used on cards. */
  summary: string;
  category: ProjectCategory;
  context: string;
  platforms: string[];
  role: string;
  featured: boolean;
  overview: string[];
  responsibilities: string[];
  features: string[];
  tech: string[];
  images: ProjectImage[];
  caseStudies: CaseStudy[];
  externalLink?: { label: string; href: string };
}
