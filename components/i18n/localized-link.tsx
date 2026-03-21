"use client";

import Link, { type LinkProps } from "next/link";
import type { ReactNode } from "react";
import { useLocale } from "@/components/providers/locale-provider";

function localizeHref(href: string, prefix: string): string {
  if (href.startsWith("http://") || href.startsWith("https://") || href.startsWith("mailto:")) {
    return href;
  }
  if (href.startsWith("/#")) {
    return `${prefix}${href.slice(1)}`;
  }
  if (href === "/") {
    return prefix;
  }
  if (href.startsWith("/")) {
    return `${prefix}${href}`;
  }
  return href;
}

type Props = Omit<LinkProps, "href"> & {
  href: string;
  children: ReactNode;
  className?: string;
};

export function LocalizedLink({ href, children, ...rest }: Props) {
  const { prefix } = useLocale();
  return (
    <Link href={localizeHref(href, prefix)} {...rest}>
      {children}
    </Link>
  );
}
