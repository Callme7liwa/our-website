"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { KeyboardEvent } from "react";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { IndustryIcon } from "@/components/industry/industry-icon";
import { useTranslations } from "@/components/providers/locale-provider";
import type { IndustryGroup, IndustryId } from "@/lib/content-types";

type SharedProps = {
  data: IndustryGroup[];
  /** Compact trigger for sticky toolbars (e.g. Work page) */
  compact?: boolean;
  className?: string;
};

export type IndustryComboboxProps =
  | (SharedProps & {
      allowAll?: false;
      active: IndustryId;
      onChange: (id: IndustryId) => void;
    })
  | (SharedProps & {
      allowAll: true;
      active: IndustryId | "all";
      onChange: (id: IndustryId | "all") => void;
      allLabel?: string;
    });

type Row = { kind: "all" } | { kind: "industry"; g: IndustryGroup };

function filterIndustryGroups(data: IndustryGroup[], filterText: string): IndustryGroup[] {
  const q = filterText.trim().toLowerCase();
  if (!q) return data;
  return data.filter(
    (g) =>
      g.label.toLowerCase().includes(q) ||
      g.id.includes(q) ||
      g.summary.toLowerCase().includes(q) ||
      g.metric.toLowerCase().includes(q) ||
      g.usecases.some(
        (u) =>
          u.title.toLowerCase().includes(q) || u.detail.toLowerCase().includes(q),
      ),
  );
}

function IconAllVerticals({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className ?? "h-6 w-6 text-volt/90"}
      aria-hidden
    >
      <path
        d="M4 5h7v7H4V5Zm9 0h7v7h-7V5ZM4 14h7v7H4v-7Zm9 0h7v7h-7v-7Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IndustryCombobox(props: IndustryComboboxProps) {
  const t = useTranslations();
  const allowAll = props.allowAll === true;
  const allLabel = allowAll ? (props.allLabel ?? t("combobox.allVerticals")) : "";
  const compact = props.compact === true;
  const rootClass = props.className ?? "";

  const listId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [filterText, setFilterText] = useState("");
  const [highlight, setHighlight] = useState(0);
  const [panelPos, setPanelPos] = useState({ top: 0, left: 0, width: 0, maxH: 400 });

  const active: IndustryId | "all" = allowAll ? props.active : props.active;
  const onChange = props.onChange as (id: IndustryId | "all") => void;
  const data = props.data;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- portal target only exists after hydration
    setMounted(true);
  }, []);

  const activeGroup = useMemo(() => {
    if (allowAll && active === "all") return null;
    return data.find((g) => g.id === active) ?? data[0];
  }, [active, allowAll, data]);

  const industryFiltered = useMemo(
    () => filterIndustryGroups(data, filterText),
    [data, filterText],
  );

  const rows: Row[] = useMemo(() => {
    const r: Row[] = [];
    if (allowAll) r.push({ kind: "all" });
    for (const g of industryFiltered) r.push({ kind: "industry", g });
    return r;
  }, [allowAll, industryFiltered]);

  const syncPosition = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const pad = 8;
    const maxH = Math.min(420, Math.max(200, window.innerHeight - r.bottom - pad - 16));
    setPanelPos({
      top: r.bottom + pad,
      left: r.left,
      width: r.width,
      maxH,
    });
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    syncPosition();
    const onWin = () => syncPosition();
    window.addEventListener("scroll", onWin, true);
    window.addEventListener("resize", onWin);
    return () => {
      window.removeEventListener("scroll", onWin, true);
      window.removeEventListener("resize", onWin);
    };
  }, [open, syncPosition]);

  useEffect(() => {
    if (!open) return;
    requestAnimationFrame(() => searchRef.current?.focus());
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const row = listRef.current?.querySelector(`[data-idx="${highlight}"]`);
    row?.scrollIntoView({ block: "nearest" });
  }, [highlight, open, rows]);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      const t = e.target as Node;
      if (triggerRef.current?.contains(t)) return;
      if (panelRef.current?.contains(t)) return;
      setOpen(false);
      setFilterText("");
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  const chooseRow = (row: Row) => {
    if (row.kind === "all") onChange("all");
    else onChange(row.g.id);
    setOpen(false);
    setFilterText("");
    triggerRef.current?.focus();
  };

  const openPanel = () => {
    const list = rows;
    const idx = list.findIndex((r) =>
      r.kind === "all" ? active === "all" : r.g.id === active,
    );
    setHighlight(idx >= 0 ? idx : 0);
    setOpen(true);
  };

  const onTriggerKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openPanel();
    }
  };

  const onSearchKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      setFilterText("");
      triggerRef.current?.focus();
      return;
    }
    if (rows.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlight((h) => (h + 1) % rows.length);
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlight((h) => (h - 1 + rows.length) % rows.length);
    }
    if (e.key === "Enter") {
      e.preventDefault();
      const row = rows[highlight];
      if (row) chooseRow(row);
    }
  };

  const onFilterChange = (v: string) => {
    setFilterText(v);
    const nextIndustries = filterIndustryGroups(data, v);
    const count = (allowAll ? 1 : 0) + nextIndustries.length;
    setHighlight((h) => (count === 0 ? 0 : Math.min(h, count - 1)));
  };

  const dropdown =
    mounted &&
    createPortal(
      <AnimatePresence>
        {open ? (
          <motion.div
            key="industry-panel"
            ref={panelRef}
            role="listbox"
            id={listId}
            aria-label={allowAll ? t("combobox.ariaListFilter") : t("combobox.ariaListIndustries")}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed z-[200] flex flex-col overflow-hidden rounded-xl border border-ghost/15 bg-card shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl"
            style={{
              top: panelPos.top,
              left: Math.max(12, Math.min(panelPos.left, window.innerWidth - panelPos.width - 12)),
              width: Math.max(panelPos.width, compact ? 260 : 280),
              maxHeight: panelPos.maxH,
            }}
          >
            <div className="shrink-0 border-b border-ghost/[0.08] p-2">
              <input
                ref={searchRef}
                type="search"
                placeholder={allowAll ? t("combobox.searchVerticals") : t("combobox.filterIndustries")}
                value={filterText}
                onChange={(e) => onFilterChange(e.target.value)}
                onKeyDown={onSearchKeyDown}
                autoComplete="off"
                className="w-full rounded-lg border border-ghost/[0.1] bg-ink/20 px-3 py-2 font-mono text-xs text-ghost placeholder:text-ghost/35 outline-none ring-volt/25 focus:border-volt/40 focus:ring-2"
                aria-controls={listId}
              />
            </div>
            <div ref={listRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-1">
              {rows.length === 0 ? (
                <p className="px-3 py-6 text-center text-sm text-ghost/50">
                  {t("combobox.noMatches")}
                </p>
              ) : (
                rows.map((row, i) => {
                  if (row.kind === "all") {
                    const selected = active === "all";
                    const hi = i === highlight;
                    return (
                      <button
                        key="__all__"
                        type="button"
                        role="option"
                        aria-selected={selected}
                        data-idx={i}
                        className={`flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left transition-colors ${
                          hi
                            ? "bg-volt/15 ring-1 ring-volt/25"
                            : "hover:bg-ghost/[0.06]"
                        }`}
                        onMouseEnter={() => setHighlight(i)}
                        onClick={() => chooseRow(row)}
                      >
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-ghost/[0.08] bg-ink/25">
                          <IconAllVerticals className="h-5 w-5 text-volt/90" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-medium text-ghost">{allLabel}</span>
                          <span className="mt-0.5 block font-mono text-[10px] text-ghost/45">
                            {t("combobox.everyDossier", { count: data.length })}
                          </span>
                        </span>
                        {selected ? (
                          <span className="shrink-0 font-mono text-[10px] text-volt" aria-hidden>
                            ●
                          </span>
                        ) : null}
                      </button>
                    );
                  }
                  const g = row.g;
                  const selected = g.id === active;
                  const hi = i === highlight;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      data-idx={i}
                      className={`flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left transition-colors ${
                        hi
                          ? "bg-volt/15 ring-1 ring-volt/25"
                          : "hover:bg-ghost/[0.06]"
                      }`}
                      onMouseEnter={() => setHighlight(i)}
                      onClick={() => chooseRow(row)}
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-ghost/[0.08] bg-ink/25">
                        <IndustryIcon id={g.id} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium text-ghost">{g.label}</span>
                        <span className="mt-0.5 block font-mono text-[10px] text-ghost/45">
                          {g.metric}
                        </span>
                      </span>
                      {selected ? (
                        <span className="shrink-0 font-mono text-[10px] text-volt" aria-hidden>
                          ●
                        </span>
                      ) : null}
                    </button>
                  );
                })
              )}
            </div>
            <p className="shrink-0 border-t border-ghost/[0.06] px-3 py-2 font-mono text-[10px] text-ghost/40">
              {t("combobox.keyboardHint")}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>,
      document.body,
    );

  const triggerLabel = compact ? t("combobox.verticalFilter") : t("combobox.businessType");

  const triggerClasses = compact
    ? "flex w-full items-center gap-2.5 rounded-lg border border-ghost/[0.12] bg-card/60 px-3 py-2 text-left outline-none ring-volt/20 transition-colors hover:border-ghost/[0.2] focus:border-volt/40 focus:ring-2"
    : "mt-2 flex w-full items-center gap-3 rounded-xl border border-ghost/[0.12] bg-card/60 px-4 py-3.5 text-left outline-none ring-volt/20 transition-colors hover:border-ghost/[0.2] focus:border-volt/40 focus:ring-2";

  const titleClass = compact ? "font-serif text-base text-ghost" : "font-serif text-lg text-ghost";
  const metricClass = compact ? "font-mono text-[10px] text-volt" : "font-mono text-[11px] text-volt";
  const iconWrapClass = compact
    ? "flex size-8 shrink-0 items-center justify-center rounded-md border border-ghost/[0.1] bg-ink/25"
    : "flex size-10 shrink-0 items-center justify-center rounded-lg border border-ghost/[0.1] bg-ink/25";

  return (
    <div className={`relative w-full ${compact ? "max-w-none" : "max-w-lg"} ${rootClass}`}>
      {!compact ? (
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ghost/45">
          {triggerLabel}
        </p>
      ) : null}
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-haspopup="listbox"
        aria-label={compact ? `${triggerLabel}: ${allowAll && active === "all" ? allLabel : activeGroup?.label ?? ""}` : undefined}
        onClick={() => {
          if (open) {
            setOpen(false);
            setFilterText("");
            return;
          }
          openPanel();
        }}
        onKeyDown={onTriggerKeyDown}
        className={triggerClasses}
      >
        <span className={iconWrapClass}>
          {allowAll && active === "all" ? (
            <IconAllVerticals className="h-5 w-5 text-volt/90" />
          ) : activeGroup ? (
            <IndustryIcon id={activeGroup.id} />
          ) : null}
        </span>
        <span className="min-w-0 flex-1">
          <span className={`block truncate ${titleClass}`}>
            {allowAll && active === "all"
              ? allLabel
              : activeGroup?.label ?? ""}
          </span>
          <span className={`mt-0.5 block truncate ${metricClass}`}>
            {allowAll && active === "all"
              ? t("combobox.everyDossier", { count: data.length })
              : activeGroup?.metric ?? ""}
          </span>
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          className={`shrink-0 text-ghost/50 ${compact ? "scale-90" : ""}`}
          aria-hidden
        >
          <svg className={compact ? "size-4" : "size-5"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.span>
      </button>
      {!compact ? (
        <p className="mt-2 text-xs leading-relaxed text-ghost/45">
          {t("combobox.footerHint", { count: data.length })}
        </p>
      ) : null}
      {dropdown}
    </div>
  );
}
