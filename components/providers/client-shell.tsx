"use client";

import Lenis from "lenis";
import { useEffect, type ReactNode } from "react";
import { CursorProvider } from "@/components/providers/cursor-context";
import { CursorBodyClass } from "@/components/providers/cursor-body-class";
import { CustomCursor } from "@/components/ui/custom-cursor";

function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.35,
    });

    let raf = 0;
    const tick = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);
}

export function ClientShell({ children }: { children: ReactNode }) {
  useLenis();

  return (
    <CursorProvider>
      <CursorBodyClass />
      <CustomCursor />
      {children}
    </CursorProvider>
  );
}
