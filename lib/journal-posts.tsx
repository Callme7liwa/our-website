import type { ComponentType } from "react";
import type { Locale } from "@/lib/i18n/config";
import DesigningForRefusalEn from "@/content/articles/designing-for-refusal.mdx";
import DesigningForRefusalFr from "@/content/articles/fr/designing-for-refusal.mdx";
import LatencyBudgetsEn from "@/content/articles/latency-budgets.mdx";
import LatencyBudgetsFr from "@/content/articles/fr/latency-budgets.mdx";
import SignalsOverSlidesEn from "@/content/articles/signals-over-slides.mdx";
import SignalsOverSlidesFr from "@/content/articles/fr/signals-over-slides.mdx";

const journalPostMapEn = {
  "signals-over-slides": SignalsOverSlidesEn,
  "designing-for-refusal": DesigningForRefusalEn,
  "latency-budgets": LatencyBudgetsEn,
} as const satisfies Record<string, ComponentType>;

const journalPostMapFr = {
  "signals-over-slides": SignalsOverSlidesFr,
  "designing-for-refusal": DesigningForRefusalFr,
  "latency-budgets": LatencyBudgetsFr,
} as const satisfies Record<string, ComponentType>;

export type JournalSlug = keyof typeof journalPostMapEn;

export function getJournalPost(slug: string, locale: Locale) {
  const map = locale === "fr" ? journalPostMapFr : journalPostMapEn;
  return map[slug as JournalSlug];
}
