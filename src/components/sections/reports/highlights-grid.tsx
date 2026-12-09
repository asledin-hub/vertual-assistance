"use client";

import type { LucideIcon } from "lucide-react";
import { CheckCheck, CheckCircle2, Sparkles, TriangleAlert } from "lucide-react";
import { LocalizedLink } from "@/components/i18n/localized-link";
import type { ReportHighlight } from "@/lib/reports";
import { toneStyles } from "@/lib/tone";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";

const insightIcons: Record<string, LucideIcon> = {
  mint: CheckCircle2,
  amber: TriangleAlert,
  blue: Sparkles,
  violet: CheckCheck,
};

export function HighlightsGrid({
  highlights,
  handledIds,
  onAria,
}: {
  highlights: ReportHighlight[];
  handledIds: string[];
  onAria: (highlight: ReportHighlight) => void;
}) {
  const { t } = useI18n();

  return (
    <section className="rounded-[24px] border border-white bg-white/85 p-4 shadow-card backdrop-blur-sm sm:p-5">
      <h2 className="font-display text-[14px] font-bold tracking-tight text-ink">
        {t("reports.insights.title")}
      </h2>

      {highlights.length === 0 ? (
        <p className="mt-3 rounded-xl border border-dashed border-line px-3 py-4 text-center text-[11px] text-ink-muted">
          {t("reports.insights.empty")}
        </p>
      ) : (
        <ul className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {highlights.map((highlight) => {
            const Icon = insightIcons[highlight.tone] ?? Sparkles;
            const handled = handledIds.includes(highlight.id);

            return (
              <li
                key={highlight.id}
                className={cn(
                  "flex flex-col rounded-2xl border bg-[#fbfbff] p-3 transition-colors",
                  handled
                    ? "border-[#2fa873]/35 bg-[#f0fbf6]"
                    : "border-line/80",
                )}
              >
                <span
                  className={cn(
                    "flex size-7 items-center justify-center rounded-lg",
                    handled
                      ? "bg-[#e8f9f1] text-[#2fa873]"
                      : toneStyles[highlight.tone].soft,
                  )}
                >
                  <Icon className="size-3.5" />
                </span>

                <p className="mt-2 text-[12px] font-semibold text-ink">
                  {highlight.title}
                </p>
                <p className="mt-1 flex-1 text-[10.5px] leading-relaxed text-ink-soft">
                  {highlight.body}
                </p>

                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  <LocalizedLink
                    href={highlight.href}
                    className="flex h-7 items-center justify-center gap-1 rounded-lg border border-line bg-white px-2 text-[10px] font-bold text-ink-soft transition-colors hover:border-primary/30 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
                  >
                    {highlight.actionLabel}
                  </LocalizedLink>

                  <button
                    type="button"
                    onClick={() => onAria(highlight)}
                    disabled={handled}
                    className={cn(
                      "flex h-7 items-center justify-center gap-1 rounded-lg px-2 text-[10px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
                      handled
                        ? "cursor-default bg-[#e8f9f1] text-[#2fa873]"
                        : "bg-primary text-white hover:bg-primary-strong",
                    )}
                  >
                    {handled ? (
                      <CheckCheck className="size-3" />
                    ) : (
                      <Sparkles className="size-3" />
                    )}
                    {handled ? t("reports.insights.handled") : highlight.ariaLabel}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
