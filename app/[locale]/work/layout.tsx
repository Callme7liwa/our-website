import type { ReactNode } from "react";
import { SitePage } from "@/components/layout/site-page";

export default function WorkLayout({ children }: { children: ReactNode }) {
  return <SitePage>{children}</SitePage>;
}
