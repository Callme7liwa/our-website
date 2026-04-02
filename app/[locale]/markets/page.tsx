import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RevealSection } from "@/components/ui/reveal-section";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { MARKET_CITIES, MARKET_SERVICES, STRATEGIC_CITY_SEO } from "@/lib/seo-markets";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";

  const title = locale === "fr" ? "Villes et services cibles" : "Target cities and services";
  const description =
    locale === "fr"
      ? "Pages locales IntelliSoft Agency pour la France et les grandes villes des Etats-Unis."
      : "IntelliSoft Agency local service pages across France and major US cities.";

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/markets`,
      languages: { en: "/en/markets", fr: "/fr/markets" },
    },
  };
}

export default async function MarketsPage({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;

  const frCities = MARKET_CITIES.filter((c) => c.country === "fr");
  const usCities = MARKET_CITIES.filter((c) => c.country === "us");

  const strategicSet = new Set(Object.keys(STRATEGIC_CITY_SEO));
  const frPriority = frCities.filter((c) => strategicSet.has(c.slug));
  const usPriority = usCities.filter((c) => strategicSet.has(c.slug));

  const clusterCities = {
    fr: frPriority.length > 0 ? frPriority : frCities.slice(0, 6),
    us: usPriority.length > 0 ? usPriority : usCities.slice(0, 6),
  };

  return (
    <main className="pb-24 md:pb-32">
      <RevealSection className="mx-auto max-w-6xl px-5 pb-16 pt-24 md:px-8 md:pt-28">
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-volt/85">SEO markets</p>
        <h1 className="mt-4 font-serif text-[clamp(2rem,5vw,3rem)] leading-tight tracking-tight text-ghost">
          {locale === "fr" ? "Pages locales France + US" : "France + US local pages"}
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-ghost/65 md:text-base">
          {locale === "fr"
            ? "Maillage interne de pages locales par service pour renforcer la couverture semantique."
            : "Internal local-page network by service to strengthen semantic coverage."}
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {[{ code: "fr", label: "France", items: clusterCities.fr }, { code: "us", label: "US", items: clusterCities.us }].map((bucket) => (
            <section key={bucket.code} className="rounded-xl border border-volt/20 bg-volt/8 p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-volt/90">
                {locale === "fr" ? "Priorite SEO" : "SEO priority"}
              </p>
              <h2 className="mt-2 font-serif text-2xl text-ghost">
                {locale === "fr" ? `Top city clusters - ${bucket.label}` : `Top city clusters - ${bucket.label}`}
              </h2>
              <div className="mt-4 space-y-3">
                {MARKET_SERVICES.map((service) => (
                  <div key={`${bucket.code}-${service.key}`}>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ghost/50">
                      {service.title[locale]}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {bucket.items.map((city) => (
                        <Link
                          key={`${bucket.code}-${service.key}-${city.slug}`}
                          href={`/${locale}/services/${service.key}/${city.slug}`}
                          className="rounded-full border border-ghost/[0.16] bg-ink/35 px-3 py-1.5 text-xs text-ghost/80 transition-colors hover:border-volt/35 hover:text-ghost"
                        >
                          {service.title[locale]} - {city.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {[{ label: "France", items: frCities }, { label: "US", items: usCities }].map((bucket) => (
            <section key={bucket.label} className="rounded-xl border border-ghost/[0.09] bg-card/45 p-5">
              <h2 className="font-serif text-2xl text-ghost">{bucket.label}</h2>
              <ul className="mt-4 space-y-3">
                {bucket.items.map((city) => (
                  <li key={city.slug}>
                    <div className="flex flex-wrap gap-2">
                      {MARKET_SERVICES.map((service) => (
                        <Link
                          key={`${city.slug}-${service.key}`}
                          href={`/${locale}/services/${service.key}/${city.slug}`}
                          className="rounded-full border border-ghost/[0.14] bg-ink/35 px-3 py-1.5 text-xs text-ghost/75 transition-colors hover:border-volt/35 hover:text-ghost"
                        >
                          {service.title[locale]} - {city.name}
                        </Link>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </RevealSection>
    </main>
  );
}
