import { AiJournal } from "@/components/sections/ai-journal";
import { RevealSection } from "@/components/ui/reveal-section";
import { getArticlesIndex } from "@/lib/content/load";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { createTranslator, getMessages } from "@/lib/i18n/messages";
import type { Metadata } from "next";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const t = createTranslator(getMessages(locale));
  return {
    title: t("journal.indexTitle"),
    description: t("journal.indexLede"),
    alternates: {
      canonical: `/${locale}/journal`,
      languages: {
        en: "/en/journal",
        fr: "/fr/journal",
      },
    },
  };
}

export default async function JournalPage({ params }: Props) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const articles = getArticlesIndex(locale);
  const t = createTranslator(getMessages(locale));
  const prefix = `/${locale}`;

  return (
    <main className="pb-24 md:pb-32">
      <RevealSection className="border-b border-ghost/[0.06] pb-16 pt-24 md:pb-20 md:pt-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-volt/85">
            {t("journal.indexKicker")}
          </p>
          <h1 className="mt-4 font-serif text-4xl font-normal tracking-tight text-ghost md:text-5xl">
            {t("journal.indexHeadline")}
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ghost/60 md:text-base">
            {t("journal.indexLede")}
          </p>
        </div>
      </RevealSection>
      <div className="pt-16 md:pt-20">
        <AiJournal
          articles={articles}
          articleBasePath={`${prefix}/journal`}
          variant="index"
        />
      </div>
    </main>
  );
}
