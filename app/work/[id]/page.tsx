import { redirect } from "next/navigation";
import { defaultLocale } from "@/lib/i18n/config";
import projects from "@/content/work/projects.json";
import type { WorkProject } from "@/lib/content-types";

const dossiers = projects as WorkProject[];

export function generateStaticParams() {
  return dossiers.map((p) => ({ id: p.id }));
}

type Props = { params: Promise<{ id: string }> };

export default async function WorkDetailAliasPage({ params }: Props) {
  const { id } = await params;
  redirect(`/${defaultLocale}/work/${id}`);
}
