"use client";

import { BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatMinutes, type ChartBucket } from "@/lib/reports";
import { useI18n } from "@/i18n/provider";

export function FocusChart({
  buckets,
  title,
  subtitle,
  recovered,
  selectedKey,
  onSelect,
  dimmed,
}: {
  buckets: ChartBucket[];
  title: string;
  subtitle: string;
  recovered: string;
  selectedKey: string | null;
  onSelect: (key: string | null) => void;
  /** Visually de-emphasize bars when a category filter is active. */
  dimmed?: boolean;
}) {
  const { t } = useI18n();
  const peak = Math.max(1, ...buckets.map((point) => point.minutes));
  const total = buckets.reduce((sum, point) => sum + point.minutes, 0);
  const savedTotal = buckets.reduce((sum, point) => sum + point.savedMinutes, 0);
  const selected =
    buckets.find((point) => point.key === selectedKey) ?? null;

  const minutesShort = (count: number) =>
    t("reports.chart.minutesShort").replace("{count}", String(count));

  return (
    <section className="rounded-[24px] border border-white bg-white/85 p-4 shadow-card backdrop-blur-sm sm:p-5 print:break-inside-avoid print:bg-white print:shadow-none">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-xl bg-[#edf1ff] text-[#3d5ff0]">
            <BarChart3 className="size-[17px]" />
          </span>
          <div className="min-w-0">
            <h2 className="font-display text-[14px] font-bold tracking-tight text-ink">
              {title}
            </h2>
            <p className="text-[11px] text-ink-muted">{subtitle}</p>
          </div>
        </div>

        <span className="rounded-full bg-[#e8f9f1] px-2.5 py-1 text-[10.5px] font-bold text-[#2fa873]">
          {recovered}
        </span>
      </div>

      <div className="scroll-thin mt-5 flex h-[200px] items-end gap-1.5 overflow-x-auto pb-0.5 sm:gap-3 print:overflow-visible">
        {buckets.map((point) => {
          const height = Math.max(8, Math.round((point.minutes / peak) * 100));
          const best = point.minutes === peak;
          const isSelected = selectedKey === point.key;

          return (
            <button
              key={point.key}
              type="button"
              onClick={() => onSelect(isSelected ? null : point.key)}
              aria-pressed={isSelected}
              aria-label={t("reports.chart.aria")
                .replace("{day}", point.label)
                .replace("{minutes}", String(point.minutes))}
              className="group flex h-full min-w-[34px] flex-1 flex-col items-center justify-end gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
            >
              <span
                className={cn(
                  "text-[9.5px] font-bold transition-colors",
                  isSelected
                    ? "text-ink"
                    : best
                      ? "text-ink"
                      : "text-ink-muted group-hover:text-ink",
                  dimmed && !isSelected && "opacity-60",
                )}
              >
                {minutesShort(point.minutes)}
              </span>

              <div className="flex w-full flex-1 items-end overflow-hidden rounded-t-lg bg-[#f4f5fb]">
                <div
                  className={cn(
                    "w-full rounded-t-lg transition-[height,opacity,filter] duration-300",
                    best || isSelected
                      ? "bg-[linear-gradient(180deg,#799dfc,#4b71fa)]"
                      : "bg-[linear-gradient(180deg,#dbe2ff,#bac0f3)]",
                    isSelected && "ring-1 ring-primary/40",
                    dimmed && !isSelected && "opacity-45",
                  )}
                  style={{ height: `${height}%` }}
                />
              </div>

              <span
                className={cn(
                  "whitespace-nowrap text-[10px] font-semibold",
                  isSelected || best ? "text-ink" : "text-ink-muted",
                )}
              >
                {point.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected day / bucket detail */}
      <div className="mt-4 rounded-xl border border-line/70 bg-[#f8f9ff] p-3">
        {selected ? (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-ink-muted">
                {t("reports.chart.selected")} · {selected.label}
              </p>
              <p className="mt-1 text-[12px] font-semibold text-ink">
                {formatMinutes(selected.minutes)}{" "}
                <span className="font-medium text-ink-soft">
                  {t("reports.chart.focusSuffix")}
                </span>
                {" · "}
                {formatMinutes(selected.savedMinutes)}{" "}
                <span className="font-medium text-ink-soft">
                  {t("reports.chart.savedSuffix")}
                </span>
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="rounded-full bg-[#edf1ff] px-2 py-0.5 text-[9.5px] font-bold text-[#3d5ff0]">
                {Math.round((selected.minutes / (total || 1)) * 100)}%{" "}
                {t("reports.chart.share")}
              </span>
              <button
                type="button"
                onClick={() => onSelect(null)}
                className="rounded-md px-1.5 py-0.5 text-[9.5px] font-bold text-ink-muted transition-colors hover:bg-white hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
              >
                {t("reports.chart.clear")}
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] leading-relaxed text-ink-soft">
              {t("reports.chart.selectHint")}
            </p>
            <p className="text-[10.5px] font-bold text-ink-muted">
              {t("reports.chart.savedTotal").replace(
                "{time}",
                formatMinutes(savedTotal),
              )}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
