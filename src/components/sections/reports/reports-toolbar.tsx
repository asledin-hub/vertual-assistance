"use client";

import { Printer, RotateCcw } from "lucide-react";
import type { ReportRange } from "@/lib/reports";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";
import { rangeOptions } from "./reports-meta";

export function ReportsToolbar({
  range,
  onRange,
  rangeLabel,
  filterCount,
  onReset,
  onPrint,
}: {
  range: ReportRange;
  onRange: (range: ReportRange) => void;
  rangeLabel: string;
  filterCount: number;
  onReset: () => void;
  onPrint: () => void;
}) {
  const { t } = useI18n();

  return (
    <div className="panel flex shrink-0 flex-wrap items-center gap-2 px-3 py-2.5 sm:px-4 print:hidden">
      <span className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-ink-muted">
        {t("reports.toolbar.range")}
      </span>

      <div
        role="group"
        aria-label={t("reports.toolbar.range")}
        className="flex rounded-xl bg-[#eef0f9] p-0.5"
      >
        {rangeOptions.map((option) => {
          const active = range === option.id;

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onRange(option.id)}
              aria-pressed={active}
              className={cn(
                "h-7 rounded-[10px] px-2.5 text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
                active
                  ? "bg-white text-ink shadow-[0_4px_10px_-6px_rgba(8,21,60,0.5)]"
                  : "text-ink-muted hover:text-ink",
              )}
            >
              {t(option.labelKey)}
            </button>
          );
        })}
      </div>

      <span className="hidden rounded-full bg-[#f1f3fb] px-2 py-0.5 text-[10px] font-bold text-ink-soft sm:inline">
        {rangeLabel}
      </span>

      <div className="ms-auto flex items-center gap-2">
        {filterCount > 0 ? (
          <span className="rounded-full bg-[#edf1ff] px-2 py-0.5 text-[9.5px] font-bold text-[#3d5ff0]">
            {t("reports.toolbar.filters").replace(
              "{count}",
              String(filterCount),
            )}
          </span>
        ) : null}

        <button
          type="button"
          onClick={onPrint}
          className="flex h-8 items-center gap-1.5 rounded-lg border border-line bg-white px-2.5 text-[11px] font-bold text-ink-soft transition-colors hover:border-primary/30 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
        >
          <Printer className="size-3.5" />
          {t("reports.toolbar.print")}
        </button>

        <button
          type="button"
          onClick={onReset}
          disabled={filterCount === 0}
          className="flex h-8 items-center gap-1.5 rounded-lg border border-line bg-white px-2.5 text-[11px] font-bold text-ink-soft transition-colors hover:border-primary/30 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25 disabled:cursor-default disabled:opacity-45 disabled:hover:border-line disabled:hover:text-ink-soft"
        >
          <RotateCcw className="size-3.5" />
          {t("reports.toolbar.reset")}
        </button>
      </div>
    </div>
  );
}
