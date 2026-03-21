import { redirect } from "next/navigation";
import { defaultLocale } from "@/lib/i18n/config";

/** Unprefixed `/journal` must not hit `app/[locale]/page` with locale="journal". */
export default function JournalAliasPage() {
  redirect(`/${defaultLocale}/journal`);
}
