"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useI18n } from "@/i18n/provider";

type LinkProps = ComponentProps<typeof Link>;

export function LocalizedLink({ href, ...props }: LinkProps) {
  const { locale } = useI18n();

  let localizedHref = href;
  if (typeof href === "string" && href.startsWith("/") && !href.startsWith("//")) {
    localizedHref = href === "/" ? `/${locale}` : `/${locale}${href}`;
  }

  return <Link href={localizedHref} {...props} />;
}
