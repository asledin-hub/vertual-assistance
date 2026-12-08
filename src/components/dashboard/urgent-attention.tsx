"use client";

import {
  ArrowUpRight,
  CalendarDays,
  ListChecks,
  Mail,
  type LucideIcon,
} from "lucide-react";
import type { AttentionMetric } from "@/lib/types";
import { toneStyles } from "@/lib/tone";
import { useI18n } from "@/i18n/provider";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { Panel } from "@/components/ui/panel";
import { IconTile } from "@/components/ui/icon-tile";
import { cn } from "@/lib/utils";

const metricIcons: Record<string, LucideIcon> = {
  mail: Mail,
  calendar: CalendarDays,
  tasks: ListChecks,
};

export function UrgentAttention({ metrics }: { metrics: AttentionMetric[] }) {
  const { t } = useI18n();
  const total = metrics.reduce((sum, metric) => sum + metric.attentionValue, 0);

  return (
    <Panel className="animate-fade-up overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 pb-3.5 pt-4 sm:px-5 sm:pt-5">
        <div className="flex items-center gap-2.5">
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex size-2.5 animate-pulse-soft rounded-full bg-[#e0453a]" />
            <span className="relative inline-flex size-2.5 rounded-full bg-[#e0453a]" />
          </span>

          <h2 className="font-display text-[15px] font-bold tracking-[-0.01em] text-ink">
            {t("dashboard.urgentTitle")}
          </h2>

          <span className="rounded-full bg-[#feeceb] px-2 py-0.5 text-[11px] font-bold text-[#e0453a]">
            {t("dashboard.urgentCount", { count: total })}
          </span>
        </div>

        <p className="text-[11px] font-medium text-ink-muted">
          {t("dashboard.sortedByImpact")}
        </p>
      </div>

      <div className="grid grid-cols-1 divide-y divide-line border-t border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {metrics.map((metric) => {
          const Icon = metricIcons[metric.icon] ?? Mail;
          return (
            <LocalizedLink
              key={metric.id}
              href={metric.href}
              className="group relative flex items-center gap-3.5 px-4 py-4 transition-colors hover:bg-[#f8f9ff] focus-visible:outline-none focus-visible:bg-[#f8f9ff] sm:px-5"
            >
              <IconTile tone={metric.tone} size="lg">
                <Icon className="size-[22px]" strokeWidth={1.9} />
              </IconTile>

              <div className="min-w-0">
                <div className="flex items-end gap-2">
                  <span className="font-display text-[32px] font-extrabold leading-none tracking-[-0.04em] text-ink">
                    {metric.value}
                  </span>
                  <span className="truncate pb-0.5 text-[12px] font-medium text-ink-soft">
                    {metric.label}
                  </span>
                </div>

                <p
                  className={cn(
                    "mt-1.5 flex items-center gap-1.5 text-[11.5px] font-semibold",
                    toneStyles[metric.tone].text,
                  )}
                >
                  <span
                    className={cn(
                      "size-1.5 shrink-0 rounded-full",
                      toneStyles[metric.tone].dot,
                    )}
                  />
                  <span className="truncate">{metric.attention}</span>
                </p>
              </div>

              <ArrowUpRight className="ms-auto size-4 shrink-0 text-ink-muted opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
            </LocalizedLink>
          );
        })}
      </div>
    </Panel>
  );
}