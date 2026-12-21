"use client";

import { LocalizedLink } from "@/components/i18n/localized-link";
import { ArrowUpRight } from "lucide-react";
import type { CategoryTotal, ReportCategory } from "@/lib/reports";
import { formatMinutes, percentOf } from "@/lib/reports";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";
import { categoryMeta } from "./reports-meta";

export function CategoryBreakdown({
  categories,
  rangeLabel,
  active,
  onSelect,
  hrefFor,
}: {
  categories: CategoryTotal[];
  rangeLabel: string;
  active: ReportCategory | null;
  onSelect: (category: ReportCategory | null) => void;
  hrefFor: (category: ReportCategory) => string;
}) {
  const { t } = useI18n();
  const totalMinutes = categories.reduce((sum, row) => sum + row.minutes, 0);
  const totalSaved = categories.reduce((sum, row) => sum + row.savedMinutes, 0);

  return (
    <section className="rounded-[24px] border border-white bg-white/85 p-4 shadow-card backdrop-blur-sm sm:p-5 print:break-inside-avoid print:bg-white print:shadow-none">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display text-[14px] font-bold tracking-tight text-ink">
          {t("reports.where.title")}
        </h2>
        <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
          {rangeLabel}
        </span>
      </div>

      <ul className="mt-4 space-y-3.5">
        {categories.map((row) => {
          const meta = categoryMeta[row.id];
          const share = percentOf(row.minutes, totalMinutes);
          const isActive = active === row.id;

          return (
            <li key={row.id}>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSelect(isActive ? null : row.id)}
                  aria-pressed={isActive}
                  className={cn(
                    "flex min-w-0 flex-1 items-center justify-between gap-2 rounded-lg px-1 py-0.5 text-start transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25",
                    isActive ? "bg-[#f6f7ff]" : "hover:bg-[#fafbff]",
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2 text-[11.5px] font-semibold text-ink">
                    <span
                      className="size-2 shrink-0 rounded-full"
                      style={{ backgroundColor: meta.color }}
                    />
                    <span className="truncate">{t(meta.labelKey)}</span>
                  </span>
                  <span className="shrink-0 text-[10.5px] font-medium text-ink-muted">
                    {formatMinutes(row.minutes)} ·{" "}
                    {t("reports.where.count").replace(
                      "{count}",
                      String(row.count),
                    )}
                  </span>
                </button>

                <LocalizedLink
                  href={hrefFor(row.id)}
                  aria-label={`${t("reports.where.openIn")} ${t(meta.labelKey)}`}
                  title={hrefFor(row.id)}
                  className="flex size-7 shrink-0 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-[#edf1ff] hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
                >
                  <ArrowUpRight className="size-3.5" />
                </LocalizedLink>
              </div>

              <div className="ms-1 mt-1.5 flex items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#f1f2f7]">
                  <div
                    className="h-full rounded-full transition-[width]"
                    style={{
                      width: `${Math.max(4, share)}%`,
                      backgroundColor: meta.color,
                      opacity: active && !isActive ? 0.45 : 1,
                    }}
                  />
                </div>
                <span className="w-9 shrink-0 text-end text-[9.5px] font-bold text-ink-muted">
                  {share}%
                </span>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 rounded-xl bg-[#f8f9ff] p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-ink-muted">
            {t("reports.where.total")}
          </p>
          <p className="text-[11px] font-semibold text-ink-soft">
            {formatMinutes(totalMinutes)} ·{" "}
            {t("reports.chart.savedTotal").replace(
              "{time}",
              formatMinutes(totalSaved),
            )}
          </p>
        </div>
        {active ? (
          <p className="mt-2 text-[11px] leading-relaxed text-ink-soft">
            {t("reports.where.filtering").replace(
              "{category}",
              t(categoryMeta[active].labelKey),
            )}{" "}
            <button
              type="button"
              onClick={() => onSelect(null)}
              className="font-bold text-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
            >
              {t("reports.chart.clear")}
            </button>
          </p>
        ) : null}
      </div>

      {/* Aria read footer */}
      <div className="mt-3 rounded-xl bg-[#f4f6ff] p-3">
        <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#7250e8]">
          {t("reports.where.read")}
        </p>
        <p className="mt-1 text-[11.5px] leading-relaxed text-ink-soft">
          {t("reports.where.readBody")}
        </p>
      </div>
    </section>
  );
}
