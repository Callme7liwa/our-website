"use client";

import type { WorkReview } from "@/lib/content-types";
import { useTranslations } from "@/components/providers/locale-provider";
import { RevealSection } from "@/components/ui/reveal-section";

export function WorkReviewsSection({
  reviews,
  heading,
  subheading,
}: {
  reviews: WorkReview[];
  heading?: string;
  subheading?: string;
}) {
  const t = useTranslations();
  const h = heading ?? t("reviews.defaultHeading");
  const s = subheading ?? t("reviews.defaultSub");
  const ordered = [...reviews].sort((a, b) => Number(Boolean(b.isTop)) - Number(Boolean(a.isTop)));
  const explicitTop = ordered.filter((r) => Boolean(r.isTop));
  const fallbackTop = explicitTop.length > 0 ? explicitTop.slice(0, 2) : ordered.slice(0, Math.min(2, ordered.length));
  const topIds = new Set(fallbackTop.map((r) => r.id));
  const regular = ordered.filter((r) => !topIds.has(r.id));
  const formatRating = (rating?: number) => {
    if (!rating) return null;
    return `${rating.toFixed(1)}/5`;
  };

  return (
    <RevealSection
      id="reviews"
      className="border-t border-ghost/[0.06] py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-volt/85">
            {t("reviews.kicker")}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-ghost md:text-4xl">
            {h}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ghost/60">
            {s}
          </p>
        </div>

        {fallbackTop.length > 0 && (
          <div className="mt-12">
            <div className="mb-5 flex items-center gap-3">
              <span className="inline-flex rounded-full border border-volt/40 bg-volt/12 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-volt">
                {t("reviews.topBadge")}
              </span>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ghost/45">
                {t("reviews.topSub")}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {fallbackTop.map((r) => (
                <figure
                  key={r.id}
                  className="group relative overflow-hidden rounded-xl border border-volt/28 bg-gradient-to-br from-volt/16 via-card/60 to-card/45 p-6 shadow-[inset_0_1px_0_rgba(249,249,249,0.08)] transition-colors hover:border-volt/46 md:p-8"
                >
                  <div
                    className="pointer-events-none absolute inset-0 opacity-80"
                    style={{
                      background:
                        "radial-gradient(580px circle at 0% 0%, rgba(224,255,37,0.14), transparent 58%)",
                    }}
                  />
                  <p className="relative inline-flex rounded-full border border-ghost/[0.16] bg-ink/55 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-ghost/70">
                    {t("reviews.featuredTag")}
                  </p>
                  <div className="relative mt-3 flex flex-wrap items-center gap-2">
                    {r.rating && (
                      <span className="inline-flex rounded-full border border-volt/35 bg-volt/15 px-2.5 py-1 font-mono text-[10px] text-volt">
                        {formatRating(r.rating)}
                      </span>
                    )}
                    {r.engagement && (
                      <span className="inline-flex rounded-full border border-ghost/[0.14] bg-card/55 px-2.5 py-1 font-mono text-[10px] text-ghost/70">
                        {r.engagement}
                      </span>
                    )}
                    {r.period && (
                      <span className="inline-flex rounded-full border border-ghost/[0.14] bg-card/55 px-2.5 py-1 font-mono text-[10px] text-ghost/70">
                        {r.period}
                      </span>
                    )}
                  </div>
                  <blockquote className="relative mt-4 text-sm leading-relaxed text-ghost/90 md:text-base">
                    “{r.quote}”
                  </blockquote>
                  {r.highlights && r.highlights.length > 0 && (
                    <div className="relative mt-5 flex flex-wrap gap-2">
                      {r.highlights.slice(0, 4).map((h) => (
                        <span
                          key={`${r.id}-${h}`}
                          className="rounded-full border border-ghost/[0.14] bg-ink/45 px-2.5 py-1 font-mono text-[10px] text-ghost/75"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  )}
                  {r.budget && (
                    <p className="relative mt-4 font-mono text-[11px] text-ghost/60">{r.budget}</p>
                  )}
                  <figcaption className="relative mt-8 border-t border-ghost/[0.08] pt-5">
                    <p className="text-sm font-medium text-ghost">{r.author}</p>
                    <p className="mt-1 font-mono text-[11px] text-ghost/55">
                      {r.role}
                      {r.org ? ` · ${r.org}` : ""}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {regular.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {regular.map((r) => (
            <figure
              key={r.id}
              className="group relative overflow-hidden rounded-lg border border-ghost/[0.08] bg-card/35 p-6 shadow-[inset_0_1px_0_rgba(249,249,249,0.05)] transition-colors hover:border-ghost/[0.14] md:p-8"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(520px circle at 0% 0%, rgba(224,255,37,0.08), transparent 55%)",
                }}
              />
              <blockquote className="relative text-sm leading-relaxed text-ghost/80 md:text-[0.95rem]">
                “{r.quote}”
              </blockquote>
              <div className="relative mt-4 flex flex-wrap items-center gap-2">
                {r.rating && (
                  <span className="inline-flex rounded-full border border-volt/25 bg-volt/10 px-2.5 py-1 font-mono text-[10px] text-volt/95">
                    {formatRating(r.rating)}
                  </span>
                )}
                {r.engagement && (
                  <span className="inline-flex rounded-full border border-ghost/[0.14] bg-card/55 px-2.5 py-1 font-mono text-[10px] text-ghost/65">
                    {r.engagement}
                  </span>
                )}
              </div>
              {r.highlights && r.highlights.length > 0 && (
                <div className="relative mt-4 flex flex-wrap gap-2">
                  {r.highlights.slice(0, 3).map((h) => (
                    <span
                      key={`${r.id}-${h}`}
                      className="rounded-full border border-ghost/[0.12] bg-ink/40 px-2.5 py-1 font-mono text-[10px] text-ghost/70"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              )}
              <figcaption className="relative mt-8 border-t border-ghost/[0.06] pt-6">
                <p className="text-sm font-medium text-ghost">{r.author}</p>
                <p className="mt-1 font-mono text-[11px] text-ghost/50">
                  {r.role}
                  {r.org ? ` · ${r.org}` : ""}
                </p>
              </figcaption>
            </figure>
            ))}
          </div>
        )}
      </div>
    </RevealSection>
  );
}
