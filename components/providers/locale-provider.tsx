"use client";

import type { ReactNode } from "react";
import { createContext, useContext, useMemo } from "react";
import type { Locale } from "@/lib/i18n/config";
import { localePrefix } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";
import { createTranslator } from "@/lib/i18n/messages";

type Ctx = {
  locale: Locale;
  prefix: string;
  messages: Messages;
  t: ReturnType<typeof createTranslator>;
};

const LocaleContext = createContext<Ctx | null>(null);

const FALLBACK_CTX: Ctx = {
  locale: "en",
  prefix: "/en",
  messages: {} as Messages,
  t: (key: string) => key,
};

export function LocaleProvider({
  locale,
  messages,
  children,
}: {
  locale: Locale;
  messages: Messages;
  children: ReactNode;
}) {
  const value = useMemo<Ctx>(() => {
    const t = createTranslator(messages);
    return {
      locale,
      prefix: localePrefix(locale),
      messages,
      t,
    };
  }, [locale, messages]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocaleContext() {
  const ctx = useContext(LocaleContext);
  return ctx ?? FALLBACK_CTX;
}

export function useTranslations() {
  return useLocaleContext().t;
}

export function useLocale() {
  const { locale, prefix } = useLocaleContext();
  return { locale, prefix };
}
