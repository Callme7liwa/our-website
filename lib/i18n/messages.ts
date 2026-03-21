import type { Locale } from "@/lib/i18n/config";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";

const catalogs = { en, fr } as const;

export type Messages = typeof en;

export function getMessages(locale: Locale): Messages {
  return catalogs[locale];
}

function lookupString(messages: Messages, key: string): string {
  const parts = key.split(".");
  let cur: unknown = messages;
  for (const p of parts) {
    if (cur && typeof cur === "object" && p in (cur as object)) {
      cur = (cur as Record<string, unknown>)[p];
    } else {
      return key;
    }
  }
  return typeof cur === "string" ? cur : key;
}

export function createTranslator(messages: Messages) {
  return function t(key: string, vars?: Record<string, string | number>): string {
    let s = lookupString(messages, key);
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        s = s.split(`{${k}}`).join(String(v));
      }
    }
    return s;
  };
}
