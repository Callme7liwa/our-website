"use client";

import { useTranslations } from "@/components/providers/locale-provider";
import { MouseGrid } from "@/components/hero/mouse-grid";
import { SplitHeading } from "@/components/hero/split-heading";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { RevealSection } from "@/components/ui/reveal-section";

export function HeroSection() {
  const t = useTranslations();

  return (
    <RevealSection
      id="top"
      className="mx-auto max-w-6xl px-5 pb-20 pt-28 md:px-8 md:pb-28 md:pt-36"
    >
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-ghost/45">
            {t("hero.eyebrow")}
          </p>
          <SplitHeading
            className="mt-6 font-serif text-[clamp(2.6rem,6vw,4.75rem)] font-normal leading-[0.95] tracking-tight text-ghost"
            lines={[t("hero.line1"), t("hero.line2"), t("hero.line3")]}
          />
          <p className="mt-8 max-w-xl text-sm leading-relaxed text-ghost/60 md:text-base">
            {t("hero.lede")}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton
              cursorLabel={t("hero.cursorView")}
              className="h-11 items-center rounded-full bg-volt px-7 text-[11px] font-mono font-semibold uppercase tracking-[0.22em] text-ink hover:bg-[#d7f61f]"
            >
              {t("hero.ctaPrimary")}
            </MagneticButton>
            <MagneticButton
              cursorLabel={t("hero.cursorRead")}
              strength={0.22}
              className="h-11 items-center rounded-full border border-ghost/15 bg-transparent px-7 text-[11px] font-mono uppercase tracking-[0.22em] text-ghost/80 hover:border-ghost/25 hover:text-ghost"
            >
              {t("hero.ctaSecondary")}
            </MagneticButton>
          </div>
        </div>
        <div className="relative lg:justify-self-end">
          <div
            className="pointer-events-none absolute -inset-6 rounded-3xl opacity-60 blur-3xl"
            style={{
              background:
                "radial-gradient(closest-side, rgba(224,255,37,0.12), transparent 70%)",
            }}
          />
          <MouseGrid />
        </div>
      </div>
    </RevealSection>
  );
}
