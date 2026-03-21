"use client";

import { useLayoutEffect } from "react";
import type { Locale } from "@/lib/i18n/config";

export function HtmlLangSync({ locale }: { locale: Locale }) {
  useLayoutEffect(() => {
    document.documentElement.lang = locale === "fr" ? "fr" : "en";
  }, [locale]);
  return null;
}
