import { SiteHeader } from "@/components/layout/site-header";
import { AboutSection } from "@/components/sections/about-section";
import { BusinessNavigator } from "@/components/sections/business-navigator";
import { CaseDossiers } from "@/components/sections/case-dossiers";
import { HeroSection } from "@/components/sections/hero-section";
import { WorkReviewsSection } from "@/components/sections/work-reviews";
import { RevealSection } from "@/components/ui/reveal-section";
import { LocalizedLink } from "@/components/i18n/localized-link";
import {
  getAbout,
  getIndustries,
  getProjects,
  getReviews,
} from "@/lib/content/load";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { createTranslator, getMessages } from "@/lib/i18n/messages";
import type { Metadata } from "next";

const HOME_WORK = 6;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const messages = getMessages(locale);

  return {
    title: messages.meta.siteTitle,
    description: messages.meta.siteDescription,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        fr: "/fr",
      },
    },
  };
}

export default async function Home({ params }: Props) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const prefix = `/${locale}`;
  const industries = getIndustries(locale);
  const dossiers = getProjects(locale);
  const clientReviews = getReviews(locale);
  const aboutContent = getAbout(locale);
  const messages = getMessages(locale);
  const t = createTranslator(messages);

  return (
    <div className="relative z-[1] min-h-full">
      <SiteHeader />
      <main>
        <HeroSection />

        <RevealSection id="navigator" className="py-24 md:py-32">
          <BusinessNavigator data={industries} />
        </RevealSection>

        <RevealSection id="work" className="py-24 md:pb-32 md:pt-28">
          <CaseDossiers
            projects={dossiers.slice(0, HOME_WORK)}
            workBasePath={`${prefix}/work`}
            moreHref={`${prefix}/work`}
            totalListed={dossiers.length}
            industries={industries}
            workArchiveHref={`${prefix}/work`}
          />
        </RevealSection>

        <WorkReviewsSection
          reviews={clientReviews}
          heading={t("reviews.homeHeading")}
          subheading={t("reviews.homeSub")}
        />

        <AboutSection
          content={aboutContent}
          snapshotTitle={t("about.snapshotTitle")}
          snapshotBody={t("about.snapshotBody")}
        />

        <RevealSection className="border-t border-ghost/[0.06] py-16">
          <footer className="mx-auto flex max-w-6xl flex-col gap-6 px-5 text-sm text-ghost/45 md:flex-row md:items-center md:justify-between md:px-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em]">
              © {new Date().getFullYear()} IntelliSoft Agency
            </p>
            <div className="flex max-w-md flex-col gap-2 leading-relaxed">
              <p>{t("footer.note")}</p>
              <LocalizedLink href="/markets" className="text-ghost/70 transition-colors hover:text-ghost">
                {locale === "fr" ? "Pages locales France + US" : "France + US local pages"}
              </LocalizedLink>
            </div>
          </footer>
        </RevealSection>
      </main>
    </div>
  );
}
