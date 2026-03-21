"use client";

import { useMemo, useState } from "react";
import { IndustryCombobox } from "@/components/industry/industry-combobox";
import { useTranslations } from "@/components/providers/locale-provider";
import { WorkProjectCard } from "@/components/sections/work-project-card";
import type { IndustryGroup, IndustryId, WorkProject } from "@/lib/content-types";

type FilterKey = IndustryId | "all";

export function WorkPortfolio({
  projects,
  industries,
  workBasePath,
}: {
  projects: WorkProject[];
  industries: IndustryGroup[];
  workBasePath: string;
}) {
  const t = useTranslations();
  const [active, setActive] = useState<FilterKey>("all");
  const [dossierQuery, setDossierQuery] = useState("");

  const filteredByIndustry = useMemo(() => {
    if (active === "all") return projects;
    return projects.filter((p) => (p.industries ?? []).includes(active));
  }, [active, projects]);

  const visibleProjects = useMemo(() => {
    const q = dossierQuery.trim().toLowerCase();
    if (!q) return filteredByIndustry;
    return filteredByIndustry.filter((p) => {
      const blob = [
        p.title,
        p.summary,
        p.codename,
        p.id,
        ...p.tags,
        ...(p.industries ?? []),
      ]
        .join(" ")
        .toLowerCase();
      return blob.includes(q);
    });
  }, [filteredByIndustry, dossierQuery]);

  const activeGroup = useMemo(
    () => (active === "all" ? null : industries.find((g) => g.id === active) ?? null),
    [active, industries],
  );

  const activeLabel =
    active === "all"
      ? t("combobox.allVerticals")
      : industries.find((g) => g.id === active)?.label ?? "";

  const shownLine =
    t("workPortfolio.shown", { count: visibleProjects.length }) +
    (active !== "all" ? t("workPortfolio.suffixVertical", { label: activeLabel }) : "") +
    (dossierQuery.trim()
      ? t("workPortfolio.suffixSearch", { q: dossierQuery.trim() })
      : "");

  return (
    <div className="mx-auto max-w-6xl px-5 md:px-8">
      <div className="max-w-2xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-volt/85">
          {t("workPortfolio.kicker")}
        </p>
        <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-ghost md:text-4xl">
          {t("workPortfolio.title")}
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-ghost/60">
          {t("workPortfolio.lede")}
        </p>
      </div>

      <div className="sticky top-14 z-30 -mx-5 border-b border-ghost/[0.06] bg-ink/90 px-5 py-3 backdrop-blur-xl md:top-16 md:mx-0 md:px-0">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch sm:gap-4">
          <div className="min-w-0 flex-1 sm:max-w-md">
            <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-ghost/45">
              {t("workPortfolio.vertical")}
            </label>
            <IndustryCombobox
              allowAll
              compact
              data={industries}
              active={active}
              onChange={setActive}
            />
          </div>
          <div className="min-w-0 sm:flex sm:w-80 sm:shrink-0 sm:flex-col sm:justify-end">
            <label
              htmlFor="work-dossier-q"
              className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-ghost/45"
            >
              {t("workPortfolio.dossiers")}
            </label>
            <input
              id="work-dossier-q"
              type="search"
              placeholder={t("workPortfolio.searchPlaceholder")}
              value={dossierQuery}
              onChange={(e) => setDossierQuery(e.target.value)}
              className="w-full rounded-lg border border-ghost/[0.12] bg-card/60 px-3 py-2 font-mono text-xs text-ghost placeholder:text-ghost/35 outline-none ring-volt/30 focus:border-volt/35 focus:ring-2"
              aria-label={t("workPortfolio.searchAria")}
            />
          </div>
        </div>
      </div>

      {activeGroup ? (
        <div className="mt-10 rounded-lg border border-ghost/[0.08] bg-card/35 p-6 shadow-[inset_0_1px_0_rgba(249,249,249,0.05)] backdrop-blur-sm md:p-8">
          <div className="flex flex-col gap-4 border-b border-ghost/[0.06] pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-ghost/45">
                {t("workPortfolio.whatWeImplement")}
              </p>
              <h3 className="mt-2 font-serif text-2xl font-normal text-ghost">
                {activeGroup.label}
              </h3>
            </div>
            <p className="max-w-md text-sm text-ghost/55">{activeGroup.summary}</p>
          </div>
          <ul className="mt-8 space-y-6">
            {activeGroup.usecases.map((u, i) => (
              <li
                key={u.title}
                className="grid gap-2 border-t border-ghost/[0.05] pt-6 first:border-t-0 first:pt-0 md:grid-cols-[minmax(0,240px)_1fr] md:gap-10"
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
          </ul>
        </div>
      ) : (
        <p className="mt-8 max-w-2xl text-sm text-ghost/45">
          {t("workPortfolio.allHint")}{" "}
          <span className="text-ghost/60">{t("workPortfolio.allHintMid")}</span>{" "}
          {t("workPortfolio.allHintAfter")}
        </p>
      )}

      <div className="mt-14">
        <div className="flex flex-col gap-2 border-b border-ghost/[0.08] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-ghost/45">
            {t("workPortfolio.caseKicker")}
          </p>
          <p className="font-mono text-[11px] text-ghost/40">{shownLine}</p>
        </div>

        {visibleProjects.length === 0 ? (
          <p className="mt-12 text-sm text-ghost/50">{t("workPortfolio.empty")}</p>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {visibleProjects.map((p) => (
              <WorkProjectCard
                key={p.id}
                project={p}
                industries={industries}
                workBasePath={workBasePath}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
