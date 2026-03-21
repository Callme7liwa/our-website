import { SiteHeader } from "@/components/layout/site-header";
import { AboutSection } from "@/components/sections/about-section";
import { AiJournal } from "@/components/sections/ai-journal";
import { BusinessNavigator } from "@/components/sections/business-navigator";
import { CaseDossiers } from "@/components/sections/case-dossiers";
import { HeroSection } from "@/components/sections/hero-section";
import { WorkReviewsSection } from "@/components/sections/work-reviews";
import { RevealSection } from "@/components/ui/reveal-section";
import {
  getAbout,
  getArticlesIndex,
  getIndustries,
  getProjects,
  getReviews,
} from "@/lib/content/load";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { createTranslator, getMessages } from "@/lib/i18n/messages";

const HOME_JOURNAL = 3;
const HOME_WORK = 6;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type Props = { params: Promise<{ locale: string }> };

export default async function Home({ params }: Props) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const industries = getIndustries(locale);
  const articles = getArticlesIndex(locale);
  const dossiers = getProjects(locale);
  const clientReviews = getReviews(locale);
  const aboutContent = getAbout(locale);
  const messages = getMessages(locale);
  const t = createTranslator(messages);
  const prefix = `/${locale}`;

  return (
    <div className="relative z-[1] min-h-full">
      <SiteHeader />
      <main>
        <HeroSection />

        <RevealSection id="navigator" className="py-24 md:py-32">
          <BusinessNavigator data={industries} />
        </RevealSection>

        <RevealSection id="journal" className="py-24 md:py-32">
          <AiJournal
            articles={articles.slice(0, HOME_JOURNAL)}
            articleBasePath={`${prefix}/journal`}
            moreHref={`${prefix}/journal`}
            totalListed={articles.length}
          />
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
              © {new Date().getFullYear()} NORTHLINE
            </p>
            <p className="max-w-md leading-relaxed">{t("footer.note")}</p>
          </footer>
        </RevealSection>
      </main>
    </div>
  );
}
