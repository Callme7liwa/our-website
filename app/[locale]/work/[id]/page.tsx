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
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-ghost/45">
                {project.codename}
              </p>
              <h1 className="mt-3 font-serif text-[clamp(1.85rem,4vw,3rem)] font-normal leading-tight tracking-tight text-ghost">
                {project.title}
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ghost/60 md:text-base">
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
              <p className="mt-10 font-mono text-sm text-volt">{project.metric}</p>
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
            </div>
          </div>

          <div className="mt-16 max-w-3xl border-t border-ghost/[0.08] pt-16">
            {(project.body ?? []).map((para, i) => (
              <p
                key={i}
                className="mt-6 text-sm leading-relaxed text-ghost/70 first:mt-0 md:text-base"
              >
                {para}
              </p>
            ))}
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
