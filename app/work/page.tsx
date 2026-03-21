import { redirect } from "next/navigation";
import { defaultLocale } from "@/lib/i18n/config";

/** Unprefixed `/work` must not hit `app/[locale]/page` with locale="work". */
export default function WorkAliasPage() {
  redirect(`/${defaultLocale}/work`);
}
