import type { IndustryGroup, IndustryId } from "@/lib/content-types";

/** Resolve display label from localized industry data (preferred). */
export function resolveIndustryLabel(
  industries: IndustryGroup[],
  id: IndustryId,
): string {
  return industries.find((g) => g.id === id)?.label ?? id;
}

/** English fallback when industries list is not in scope (legacy). */
export const industryLabel: Record<IndustryId, string> = {
  finance: "Finance",
  retail: "Retail",
  healthcare: "Healthcare",
  logistics: "Logistics",
  manufacturing: "Manufacturing",
  technology: "Technology",
  energy: "Energy & utilities",
  insurance: "Insurance",
  telecom: "Telecommunications",
  media: "Media & entertainment",
  hospitality: "Hospitality & travel",
  realestate: "Real estate",
  agriculture: "Agriculture & food",
  automotive: "Automotive",
  government: "Public sector",
  education: "Education",
  legal: "Legal",
  construction: "Construction",
  pharma: "Pharma & life sciences",
  aerospace: "Aerospace & defense",
};
