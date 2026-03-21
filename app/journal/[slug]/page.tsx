import { redirect } from "next/navigation";
import { defaultLocale } from "@/lib/i18n/config";
import articlesIndex from "@/content/articles/index.en.json";
import type { ArticleMeta } from "@/lib/content-types";

const articles = articlesIndex as ArticleMeta[];

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export default async function JournalArticleAliasPage({ params }: Props) {
  const { slug } = await params;
  redirect(`/${defaultLocale}/journal/${slug}`);
}
