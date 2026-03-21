import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HtmlLangSync } from "@/components/providers/html-lang-sync";
import { LocaleProvider } from "@/components/providers/locale-provider";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "fr" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const messages = getMessages(locale);
  return {
    title: {
      default: messages.meta.siteTitle,
      template: "%s · NORTHLINE",
    },
    description: messages.meta.siteDescription,
    openGraph: {
      title: messages.meta.siteTitle,
      description: messages.meta.ogDescription,
      type: "website",
    },
    alternates: {
      languages: { en: "/en", fr: "/fr" },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const messages = getMessages(raw);

  return (
    <>
      <HtmlLangSync locale={raw} />
      <LocaleProvider locale={raw} messages={messages}>
        {children}
      </LocaleProvider>
    </>
  );
}
