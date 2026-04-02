export type IndustryId =
  | "finance"
  | "retail"
  | "healthcare"
  | "logistics"
  | "manufacturing"
  | "technology"
  | "energy"
  | "insurance"
  | "telecom"
  | "media"
  | "hospitality"
  | "realestate"
  | "agriculture"
  | "automotive"
  | "government"
  | "education"
  | "legal"
  | "construction"
  | "pharma"
  | "aerospace";

export type Usecase = {
  title: string;
  detail: string;
};

export type IndustryGroup = {
  id: IndustryId;
  label: string;
  metric: string;
  summary: string;
  usecases: Usecase[];
};

export type UsecasesFile = {
  industries: IndustryGroup[];
};

export type ArticleMeta = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  previewImage: string;
  readingMinutes: number;
};

export type WorkProject = {
  id: string;
  title: string;
  codename: string;
  /** Verticals this engagement maps to (drives /work filters). */
  industries: IndustryId[];
  tags: string[];
  metric: string;
  summary: string;
  image: string;
  body?: string[];
};

export type WorkReview = {
  id: string;
  projectId: string | null;
  isTop?: boolean;
  rating?: number;
  period?: string;
  engagement?: string;
  budget?: string;
  highlights?: string[];
  quote: string;
  author: string;
  role: string;
  org: string;
};

export type AboutContent = {
  eyebrow: string;
  headline: string;
  lede: string;
  pillars: { title: string; body: string }[];
  servicesTitle?: string;
  services?: string[];
  skillsTitle?: string;
  skills?: string[];
  stats: { label: string; value: string }[];
};
