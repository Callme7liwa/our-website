import type { AboutContent } from "@/lib/content-types";
import { RevealSection } from "@/components/ui/reveal-section";

export function AboutSection({
  content,
  snapshotTitle,
  snapshotBody,
}: {
  content: AboutContent;
  snapshotTitle: string;
  snapshotBody: string;
}) {
  return (
    <RevealSection
      id="about"
      className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32"
    >
      <div className="grid gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-volt/85">
            {content.eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-3xl font-normal tracking-tight text-ghost md:text-[2.35rem] md:leading-tight">
            {content.headline}
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-ghost/60 md:text-base">
            {content.lede}
          </p>
          <ul className="mt-12 space-y-10 border-t border-ghost/[0.08] pt-12">
            {content.pillars.map((p) => (
              <li key={p.title}>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ghost/45">
                  {p.title}
                </p>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-ghost/70">
                  {p.body}
                </p>
              </li>
            ))}
          </ul>

          {content.services && content.services.length > 0 && (
            <div className="mt-12 border-t border-ghost/[0.08] pt-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ghost/45">
                {content.servicesTitle ?? "Services"}
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {content.services.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-ghost/[0.14] bg-card/50 px-3 py-1.5 text-xs text-ghost/75"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          {content.skills && content.skills.length > 0 && (
            <div className="mt-8 border-t border-ghost/[0.08] pt-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ghost/45">
                {content.skillsTitle ?? "Skills"}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {content.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-volt/25 bg-volt/10 px-2.5 py-1 font-mono text-[10px] text-volt"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
        <aside className="flex flex-col justify-between gap-10 rounded-lg border border-ghost/[0.08] bg-card/40 p-8 shadow-[inset_0_1px_0_rgba(249,249,249,0.05)] backdrop-blur-md md:p-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-ghost/40">
              {snapshotTitle}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ghost/55">{snapshotBody}</p>
          </div>
          <dl className="grid gap-8">
            {content.stats.map((s) => (
              <div
                key={s.label}
                className="border-t border-ghost/[0.06] pt-8 first:border-t-0 first:pt-0"
              >
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ghost/45">
                  {s.label}
                </dt>
                <dd className="mt-2 font-serif text-3xl font-normal text-ghost">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </RevealSection>
  );
}
