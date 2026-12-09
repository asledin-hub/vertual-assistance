"use client";

import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Plus,
  Sparkles,
  Star,
} from "lucide-react";
import type { CalendarEvent } from "@/lib/types";
import {
  formatMonth,
  formatTime,
  isToday,
  parseISO,
  weekDates,
} from "@/lib/calendar";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";
import { kindDotClass } from "./calendar-meta";

export function MobileDay({
  date,
  events,
  ariaPlanned,
  onSelectDate,
  onShiftWeek,
  onSelectEvent,
  onCreate,
  onPlan,
}: {
  date: string;
  /** All visible events; the strip dots and the day list both read from it. */
  events: CalendarEvent[];
  ariaPlanned: boolean;
  onSelectDate: (date: string) => void;
  onShiftWeek: (direction: -1 | 1) => void;
  onSelectEvent: (event: CalendarEvent) => void;
  onCreate: () => void;
  onPlan: () => void;
}) {
  const { locale, t, dict } = useI18n();
  const days = weekDates(date);
  const dotCounts = new Map<string, number>();

  for (const event of events) {
    dotCounts.set(event.date, (dotCounts.get(event.date) ?? 0) + 1);
  }

  const dayEvents = events
    .filter((event) => event.date === date)
    .sort(
      (a, b) =>
        a.startMinutes - b.startMinutes || a.endMinutes - b.endMinutes,
    );

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-white">
      <div className="flex shrink-0 items-center justify-between gap-1 border-b border-line px-2 py-1.5">
        <button
          type="button"
          onClick={() => onShiftWeek(-1)}
          aria-label={t("calendar.previous")}
          className="flex size-8 items-center justify-center rounded-lg text-ink-soft transition-colors hover:bg-[#f1f3fb] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
        >
          <ChevronLeft className="size-4 rtl:rotate-180" />
        </button>

        <p className="text-[11.5px] font-bold text-ink">
          {formatMonth(date, locale)}
        </p>

        <button
          type="button"
          onClick={() => onShiftWeek(1)}
          aria-label={t("calendar.next")}
          className="flex size-8 items-center justify-center rounded-lg text-ink-soft transition-colors hover:bg-[#f1f3fb] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
        >
          <ChevronRight className="size-4 rtl:rotate-180" />
        </button>
      </div>

      <div className="grid shrink-0 grid-cols-7 gap-1 border-b border-line px-2 py-2">
        {days.map((day) => {
          const weekday = (parseISO(day).getUTCDay() + 6) % 7;
          const active = day === date;
          const today = isToday(day);
          const count = dotCounts.get(day) ?? 0;

          return (
            <button
              key={day}
              type="button"
              onClick={() => onSelectDate(day)}
              aria-current={today ? "date" : undefined}
              aria-pressed={active}
              className={cn(
                "flex flex-col items-center gap-0.5 rounded-xl py-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
                active
                  ? "bg-ink text-white"
                  : today
                    ? "bg-[#edf1ff] text-primary"
                    : "text-ink-soft hover:bg-[#f4f5fb]",
              )}
            >
              <span
                className={cn(
                  "text-[8px] font-bold uppercase tracking-[0.02em]",
                  active ? "text-white/65" : "text-ink-muted",
                )}
              >
                {dict["calendar.weekDays"][weekday]}
              </span>
              <span className="font-display text-[14px] font-extrabold leading-none">
                {parseISO(day).getUTCDate()}
              </span>
              <span className="mt-0.5 flex h-1 items-center gap-0.5">
                {Array.from({ length: Math.min(3, count) }).map((_, dot) => (
                  <span
                    key={dot}
                    className={cn(
                      "size-1 rounded-full",
                      active ? "bg-white/70" : "bg-primary/50",
                    )}
                  />
                ))}
              </span>
            </button>
          );
        })}
      </div>

      <div className="scroll-thin min-h-0 flex-1 overflow-y-auto p-3">
        <button
          type="button"
          onClick={onCreate}
          className="flex h-9 w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-line bg-[#fbfbff] text-[11.5px] font-bold text-ink-soft transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
        >
          <Plus className="size-3.5" />
          {t("calendar.day.add")}
        </button>

        {dayEvents.length > 0 ? (
          <ul className="mt-2.5 flex flex-col gap-1.5">
            {dayEvents.map((event) => (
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

        <div className="mt-3 rounded-2xl border border-[#e6e9ff] bg-[#f4f6ff] p-3">
          <div className="flex items-center gap-1.5">
            <Sparkles className="size-3.5 text-[#7250e8]" />
            <p className="text-[10px] font-bold uppercase tracking-[0.09em] text-[#7250e8]">
              {t("calendar.aria.title")}
            </p>
          </div>
          <p className="mt-1.5 text-[10.5px] font-medium leading-relaxed text-ink-soft">
            {t("calendar.aria.planBody")}
          </p>
          <button
            type="button"
            onClick={onPlan}
            disabled={ariaPlanned}
            className={cn(
              "mt-2 flex h-8 w-full items-center justify-center gap-1.5 rounded-lg text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
              ariaPlanned
                ? "cursor-default bg-[#e8f9f1] text-[#2fa873]"
                : "bg-primary text-white hover:bg-primary-strong",
            )}
          >
            {ariaPlanned
              ? t("calendar.aria.planned")
              : t("calendar.aria.planCta")}
          </button>
        </div>
      </div>
    </div>
  );
}
