import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WorkReviewsSection } from "@/components/sections/work-reviews";
import { RevealSection } from "@/components/ui/reveal-section";
import { getIndustries, getProjects, getReviews } from "@/lib/content/load";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { createTranslator, getMessages } from "@/lib/i18n/messages";
import { BLUR_DATA_URL } from "@/lib/image-blur";
import { resolveIndustryLabel } from "@/lib/industry-labels";
import type { Metadata } from "next";

type Props = { params: Promise<{ locale: string; id: string }> };

export function generateStaticParams() {
  const projects = getProjects("en");
  return projects.flatMap((p) => [
    { locale: "en" as const, id: p.id },
    { locale: "fr" as const, id: p.id },
  ]);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw, id } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const dossiers = getProjects(locale);
  const project = dossiers.find((p) => p.id === id);
  if (!project) return { title: "Case study" };
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
    },
    alternates: {
      canonical: `/${locale}/work/${id}`,
      languages: {
        en: `/en/work/${id}`,
        fr: `/fr/work/${id}`,
      },
    },
  };
}

export default async function WorkDetailPage({ params }: Props) {
  const { locale: raw, id } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const dossiers = getProjects(locale);
  const project = dossiers.find((p) => p.id === id);
  const allReviews = getReviews(locale);
  const industries = getIndustries(locale);
  const t = createTranslator(getMessages(locale));
  const prefix = `/${locale}`;

  if (!project) {
    notFound();
  }

  const related = allReviews.filter((r) => r.projectId === project.id);
  const general = allReviews.filter((r) => r.projectId === null);
  const industriesLine = project.industries
    .map((ind) => resolveIndustryLabel(industries, ind))
    .join(" - ");

  const capabilityLine = project.tags.join(" - ");

  const sectionBody = {
    mandate: [project.summary, project.body?.[0] ?? ""].filter(Boolean),
    system: [
      t("workDetail.generated.systemIntro", {
        industries: industriesLine,
        tags: capabilityLine,
      }),
      project.body?.[1] ?? t("workDetail.generated.systemFallback"),
    ],
    impact: [
      t("workDetail.generated.impactIntro", { metric: project.metric }),
      project.body?.[2] ?? t("workDetail.generated.impactFallback"),
    ],
  };

  return (
    <main className="pb-24 md:pb-32">
      <article className="mx-auto max-w-6xl px-5 pt-24 md:px-8 md:pt-28">
        <RevealSection>
          <Link
            href={`${prefix}/work`}
            className="inline-flex font-mono text-[11px] uppercase tracking-[0.22em] text-ghost/50 transition-colors hover:text-volt"
          >
            {t("workDetail.back")}
          </Link>

          <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
            <div className="relative">
              <div className="pointer-events-none absolute -left-8 -top-6 h-44 w-44 rounded-full bg-volt/10 blur-3xl" />
              <p className="relative font-mono text-[10px] uppercase tracking-[0.28em] text-ghost/45">
                {project.codename}
              </p>
              <h1 className="relative mt-3 font-serif text-[clamp(1.95rem,4.2vw,3.25rem)] font-normal leading-tight tracking-tight text-ghost">
                {project.title}
              </h1>
              <p className="mt-3 inline-flex rounded-full border border-ghost/[0.14] bg-card/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ghost/70">
                {t("workDetail.kicker")}
              </p>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ghost/65 md:text-base">
                {project.summary}
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {project.industries.map((ind) => (
                  <span
                    key={ind}
                    className="rounded-full border border-volt/30 bg-volt/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-volt/90"
                  >
                    {resolveIndustryLabel(industries, ind)}
                  </span>
                ))}
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-ghost/[0.12] bg-card/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ghost/75"
                  >
                    [{tag}]
                  </span>
                ))}
              </div>

              <div className="mt-10 grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-ghost/[0.1] bg-card/50 px-3 py-3">
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-ghost/50">
                    {t("workDetail.snapshot.metric")}
                  </p>
                  <p className="mt-2 font-serif text-base text-volt">{project.metric}</p>
                </div>
                <div className="rounded-lg border border-ghost/[0.1] bg-card/50 px-3 py-3">
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-ghost/50">
                    {t("workDetail.snapshot.vertical")}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-ghost/75">{industriesLine}</p>
                </div>
                <div className="rounded-lg border border-ghost/[0.1] bg-card/50 px-3 py-3">
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-ghost/50">
                    {t("workDetail.snapshot.stack")}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-ghost/75">{capabilityLine}</p>
                </div>
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-ghost/[0.08] bg-card/40">
              <Image
                src={project.image}
                alt=""
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 480px, 100vw"
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4">
                <div className="inline-flex rounded-full border border-ghost/[0.18] bg-ink/65 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ghost/80 backdrop-blur-sm">
                  {t("workDetail.visualLabel")}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 border-t border-ghost/[0.08] pt-14">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-ghost/45">
                  {t("workDetail.narrative.kicker")}
                </p>
                <h2 className="mt-3 max-w-md font-serif text-[clamp(1.4rem,2.7vw,2rem)] leading-tight text-ghost">
                  {t("workDetail.narrative.title")}
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-ghost/60">
                  {t("workDetail.narrative.lede")}
                </p>
              </div>

              <div className="space-y-8">
                <section className="rounded-xl border border-ghost/[0.09] bg-card/45 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-volt/85">
                    {t("workDetail.sections.mandate.kicker")}
                  </p>
                  <h3 className="mt-2 font-serif text-xl text-ghost">
                    {t("workDetail.sections.mandate.title")}
                  </h3>
                  {sectionBody.mandate.map((para, i) => (
                    <p key={i} className="mt-4 text-sm leading-relaxed text-ghost/72 first:mt-3 md:text-base">
                      {para}
                    </p>
                  ))}
                </section>

                <section className="rounded-xl border border-ghost/[0.09] bg-card/45 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-volt/85">
                    {t("workDetail.sections.system.kicker")}
                  </p>
                  <h3 className="mt-2 font-serif text-xl text-ghost">
                    {t("workDetail.sections.system.title")}
                  </h3>
                  {sectionBody.system.map((para, i) => (
                    <p key={i} className="mt-4 text-sm leading-relaxed text-ghost/72 first:mt-3 md:text-base">
                      {para}
                    </p>
                  ))}
                </section>

                <section className="rounded-xl border border-ghost/[0.09] bg-card/45 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-volt/85">
                    {t("workDetail.sections.impact.kicker")}
                  </p>
                  <h3 className="mt-2 font-serif text-xl text-ghost">
                    {t("workDetail.sections.impact.title")}
                  </h3>
                  {sectionBody.impact.map((para, i) => (
                    <p key={i} className="mt-4 text-sm leading-relaxed text-ghost/72 first:mt-3 md:text-base">
                      {para}
                    </p>
                  ))}
                </section>
              </div>
            </div>
          </div>

          <div className="mt-14 rounded-2xl border border-ghost/[0.1] bg-gradient-to-br from-card/70 via-card/50 to-card/30 p-6 md:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-ghost/45">
              {t("workDetail.cta.kicker")}
            </p>
            <h3 className="mt-3 max-w-3xl font-serif text-[clamp(1.45rem,2.9vw,2.15rem)] leading-tight text-ghost">
              {t("workDetail.cta.title")}
            </h3>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ghost/65 md:text-base">
              {t("workDetail.cta.body")}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`${prefix}/work`}
                className="inline-flex rounded-full border border-volt/45 bg-volt/15 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-volt transition-colors hover:bg-volt/24"
              >
                {t("workDetail.cta.primary")}
              </Link>
              <Link
                href={`${prefix}/about`}
                className="inline-flex rounded-full border border-ghost/[0.2] bg-card/40 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ghost/80 transition-colors hover:border-ghost/35 hover:text-ghost"
              >
                {t("workDetail.cta.secondary")}
              </Link>
            </div>
          </div>
        </RevealSection>
      </article>

      {(related.length > 0 || general.length > 0) && (
        <WorkReviewsSection
          reviews={[...related, ...general]}
          heading={t("reviews.workHeading")}
          subheading={t("reviews.workSub")}
        />
      )}
    </main>
  );
}
