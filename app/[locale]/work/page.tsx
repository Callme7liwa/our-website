import { WorkPortfolio } from "@/components/sections/work-portfolio";
import { WorkReviewsSection } from "@/components/sections/work-reviews";
import { RevealSection } from "@/components/ui/reveal-section";
import { getIndustries, getProjects, getReviews } from "@/lib/content/load";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { createTranslator, getMessages } from "@/lib/i18n/messages";
import type { Metadata } from "next";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const t = createTranslator(getMessages(locale));
  return {
    title: t("workPage.title"),
    description: t("workPage.metaDescription"),
    alternates: {
      canonical: `/${locale}/work`,
      languages: {
        en: "/en/work",
        fr: "/fr/work",
      },
    },
  };
}

export default async function WorkPage({ params }: Props) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const dossiers = getProjects(locale);
  const clientReviews = getReviews(locale);
  const industries = getIndustries(locale);
  const t = createTranslator(getMessages(locale));
  const workBase = `/${locale}/work`;

  return (
    <main className="pb-24 md:pb-32">
      <RevealSection className="border-b border-ghost/[0.06] pb-16 pt-24 md:pb-20 md:pt-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-volt/85">
            {t("workPage.kicker")}
          </p>
          <h1 className="mt-4 font-serif text-4xl font-normal tracking-tight text-ghost md:text-5xl">
            {t("workPage.title")}
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ghost/60 md:text-base">
            {t("workPage.lede")}
          </p>
        </div>
      </RevealSection>
      <RevealSection className="pt-16 md:pt-20">
        <WorkPortfolio
          projects={dossiers}
          industries={industries}
          workBasePath={workBase}
        />
      </RevealSection>
      <WorkReviewsSection
        reviews={clientReviews}
        heading={t("reviews.homeHeading")}
        subheading={t("reviews.homeSub")}
      />
    </main>
  );
}
