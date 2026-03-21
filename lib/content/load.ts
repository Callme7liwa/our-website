import type { Locale } from "@/lib/i18n/config";
import aboutEn from "@/content/about.en.json";
import aboutFr from "@/content/about.fr.json";
import articlesIndexEn from "@/content/articles/index.en.json";
import articlesIndexFr from "@/content/articles/index.fr.json";
import usecasesEn from "@/content/usecases.json";
import usecasesFr from "@/content/usecases.fr.json";
import projectsEn from "@/content/work/projects.json";
import projectsFr from "@/content/work/projects.fr.json";
import reviewsEn from "@/content/work/reviews.json";
import reviewsFr from "@/content/work/reviews.fr.json";
import type {
  AboutContent,
  ArticleMeta,
  IndustryGroup,
  UsecasesFile,
  WorkProject,
  WorkReview,
} from "@/lib/content-types";

export function getAbout(locale: Locale): AboutContent {
  return (locale === "fr" ? aboutFr : aboutEn) as AboutContent;
}

export function getArticlesIndex(locale: Locale): ArticleMeta[] {
  return (locale === "fr" ? articlesIndexFr : articlesIndexEn) as ArticleMeta[];
}

export function getUsecases(locale: Locale): UsecasesFile {
  return (locale === "fr" ? usecasesFr : usecasesEn) as UsecasesFile;
}

export function getIndustries(locale: Locale): IndustryGroup[] {
  return getUsecases(locale).industries;
}

export function getProjects(locale: Locale): WorkProject[] {
  return (locale === "fr" ? projectsFr : projectsEn) as WorkProject[];
}

export function getReviews(locale: Locale): WorkReview[] {
  return (locale === "fr" ? reviewsFr : reviewsEn) as WorkReview[];
}
