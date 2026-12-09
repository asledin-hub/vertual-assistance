"use client";

import {
  CalendarDays,
  ChevronLeft,
  Plus,
  Sparkles,
  Star,
} from "lucide-react";
import type { CalendarEvent } from "@/lib/types";
import {
  focusMinutes,
  formatDayLong,
  formatTime,
} from "@/lib/calendar";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";
import { kindDotClass } from "./calendar-meta";

export function DaySummary({
  date,
  events,
  ariaPlanned,
  onBack,
  onSelectEvent,
  onCreate,
  onPlan,
}: {
  date: string;
  events: CalendarEvent[];
  ariaPlanned: boolean;
  onBack: () => void;
  onSelectEvent: (event: CalendarEvent) => void;
  onCreate: () => void;
  onPlan: () => void;
}) {
  const { locale, t } = useI18n();
  const focus = focusMinutes(events);

  return (
    <div className="flex h-full min-h-0 flex-col bg-white">
      <div className="flex shrink-0 items-center gap-1 border-b border-line px-2 py-1.5 sm:px-3">
        <button
          type="button"
          onClick={onBack}
          aria-label={t("calendar.details.back")}
          title={t("calendar.details.back")}
          className="flex size-8 items-center justify-center rounded-lg text-ink-soft transition-colors hover:bg-[#f1f3fb] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 lg:hidden"
        >
          <ChevronLeft className="size-4 rtl:rotate-180" />
        </button>

        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] font-bold text-ink">
            {formatDayLong(date, locale)}
          </p>
          <p className="text-[10px] font-medium text-ink-muted">
            {t("calendar.day.summary", {
              count: events.length,
              focus: t("calendar.duration.minutes", { count: focus }),
            })}
          </p>
        </div>
      </div>

      <div className="scroll-thin min-h-0 flex-1 overflow-y-auto p-3">
        <div className="rounded-2xl border border-[#e6e9ff] bg-[#f4f6ff] p-3">
          <div className="flex items-center gap-1.5">
            <Sparkles className="size-3.5 text-[#7250e8]" />
            <p className="text-[10px] font-bold uppercase tracking-[0.09em] text-[#7250e8]">
              {t("calendar.aria.title")}
            </p>
          </div>
          <p className="mt-1.5 text-[11px] font-medium leading-relaxed text-ink-soft">
            {t("calendar.aria.planBody")}
          </p>
          <button
            type="button"
            onClick={onPlan}
            disabled={ariaPlanned}
            className={cn(
              "mt-2.5 flex h-9 w-full items-center justify-center gap-1.5 rounded-xl text-[11.5px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
              ariaPlanned
                ? "cursor-default bg-[#e8f9f1] text-[#2fa873]"
                : "bg-primary text-white hover:bg-primary-strong",
            )}
          >
            <Sparkles className="size-3.5" />
            {ariaPlanned
              ? t("calendar.aria.planned")
              : t("calendar.aria.planCta")}
          </button>
        </div>

        <button
          type="button"
          onClick={onCreate}
          className="mt-2.5 flex h-9 w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-line bg-[#fbfbff] text-[11.5px] font-bold text-ink-soft transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
        >
          <Plus className="size-3.5" />
          {t("calendar.day.add")}
        </button>

        {events.length > 0 ? (
          <ul className="mt-3 flex flex-col gap-1.5">
            {events.map((event) => (
              <li key={event.id}>
                <button
                  type="button"
                  onClick={() => onSelectEvent(event)}
                  className="flex w-full items-start gap-2.5 rounded-xl border border-line bg-white p-2.5 text-start transition-colors hover:border-primary/25 hover:bg-[#f8f9ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
                >
                  <span className="w-12 shrink-0 pt-0.5 text-end">
                    <span className="block text-[10px] font-bold tabular-nums text-ink">
                      {formatTime(event.startMinutes, locale)}
                    </span>
                    <span className="block text-[9px] font-medium tabular-nums text-ink-muted">
                      {formatTime(event.endMinutes, locale)}
                    </span>
                  </span>

                  <span className="mt-1 flex flex-col items-center gap-0.5 self-stretch">
                    <span
                      className={cn(
                        "size-2 rounded-full",
                        kindDotClass[event.kind],
                      )}
                    />
                    <span className="w-px flex-1 bg-line" />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1">
                      <span className="truncate text-[12px] font-semibold text-ink">
                        {event.title}
                      </span>
                      {event.favorite ? (
                        <Star className="size-2.5 shrink-0 fill-[#e0a63c] text-[#e0a63c]" />
                      ) : null}
                      {event.createdBy === "aria" ? (
                        <Sparkles className="size-2.5 shrink-0 text-[#7250e8]" />
                      ) : null}
                    </span>
                    {event.location ? (
                      <span className="mt-0.5 block truncate text-[10px] text-ink-soft">
                        {event.location}
                      </span>
                    ) : null}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-6 flex flex-col items-center gap-1.5 text-center">
            <span className="flex size-10 items-center justify-center rounded-xl bg-[#f0ebff] text-[#7250e8]">
              <CalendarDays className="size-5" />
            </span>
            <p className="text-[12px] font-bold text-ink">
              {t("calendar.day.emptyTitle")}
            </p>
            <p className="max-w-[240px] text-[11px] leading-relaxed text-ink-soft">
              {t("calendar.day.emptyBody")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
