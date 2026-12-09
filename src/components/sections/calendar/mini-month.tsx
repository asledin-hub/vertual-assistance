"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import type { CalendarEvent } from "@/lib/types";
import {
  buildMonthMatrix,
  formatDayLong,
  formatMonth,
  isSameMonth,
  isToday,
  parseISO,
} from "@/lib/calendar";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";

export function MiniMonth({
  month,
  selected,
  events,
  onPrev,
  onNext,
  onSelect,
}: {
  month: string;
  selected: string;
  events: CalendarEvent[];
  onPrev: () => void;
  onNext: () => void;
  onSelect: (date: string) => void;
}) {
  const { locale, t, dict } = useI18n();
  const matrix = buildMonthMatrix(month);
  const byDate = new Map<string, number>();

  for (const event of events) {
    byDate.set(event.date, (byDate.get(event.date) ?? 0) + 1);
  }

  return (
    <section className="rounded-2xl border border-line bg-white p-2.5">
      <div className="flex items-center justify-between gap-1">
        <button
          type="button"
          onClick={onPrev}
          aria-label={t("calendar.previous")}
          className="flex size-6 items-center justify-center rounded-lg text-ink-soft transition-colors hover:bg-[#f1f3fb] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
        >
          <ChevronLeft className="size-3.5 rtl:rotate-180" />
        </button>

        <p className="min-w-0 truncate text-[11px] font-bold text-ink">
          {formatMonth(month, locale)}
        </p>

        <button
          type="button"
          onClick={onNext}
          aria-label={t("calendar.next")}
          className="flex size-6 items-center justify-center rounded-lg text-ink-soft transition-colors hover:bg-[#f1f3fb] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
        >
          <ChevronRight className="size-3.5 rtl:rotate-180" />
        </button>
      </div>

      <div className="mt-2 grid grid-cols-7 gap-0.5">
        {dict["calendar.weekDays"].map((label) => (
          <span
            key={label}
            className="py-0.5 text-center text-[8px] font-bold uppercase tracking-[0.02em] text-ink-muted"
          >
            {label}
          </span>
        ))}

        {matrix.map((date) => {
          const inMonth = isSameMonth(date, month);
          const active = date === selected;
          const today = isToday(date);
          const count = byDate.get(date) ?? 0;

          return (
            <button
              key={date}
              type="button"
              onClick={() => onSelect(date)}
              title={formatDayLong(date, locale)}
              aria-label={formatDayLong(date, locale)}
              aria-current={today ? "date" : undefined}
              className={cn(
                "relative flex aspect-square items-center justify-center rounded-lg text-[10px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
                active
                  ? "bg-ink text-white"
                  : today
                    ? "bg-[#edf1ff] text-primary"
                    : inMonth
                      ? "text-ink-soft hover:bg-[#f1f3fb] hover:text-ink"
                      : "text-ink-muted/45 hover:bg-[#f7f8ff]",
              )}
            >
              {parseISO(date).getUTCDate()}
              {count > 0 ? (
                <span
                  className={cn(
                    "absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full",
                    active ? "bg-white/75" : "bg-primary/55",
                  )}
                />
              ) : null}
            </button>
          );
        })}
      </div>
    </section>
  );
}
