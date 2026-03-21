import type { ReactNode } from "react";
import { SitePage } from "@/components/layout/site-page";

export default function JournalLayout({ children }: { children: ReactNode }) {
  return <SitePage>{children}</SitePage>;
}
