"use client";

import { useCursorLabel } from "@/components/providers/cursor-context";
import type { HTMLAttributes, ReactNode } from "react";

type CursorTargetProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  label: string;
};

export function CursorTarget({
  children,
  label,
  onMouseEnter,
  onMouseLeave,
  ...rest
}: CursorTargetProps) {
  const { setLabel } = useCursorLabel();

  return (
    <div
      onMouseEnter={(e) => {
        setLabel(label);
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        setLabel(null);
        onMouseLeave?.(e);
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
