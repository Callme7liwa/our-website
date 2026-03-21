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

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          {reviews.map((r) => (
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
      </div>
    </RevealSection>
  );
}
