"use client";

import { LangSwitcher } from "@/components/layout/lang-switcher";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { useTranslations } from "@/components/providers/locale-provider";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function SiteHeader() {
  const t = useTranslations();

  const links = [
    { href: "/#navigator", label: t("nav.navigator") },
    { href: "/journal", label: t("nav.journal") },
    { href: "/work", label: t("nav.work") },
    { href: "/#reviews", label: t("nav.reviews") },
    { href: "/#about", label: t("nav.about") },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ghost/[0.06] bg-ink/55 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 md:h-16 md:px-8">
        <LocalizedLink
          href="/"
          className="group flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-ghost/80 transition-colors hover:text-ghost"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400/35" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.85)]" />
          </span>
          <span className="hidden sm:inline">{t("nav.systemStatus")}</span>
          <span className="font-semibold text-ghost sm:hidden">{t("nav.ok")}</span>
        </LocalizedLink>

        <nav
          className="hidden items-center gap-8 text-xs font-medium text-ghost/55 md:flex"
          aria-label={t("nav.primary")}
        >
          {links.map((l) => (
            <LocalizedLink
              key={l.href}
              href={l.href}
              className="transition-colors hover:text-ghost"
            >
              {l.label}
            </LocalizedLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LangSwitcher />
          <ThemeToggle />
          <MagneticButton
            cursorLabel="VIEW"
            className="h-9 items-center rounded-full border border-ghost/15 bg-gradient-to-b from-ghost/[0.08] to-transparent px-4 text-[11px] font-mono uppercase tracking-[0.22em] text-ghost/90 hover:border-volt/35 hover:text-ghost"
          >
            {t("nav.briefUs")}
          </MagneticButton>
        </div>
      </div>
    </header>
  );
}
