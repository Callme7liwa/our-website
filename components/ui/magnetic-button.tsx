"use client";

import { useCursorLabel } from "@/components/providers/cursor-context";
import { useRef, type ButtonHTMLAttributes, type ReactNode } from "react";

type MagneticButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  strength?: number;
  cursorLabel?: string;
};

export function MagneticButton({
  children,
  className = "",
  strength = 0.28,
  cursorLabel = "VIEW",
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const { setLabel } = useCursorLabel();

  const onMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    el.style.transform = `translate3d(${dx * strength}px, ${dy * strength}px, 0)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate3d(0,0,0)";
    setLabel(null);
  };

  return (
    <button
      ref={ref}
      type="button"
      className={`inline-flex transition-transform duration-200 will-change-transform ${className}`}
      onMouseMove={onMove}
      onMouseEnter={() => setLabel(cursorLabel)}
      onMouseLeave={onLeave}
      {...props}
    >
      {children}
    </button>
  );
}
