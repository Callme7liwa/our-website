"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "@/components/providers/locale-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { MouseGrid } from "@/components/hero/mouse-grid";
import { SplitHeading } from "@/components/hero/split-heading";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { RevealSection } from "@/components/ui/reveal-section";

export function HeroSection() {
  const t = useTranslations();
  const { prefix } = useLocale();
  const router = useRouter();

  const onStartSprint = () => {
    window.location.href =
      "mailto:intellisoft.software@gmail.com?subject=Start%20a%20Sprint%20with%20IntelliSoft%20Agency";
  };

  const onCapabilityMap = () => {
    const target = document.getElementById("navigator");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    router.push(`${prefix}/#navigator`);
  };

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
              onClick={onStartSprint}
              className="h-11 items-center rounded-full bg-volt px-7 text-[11px] font-mono font-semibold uppercase tracking-[0.22em] text-ink hover:bg-[#d7f61f]"
            >
              {t("hero.ctaPrimary")}
            </MagneticButton>
            <MagneticButton
              cursorLabel={t("hero.cursorRead")}
              strength={0.22}
              onClick={onCapabilityMap}
              className="h-11 items-center rounded-full border border-ghost/15 bg-transparent px-7 text-[11px] font-mono uppercase tracking-[0.22em] text-ghost/80 hover:border-ghost/25 hover:text-ghost"
            >
              {t("hero.ctaSecondary")}
            </MagneticButton>
          </div>

          <div className="mt-6 flex flex-wrap gap-2 text-xs text-ghost/60">
            <a
              href="mailto:intellisoft.software@gmail.com"
              className="rounded-full border border-ghost/[0.12] bg-card/45 px-3 py-1.5 transition-colors hover:border-volt/35 hover:text-ghost"
            >
              intellisoft.software@gmail.com
            </a>
            <a
              href="tel:+33763190235"
              className="rounded-full border border-ghost/[0.12] bg-card/45 px-3 py-1.5 transition-colors hover:border-volt/35 hover:text-ghost"
            >
              +33 7 63 19 02 35
            </a>
            <a
              href="https://maps.google.com/?q=25bis+rue+waldeck+rousseau"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-ghost/[0.12] bg-card/45 px-3 py-1.5 transition-colors hover:border-volt/35 hover:text-ghost"
            >
              25bis rue waldeck rousseau
            </a>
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
