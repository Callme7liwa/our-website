"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

const spring = { stiffness: 120, damping: 22, mass: 0.4 };

export function MouseGrid() {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, spring);
  const sy = useSpring(my, spring);

  const gradient = useMotionTemplate`radial-gradient(420px circle at ${sx} ${sy}, rgba(224,255,37,0.16), transparent 62%)`;

  useEffect(() => {
    const el = document.getElementById("mouse-grid-surface");
    if (!el) return;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      mx.set(Math.min(1, Math.max(0, x)));
      my.set(Math.min(1, Math.max(0, y)));
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    return () => el.removeEventListener("pointermove", onMove);
  }, [mx, my]);

  return (
    <div
      id="mouse-grid-surface"
      className="relative isolate aspect-[4/3] w-full max-w-xl overflow-hidden rounded-sm border border-ghost/[0.08] bg-card/60 shadow-[inset_0_1px_0_rgba(249,249,249,0.06)] md:aspect-square"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(249,249,249,0.06) 0.5px, transparent 0.5px),
            linear-gradient(to bottom, rgba(249,249,249,0.06) 0.5px, transparent 0.5px)
          `,
          backgroundSize: "28px 28px",
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: gradient }}
      />
      <svg
        className="absolute inset-0 h-full w-full text-volt/25"
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden
      >
        <motion.path
          d="M40 320 C120 120 200 80 360 200"
          stroke="currentColor"
          strokeWidth="0.75"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        />
        <motion.circle
          cx="200"
          cy="200"
          r="46"
          stroke="currentColor"
          strokeWidth="0.75"
          strokeDasharray="4 7"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
        />
        <motion.rect
          x="118"
          y="118"
          width="164"
          height="164"
          rx="3"
          stroke="rgba(249,249,249,0.12)"
          strokeWidth="0.75"
          initial={{ rotate: -6, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        />
      </svg>
    </div>
  );
}
