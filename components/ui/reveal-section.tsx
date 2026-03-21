"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

type RevealSectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
} & Pick<HTMLMotionProps<"section">, "aria-label">;

/** Loose threshold so tall sections (e.g. full journal list) still reveal. */
const viewport = { once: true, margin: "0px 0px -8% 0px", amount: 0.05 };

export function RevealSection({
  children,
  className,
  id,
  ...rest
}: RevealSectionProps) {
  return (
    <motion.section
      id={id}
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
      {...rest}
    >
      {children}
    </motion.section>
  );
}
