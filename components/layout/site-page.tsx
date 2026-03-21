import type { ReactNode } from "react";
import { SiteHeader } from "@/components/layout/site-header";

export function SitePage({ children }: { children: ReactNode }) {
  return (
    <div className="relative z-[1] min-h-full">
      <SiteHeader />
      {children}
    </div>
  );
}
