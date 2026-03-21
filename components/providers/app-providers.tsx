"use client";

import type { ReactNode } from "react";
import { ClientShell } from "@/components/providers/client-shell";
import { ThemeProvider } from "@/components/providers/theme-provider";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <ClientShell>{children}</ClientShell>
    </ThemeProvider>
  );
}
