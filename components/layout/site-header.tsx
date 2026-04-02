"use client";

import Image from "next/image";
import { LangSwitcher } from "@/components/layout/lang-switcher";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { useTranslations } from "@/components/providers/locale-provider";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function SiteHeader() {
  const t = useTranslations();

  const links = [
    { href: "/#navigator", label: t("nav.navigator") },
    { href: "/work", label: t("nav.work") },
    { href: "/#reviews", label: t("nav.reviews") },
    { href: "/#about", label: t("nav.about") },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ghost/[0.06] bg-ink/55 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-[72px] md:px-8">
        <LocalizedLink
          href="/"
          className="group flex items-center gap-4 text-ghost/80 transition-colors hover:text-ghost"
        >
          <span className="relative size-10 overflow-hidden rounded-lg border border-ghost/15 bg-card/60 p-1 md:size-11">
            <Image
              src="/logo.png"
              alt="IntelliSoft Agency"
              fill
              className="object-contain p-0.5"
              sizes="(min-width: 768px) 44px, 40px"
            />
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.24em] sm:inline">
            IntelliSoft Agency
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] sm:hidden">IntelliSoft</span>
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
