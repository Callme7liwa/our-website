"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { IndustryCombobox } from "@/components/industry/industry-combobox";
import { IndustryIcon } from "@/components/industry/industry-icon";
import { useTranslations } from "@/components/providers/locale-provider";
import type { IndustryGroup, IndustryId } from "@/lib/content-types";

export function BusinessNavigator({ data }: { data: IndustryGroup[] }) {
  const t = useTranslations();
  const [active, setActive] = useState<IndustryId>(data[0]?.id ?? "finance");

  const activeGroup = useMemo(
    () => data.find((g) => g.id === active) ?? data[0],
    [active, data],
  );

  return (
    <div className="mx-auto max-w-6xl px-5 md:px-8">
      <div className="max-w-2xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-volt/85">
          {t("navigator.kicker")}
        </p>
        <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-ghost md:text-4xl">
          {t("navigator.title")}
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-ghost/60">
          {t("navigator.lede")}
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,22rem)_1fr] lg:items-start lg:gap-12">
        <div className="lg:sticky lg:top-28">
          <div className="rounded-xl border border-ghost/[0.1] bg-card/35 p-5 shadow-[inset_0_1px_0_rgba(249,249,249,0.04)] backdrop-blur-sm md:p-6">
            <IndustryCombobox data={data} active={active} onChange={setActive} />
          </div>
        </div>

        <div
          id="navigator-matrix"
          className="scroll-mt-28 rounded-xl border border-ghost/[0.08] bg-card/40 p-6 md:p-8"
        >
          <div className="flex flex-col gap-6 border-b border-ghost/[0.06] pb-8 md:flex-row md:items-start md:justify-between">
            <div className="flex gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-ghost/[0.1] bg-ink/30">
                <IndustryIcon id={activeGroup.id} />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-ghost/45">
                  {t("navigator.activeMatrix")}
                </p>
                <p className="mt-1 font-serif text-2xl text-ghost md:text-3xl">
                  {activeGroup.label}
                </p>
                <p className="mt-3 font-mono text-sm text-volt">{activeGroup.metric}</p>
              </div>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-ghost/60 md:text-right">
              {activeGroup.summary}
            </p>
          </div>

          <AnimatePresence mode="wait">
            <motion.ul
              key={activeGroup.id}
              className="mt-8 space-y-6"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              {activeGroup.usecases.map((u, i) => (
                <li
                  key={u.title}
                  className="grid gap-3 border-t border-ghost/[0.06] pt-6 first:border-t-0 first:pt-0 md:grid-cols-[minmax(0,260px)_1fr] md:gap-10"
                >
                  <p className="flex gap-2 text-sm font-medium text-ghost">
                    <span className="font-mono text-[11px] text-ghost/35">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{u.title}</span>
                  </p>
                  <p className="text-sm leading-relaxed text-ghost/55">{u.detail}</p>
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
