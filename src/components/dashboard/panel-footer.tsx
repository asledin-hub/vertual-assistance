"use client";

import { ArrowRight } from "lucide-react";
import { useI18n } from "@/i18n/provider";
import { LocalizedLink } from "@/components/i18n/localized-link";

export function PanelFooter({
  href,
  label,
  shown,
  total,
}: {
  href: string;
  label: string;
  shown: number;
  total: number;
}) {
  const { t } = useI18n();

  return (
    <div className="mt-auto flex shrink-0 items-center justify-between gap-2 border-t border-line px-4 py-2.5 sm:px-5">
      <span className="text-[10.5px] font-medium text-ink-muted">
        {shown < total
          ? t("panel.footer.showingOf", { shown, total })
          : t("panel.footer.total", { count: total })}
      </span>

      <LocalizedLink
        href={href}
        className="group flex items-center gap-1 rounded-lg text-[12px] font-semibold text-primary transition-colors hover:text-primary-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
      >
        {label}
        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
      </LocalizedLink>
    </div>
  );
}
