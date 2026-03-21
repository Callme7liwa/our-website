"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useState } from "react";
import { useTranslations } from "@/components/providers/locale-provider";
import type { ArticleMeta } from "@/lib/content-types";
import { BLUR_DATA_URL } from "@/lib/image-blur";
import { CursorTarget } from "@/components/ui/cursor-target";

export function AiJournal({
  articles,
  articleBasePath = "/journal",
  moreHref,
  totalListed,
  variant = "default",
}: {
  articles: ArticleMeta[];
  articleBasePath?: string;
  moreHref?: string;
  totalListed?: number;
  variant?: "default" | "index";
}) {
  const t = useTranslations();
  const total = totalListed ?? articles.length;
  const [hovered, setHovered] = useState<ArticleMeta | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 280, damping: 28, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 280, damping: 28, mass: 0.35 });

  return (
    <div className="relative mx-auto max-w-6xl px-5 md:px-8">
      {variant === "default" ? (
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-volt/85">
            {t("journal.kicker")}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-ghost md:text-4xl">
            {t("journal.title")}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ghost/60">
            {t("journal.lede")}
          </p>
        </div>
      ) : null}

      <div
        className={
          variant === "index"
            ? "border-t border-ghost/[0.08]"
            : "mt-14 border-t border-ghost/[0.08]"
        }
      >
        {articles.map((a, i) => (
          <CursorTarget
            key={a.slug}
            label={t("journal.cursorRead")}
            className="group border-b border-ghost/[0.06]"
            onMouseEnter={(e) => {
              setHovered(a);
              x.set(e.clientX + 18);
              y.set(e.clientY + 18);
            }}
            onMouseMove={(e) => {
              x.set(e.clientX + 18);
              y.set(e.clientY + 18);
            }}
            onMouseLeave={() =>
              setHovered((h) => (h?.slug === a.slug ? null : h))
            }
          >
            <Link
              href={`${articleBasePath}/${a.slug}`}
              className="block outline-none focus-visible:ring-2 focus-visible:ring-volt/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              <div className="flex flex-col gap-6 py-10 md:flex-row md:items-start md:justify-between md:gap-16">
                <div className="flex items-center gap-6 md:w-52 md:shrink-0">
                  <span className="font-mono text-[11px] text-ghost/35">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ghost/45">
                      {a.date} · {a.readingMinutes} {t("journal.minRead")}
                    </p>
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="max-w-2xl font-serif text-xl font-normal tracking-tight text-ghost transition-colors group-hover:text-volt/90 md:text-2xl">
                    {a.title}
                  </h3>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ghost/55">
                    {a.excerpt}
                  </p>
                </div>
                <div className="hidden md:block md:w-32" />
              </div>
            </Link>
          </CursorTarget>
        ))}
      </div>

      {moreHref ? (
        <div className="mt-12 flex flex-col gap-3 border-t border-ghost/[0.06] pt-10 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-ghost/45">
            {t("journal.showing", { shown: articles.length, total })}
          </p>
          <Link
            href={moreHref}
            className="inline-flex w-fit items-center font-mono text-[11px] uppercase tracking-[0.22em] text-volt transition-colors hover:text-ghost"
          >
            {t("journal.allEntries")}
          </Link>
        </div>
      ) : null}

      {hovered ? (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-40 hidden h-[120px] w-[180px] overflow-hidden rounded-sm border border-ghost/[0.12] bg-card shadow-[0_18px_60px_rgba(0,0,0,0.55)] md:block"
          style={{ x: sx, y: sy }}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
        >
          <Image
            src={hovered.previewImage}
            alt=""
            fill
            sizes="180px"
            className="object-cover"
            placeholder="blur"
            blurDataURL={BLUR_DATA_URL}
          />
        </motion.div>
      ) : null}
    </div>
  );
}
