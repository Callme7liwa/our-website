"use client";

import Link from "next/link";
import type { IndustryGroup, WorkProject } from "@/lib/content-types";
import { useTranslations } from "@/components/providers/locale-provider";
import { WorkProjectCard } from "@/components/sections/work-project-card";

export function CaseDossiers({
  projects,
  workBasePath = "/work",
  moreHref,
  totalListed,
  industries,
  workArchiveHref,
}: {
  projects: WorkProject[];
  workBasePath?: string;
  moreHref?: string;
  totalListed?: number;
  industries: IndustryGroup[];
  workArchiveHref: string;
}) {
  const t = useTranslations();
  const total = totalListed ?? projects.length;

  return (
    <div className="mx-auto max-w-6xl px-5 md:px-8">
      <div className="max-w-2xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-volt/85">
          {t("dossiers.kicker")}
        </p>
        <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-ghost md:text-4xl">
          {t("dossiers.title")}
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-ghost/60">
          {t("dossiers.ledeBefore")}{" "}
          <Link
            href={workArchiveHref}
            className="text-volt/90 underline decoration-volt/30 underline-offset-4 hover:text-ghost"
          >
            {t("dossiers.archiveLink")}
          </Link>
          {t("dossiers.ledeAfter")}
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {projects.map((p) => (
          <WorkProjectCard
            key={p.id}
            project={p}
            workBasePath={workBasePath}
            industries={industries}
          />
        ))}
      </div>

      {moreHref ? (
        <div className="mt-12 flex flex-col gap-3 border-t border-ghost/[0.06] pt-10 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-ghost/45">
            {t("dossiers.showing", { shown: projects.length, total })}
          </p>
          <Link
            href={moreHref}
            className="inline-flex w-fit items-center font-mono text-[11px] uppercase tracking-[0.22em] text-volt transition-colors hover:text-ghost"
          >
            {t("dossiers.fullArchive")}
          </Link>
        </div>
      ) : null}
    </div>
  );
}
