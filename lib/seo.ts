const DEFAULT_SITE_URL = "https://intellisoft-agency.com";

function normalizeSiteUrl(raw?: string): string {
  const value = (raw ?? DEFAULT_SITE_URL).trim();
  return value.replace(/\/+$/, "");
}

export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL ?? process.env.SITE_URL);

export function absoluteUrl(pathname: string = "/"): string {
  const safePath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${SITE_URL}${safePath}`;
}
