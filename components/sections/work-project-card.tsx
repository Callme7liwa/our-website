import Image from "next/image";
import Link from "next/link";
import type { IndustryGroup, WorkProject } from "@/lib/content-types";
import { BLUR_DATA_URL } from "@/lib/image-blur";
import { resolveIndustryLabel } from "@/lib/industry-labels";
import { RevealSection } from "@/components/ui/reveal-section";

export function WorkProjectCard({
  project,
  workBasePath = "/work",
  industries,
}: {
  project: WorkProject;
  workBasePath?: string;
  industries: IndustryGroup[];
}) {
  return (
    <RevealSection className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-ghost/[0.08] bg-card/55 shadow-[inset_0_1px_0_rgba(249,249,249,0.05)] transition-colors hover:border-ghost/[0.14]">
      <Link
        href={`${workBasePath}/${project.id}`}
        className="flex h-full flex-col outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-volt/45"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-ghost/[0.06]">
          <Image
            src={project.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover opacity-90 transition-opacity duration-500 group-hover:opacity-100"
            placeholder="blur"
            blurDataURL={BLUR_DATA_URL}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent opacity-80" />
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            {(project.industries ?? []).map((ind) => (
              <span
                key={ind}
                className="rounded-full border border-volt/25 bg-ink/70 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-volt/90"
              >
                {resolveIndustryLabel(industries, ind)}
              </span>
            ))}
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-ghost/[0.12] bg-ink/55 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ghost/75"
              >
                [{tag}]
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-ghost/40">
            {project.codename}
          </p>
          <h3 className="mt-3 font-serif text-xl font-normal tracking-tight text-ghost group-hover:text-volt/90">
            {project.title}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-ghost/55">
            {project.summary}
          </p>
          <p className="mt-6 font-mono text-xs text-volt">{project.metric}</p>
        </div>
      </Link>
    </RevealSection>
  );
}
