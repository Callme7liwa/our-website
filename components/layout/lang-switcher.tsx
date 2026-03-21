"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n/config";
import { useLocale } from "@/components/providers/locale-provider";

function pathForLocale(pathname: string, next: Locale): string {
  const stripped = pathname.replace(/^\/(en|fr)(?=\/|$)/, "") || "/";
  const tail = stripped === "/" ? "" : stripped;
  return `/${next}${tail}`;
}

export function LangSwitcher() {
  const pathname = usePathname() ?? "/";
  const { locale } = useLocale();

  return (
    <div
      className="flex items-center gap-1 rounded-full border border-ghost/[0.12] bg-card/40 p-0.5 font-mono text-[10px] uppercase tracking-[0.14em]"
      role="navigation"
      aria-label="Language"
    >
      {locales.map((l) => {
        const active = l === locale;
        return (
          <Link
            key={l}
            href={pathForLocale(pathname, l)}
            className={`rounded-full px-2 py-1 transition-colors ${
              active
                ? "bg-volt/15 text-ghost ring-1 ring-volt/25"
                : "text-ghost/45 hover:text-ghost/75"
            }`}
            hrefLang={l}
            lang={l}
          >
            {l}
          </Link>
        );
      })}
    </div>
  );
}
