"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";
import { useCursorLabel } from "@/components/providers/cursor-context";

const spring = { stiffness: 420, damping: 36, mass: 0.35 };

export function CustomCursor() {
  const { label } = useCursorLabel();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const desktop = window.matchMedia("(min-width: 768px)");

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };

    const bind = () => {
      if (fine.matches && desktop.matches) {
        window.addEventListener("mousemove", onMove, { passive: true });
      } else {
        window.removeEventListener("mousemove", onMove);
      }
    };

    bind();
    fine.addEventListener("change", bind);
    desktop.addEventListener("change", bind);
    return () => {
      fine.removeEventListener("change", bind);
      desktop.removeEventListener("change", bind);
      window.removeEventListener("mousemove", onMove);
    };
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[2147483647] hidden -translate-x-1/2 -translate-y-1/2 md:block"
      style={{ left: sx, top: sy }}
    >
      <motion.div
        className="flex items-center justify-center rounded-full border backdrop-blur-sm"
        style={{
          backgroundColor: "var(--cursor-surface)",
          borderColor: "var(--cursor-border)",
          boxShadow: `0 0 24px var(--cursor-glow)`,
        }}
        animate={{
          width: label ? 72 : 20,
          height: label ? 32 : 20,
          borderRadius: 999,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 38 }}
      >
        {label ? (
          <span className="px-2 text-[10px] font-mono uppercase tracking-[0.2em] text-ghost">
            {label}
          </span>
        ) : (
          <span className="size-2 rounded-full bg-volt shadow-[0_0_14px_rgba(224,255,37,0.95)] ring-2 ring-volt/30" />
        )}
      </motion.div>
    </motion.div>
  );
}
