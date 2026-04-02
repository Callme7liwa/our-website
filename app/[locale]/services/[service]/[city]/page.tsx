import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RevealSection } from "@/components/ui/reveal-section";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { absoluteUrl } from "@/lib/seo";
import {
  MARKET_CITIES,
  MARKET_SERVICES,
  SERVICE_CASE_SNIPPETS,
  STRATEGIC_CITY_SEO,
  getCityBySlug,
  getNearbyCities,
  getServiceByKey,
} from "@/lib/seo-markets";

type Props = { params: Promise<{ locale: string; service: string; city: string }> };

function seedFrom(value: string): number {
  return value.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
}

function pickBySeed<T>(items: T[], seed: number): T {
  return items[seed % items.length];
}

function whyUsPoints(
  serviceKey: string,
  locale: Locale,
  cityName: string,
  countryLabel: string,
): string[] {
  if (serviceKey === "saas-building") {
    return locale === "fr"
      ? [
          `Roadmap SaaS cadree pour ${cityName} avec priorites business claires a chaque sprint.`,
          "Architecture evolutive qui supporte la croissance sans dette technique explosive.",
          `Execution produit + operations unifiees pour des resultats mesurables en ${countryLabel}.`,
        ]
      : [
          `SaaS roadmap structured for ${cityName} with clear business priorities every sprint.`,
          "Scalable architecture designed to grow without uncontrolled technical debt.",
          `Unified product and operations execution to deliver measurable outcomes in ${countryLabel}.`,
        ];
  }

  if (serviceKey === "mvp-development") {
    return locale === "fr"
      ? [
          `Track MVP rapide a ${cityName} pour valider traction et usage reel sans compromis qualite.`,
          "Decisions produit basees sur instrumentation et signaux terrain, pas sur intuition seule.",
          `Base technique prete pour scale en ${countryLabel} apres la phase de validation.`,
        ]
      : [
          `Fast MVP track in ${cityName} to validate traction and real usage without quality tradeoffs.`,
          "Product decisions based on instrumentation and field signals, not intuition alone.",
          `Technical baseline ready to scale in ${countryLabel} after validation phase.`,
        ];
  }

  return locale === "fr"
    ? [
        `Site vitrine a ${cityName} concu pour clarte d'offre, credibilite et conversion.`,
        "Performance technique et UX premium alignees pour soutenir la croissance commerciale.",
        `Parcours contact optimises pour des leads qualifies en ${countryLabel}.`,
      ]
    : [
        `Vitrine website in ${cityName} designed for offer clarity, trust, and conversion.`,
        "Technical performance and premium UX aligned to support commercial growth.",
        `Contact journeys optimized for qualified leads across ${countryLabel}.`,
      ];
}

export function generateStaticParams() {
  const params: { locale: Locale; service: string; city: string }[] = [];

  for (const locale of locales) {
    for (const service of MARKET_SERVICES) {
      for (const city of MARKET_CITIES) {
        params.push({ locale, service: service.key, city: city.slug });
      }
    }
  }

  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw, service: serviceKey, city: citySlug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const service = getServiceByKey(serviceKey);
  const city = getCityBySlug(citySlug);

  if (!service || !city) {
    return { title: "Service page" };
  }

  const localSeed = seedFrom(`${service.key}:${city.slug}`);
  const titlePatterns =
    locale === "fr"
      ? [
          `${service.seoTitle.fr} a ${city.name} | IntelliSoft Agency`,
          `Agence ${service.seoTitle.fr.toLowerCase()} a ${city.name} | IntelliSoft Agency`,
          `${service.seoTitle.fr} pour entreprises a ${city.name} | IntelliSoft Agency`,
        ]
      : [
          `${service.seoTitle.en} in ${city.name} | IntelliSoft Agency`,
          `${city.name} ${service.seoTitle.en} Agency | IntelliSoft Agency`,
          `${service.seoTitle.en} for businesses in ${city.name} | IntelliSoft Agency`,
        ];

  const title = pickBySeed(titlePatterns, localSeed);

  const strategic = STRATEGIC_CITY_SEO[city.slug]?.[locale];
  const descriptionTail =
    locale === "fr"
      ? [
          "Approche orientee ROI avec execution rapide et propre.",
          "Build, automatisation et croissance dans une meme boucle d'execution.",
          "Architecture evolutive, delivery pragmatique, resultats mesurables.",
        ]
      : [
          "ROI-focused execution with fast and reliable delivery.",
          "Build, automation, and growth in one execution loop.",
          "Scalable architecture, pragmatic delivery, measurable outcomes.",
        ];

  const description =
    locale === "fr"
      ? `${strategic?.localAngle ?? ""} IntelliSoft Agency accompagne les entreprises a ${city.name} avec ${service.title.fr.toLowerCase()}, IA, automatisation et execution produit orientee ROI. ${pickBySeed(descriptionTail, localSeed)}`.trim()
      : `${strategic?.localAngle ?? ""} IntelliSoft Agency helps companies in ${city.name} with ${service.title.en.toLowerCase()}, AI automation, and ROI-driven product delivery. ${pickBySeed(descriptionTail, localSeed)}`.trim();

  const basePath = `/${locale}/services/${service.key}/${city.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: basePath,
      languages: {
        en: `/en/services/${service.key}/${city.slug}`,
        fr: `/fr/services/${service.key}/${city.slug}`,
      },
    },
    openGraph: {
      title,
      description,
      url: absoluteUrl(basePath),
      type: "website",
    },
  };
}

export default async function ServiceCityPage({ params }: Props) {
  const { locale: raw, service: serviceKey, city: citySlug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const service = getServiceByKey(serviceKey);
  const city = getCityBySlug(citySlug);

  if (!service || !city) {
    notFound();
  }

  const countryLabel = city.country === "fr" ? "France" : "United States";
  const prefix = `/${locale}`;
  const strategic = STRATEGIC_CITY_SEO[city.slug]?.[locale];
  const citySeed = seedFrom(city.slug);
  const caseSnippets = SERVICE_CASE_SNIPPETS[service.key][locale];
  const caseSnippet = caseSnippets[citySeed % caseSnippets.length];

  const proofMetricOptions =
    locale === "fr"
      ? [
          { label: "Cadence delivery", value: "Sprints 2 semaines" },
          { label: "Fenetre kickoff", value: "5-10 jours" },
          { label: "Focus KPI", value: "Acquisition + conversion" },
          { label: "Focus KPI", value: "Cycle ops + qualite" },
          { label: "Mode collaboration", value: "Sync hebdo + async daily" },
          { label: "Priorite tech", value: "Fiabilite + evolutivite" },
        ]
      : [
          { label: "Delivery cadence", value: "2-week sprints" },
          { label: "Kickoff window", value: "5-10 days" },
          { label: "Primary KPI focus", value: "Acquisition + conversion" },
          { label: "Primary KPI focus", value: "Ops cycle + quality" },
          { label: "Collaboration model", value: "Weekly sync + async daily" },
          { label: "Tech priority", value: "Reliability + scalability" },
        ];

  const proofMetrics = [
    pickBySeed(proofMetricOptions, citySeed),
    pickBySeed(proofMetricOptions, citySeed + 2),
    pickBySeed(proofMetricOptions, citySeed + 4),
  ];
  const whyPoints = whyUsPoints(service.key, locale, city.name, countryLabel);
  const nearbyCities = getNearbyCities(city.slug, 5);
  const siblingServices = MARKET_SERVICES.filter((s) => s.key !== service.key);

  const primaryLabel =
    locale === "fr" ? "Demarrer un sprint" : "Start a sprint";
  const secondaryLabel =
    city.country === "fr"
      ? locale === "fr"
        ? "Appeler l'agence"
        : "Call the agency"
      : locale === "fr"
        ? "Contacter le desk US"
        : "Contact US desk";

  const secondaryHref =
    city.country === "fr"
      ? "tel:+33763190235"
      : `mailto:intellisoft.software@gmail.com?subject=${encodeURIComponent(`US Market Inquiry - ${city.name}`)}`;

  const title =
    locale === "fr"
      ? `${service.title.fr} a ${city.name}`
      : `${service.title.en} in ${city.name}`;

  const lede =
    locale === "fr"
      ? `Nous aidons les entreprises a ${city.name}, ${countryLabel}, a lancer et scaler leurs produits avec une execution orientee business.`
      : `We help companies in ${city.name}, ${countryLabel}, launch and scale products with business-first execution.`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "IntelliSoft Agency",
    areaServed: [city.name, countryLabel],
    email: "intellisoft.software@gmail.com",
    telephone: "+33763190235",
    address: {
      "@type": "PostalAddress",
      streetAddress: "25bis rue waldeck rousseau",
      addressCountry: "FR",
    },
    serviceType: service.title.en,
    url: absoluteUrl(`/${locale}/services/${service.key}/${city.slug}`),
  };

  const faqSchema = strategic
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: strategic.faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      }
    : null;

  return (
    <main className="pb-24 md:pb-32">
      <RevealSection className="mx-auto max-w-5xl px-5 pb-16 pt-24 md:px-8 md:pt-28">
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-volt/85">
          IntelliSoft Agency
        </p>
        <h1 className="mt-4 font-serif text-[clamp(2rem,5vw,3.25rem)] leading-tight tracking-tight text-ghost">
          {title}
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-ghost/65 md:text-base">{lede}</p>

        {strategic && (
          <div className="mt-6 rounded-lg border border-ghost/[0.1] bg-card/45 p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ghost/50">
              {locale === "fr" ? "Angle local" : "Local execution angle"}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ghost/78">{strategic.localAngle}</p>
            <p className="mt-3 text-sm leading-relaxed text-ghost/62">{strategic.proofLine}</p>
          </div>
        )}

        <article className="mt-6 rounded-lg border border-volt/20 bg-volt/8 p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-volt/90">
            {caseSnippet.title}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ghost/75">{caseSnippet.body}</p>
        </article>

        <section className="mt-6 grid gap-3 sm:grid-cols-3">
          {proofMetrics.map((item, idx) => (
            <div key={`${item.label}-${idx}`} className="rounded-lg border border-ghost/[0.1] bg-card/40 p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ghost/50">{item.label}</p>
              <p className="mt-2 text-sm text-ghost/78">{item.value}</p>
            </div>
          ))}
        </section>

        <section className="mt-8 rounded-lg border border-ghost/[0.1] bg-card/40 p-5">
          <h2 className="font-serif text-2xl text-ghost">
            {locale === "fr" ? `Pourquoi nous a ${city.name}` : `Why IntelliSoft in ${city.name}`}
          </h2>
          <ul className="mt-4 space-y-3">
            {whyPoints.map((point) => (
              <li key={point} className="text-sm leading-relaxed text-ghost/74">
                {point}
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-ghost/[0.1] bg-card/50 p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ghost/50">Service</p>
            <p className="mt-2 text-sm text-ghost/80">{service.title[locale]}</p>
          </div>
          <div className="rounded-lg border border-ghost/[0.1] bg-card/50 p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ghost/50">City</p>
            <p className="mt-2 text-sm text-ghost/80">{city.name}</p>
          </div>
          <div className="rounded-lg border border-ghost/[0.1] bg-card/50 p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ghost/50">Contact</p>
            <p className="mt-2 text-sm text-ghost/80">intellisoft.software@gmail.com</p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href={`mailto:intellisoft.software@gmail.com?subject=${encodeURIComponent(`${service.title.en} - ${city.name} - IntelliSoft Agency`)}`}
            className="inline-flex rounded-full border border-volt/45 bg-volt/15 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-volt transition-colors hover:bg-volt/24"
          >
            {primaryLabel}
          </Link>
          <Link
            href={secondaryHref}
            className="inline-flex rounded-full border border-ghost/[0.2] bg-card/40 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ghost/80 transition-colors hover:border-ghost/35 hover:text-ghost"
          >
            {secondaryLabel}
          </Link>
          <Link
            href={`${prefix}/markets`}
            className="inline-flex rounded-full border border-ghost/[0.2] bg-card/30 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ghost/70 transition-colors hover:border-ghost/35 hover:text-ghost"
          >
            {locale === "fr" ? "Carte des capacites" : "Capability map"}
          </Link>
        </div>

        {strategic && strategic.faq.length > 0 && (
          <section className="mt-12 border-t border-ghost/[0.08] pt-8">
            <h2 className="font-serif text-2xl text-ghost">{locale === "fr" ? "FAQ locale" : "Local FAQ"}</h2>
            <div className="mt-5 space-y-4">
              {strategic.faq.map((item) => (
                <article key={item.q} className="rounded-lg border border-ghost/[0.1] bg-card/40 p-4">
                  <h3 className="text-sm font-medium text-ghost">{item.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ghost/65">{item.a}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {nearbyCities.length > 0 && (
          <section className="mt-10 border-t border-ghost/[0.08] pt-8">
            <h2 className="font-serif text-2xl text-ghost">
              {locale === "fr" ? "Villes proches ciblees" : "Nearby target cities"}
            </h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {nearbyCities.map((near) => (
                <Link
                  key={near.slug}
                  href={`/${locale}/services/${service.key}/${near.slug}`}
                  className="rounded-full border border-ghost/[0.14] bg-ink/35 px-3 py-1.5 text-xs text-ghost/75 transition-colors hover:border-volt/35 hover:text-ghost"
                >
                  {service.title[locale]} - {near.name}
                </Link>
              ))}
            </div>
          </section>
        )}

        {siblingServices.length > 0 && (
          <section className="mt-10 border-t border-ghost/[0.08] pt-8">
            <h2 className="font-serif text-2xl text-ghost">
              {locale === "fr" ? `Autres services a ${city.name}` : `Related services in ${city.name}`}
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ghost/62">
              {locale === "fr"
                ? "Explorez nos autres offres dans la meme ville pour renforcer votre strategie produit et operations."
                : "Explore our other offers in the same city to strengthen both product and operations strategy."}
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {siblingServices.map((sibling) => (
                <Link
                  key={sibling.key}
                  href={`/${locale}/services/${sibling.key}/${city.slug}`}
                  className="rounded-full border border-ghost/[0.14] bg-ink/35 px-3 py-1.5 text-xs text-ghost/75 transition-colors hover:border-volt/35 hover:text-ghost"
                >
                  {sibling.title[locale]} - {city.name}
                </Link>
              ))}
            </div>
          </section>
        )}
      </RevealSection>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}
    </main>
  );
}
