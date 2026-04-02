import Link from "next/link";
import { notFound } from "next/navigation";
import { createElement } from "react";
import { RevealSection } from "@/components/ui/reveal-section";
import { getArticlesIndex } from "@/lib/content/load";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { createTranslator, getMessages } from "@/lib/i18n/messages";
import { getJournalPost } from "@/lib/journal-posts";
import type { ArticleMeta } from "@/lib/content-types";
import type { Metadata } from "next";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  const en = getArticlesIndex("en");
  return en.flatMap((a) => [
    { locale: "en" as const, slug: a.slug },
    { locale: "fr" as const, slug: a.slug },
  ]);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const articles = getArticlesIndex(locale) as ArticleMeta[];
  const article = articles.find((a) => a.slug === slug);
  if (!article) return { title: "Article" };
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
    },
    alternates: {
      canonical: `/${locale}/journal/${slug}`,
      languages: {
        en: `/en/journal/${slug}`,
        fr: `/fr/journal/${slug}`,
      },
    },
  };
}

export default async function JournalArticlePage({ params }: Props) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const Post = getJournalPost(slug, locale);
  const articles = getArticlesIndex(locale) as ArticleMeta[];
  const article = articles.find((a) => a.slug === slug);
  const t = createTranslator(getMessages(locale));
  const prefix = `/${locale}`;

  if (!Post || !article) {
    notFound();
  }

  const articleBody = createElement(Post);

  return (
    <main className="pb-24 md:pb-32">
      <article className="mx-auto max-w-3xl px-5 pt-24 md:px-8 md:pt-28">
        <RevealSection>
          <Link
            href={`${prefix}/journal`}
            className="inline-flex font-mono text-[11px] uppercase tracking-[0.22em] text-ghost/50 transition-colors hover:text-volt"
          >
            {t("journalArticle.back")}
          </Link>
          <header className="mt-10 border-b border-ghost/[0.08] pb-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-ghost/45">
              {article.date} · {t("journalArticle.readTime", { minutes: article.readingMinutes })}
            </p>
            <h1 className="mt-4 font-serif text-[clamp(1.85rem,4.5vw,2.75rem)] font-normal leading-tight tracking-tight text-ghost">
              {article.title}
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-ghost/60 md:text-base">
              {article.excerpt}
            </p>
          </header>
          <div className="prose-article pb-16 pt-10">{articleBody}</div>
        </RevealSection>
      </article>
    </main>
  );
}
