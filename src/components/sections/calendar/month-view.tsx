"use client";

import { Plus } from "lucide-react";
import type { CalendarEvent } from "@/lib/types";
import {
  buildMonthMatrix,
  formatDayLong,
  formatTime,
  isSameMonth,
  isToday,
  parseISO,
} from "@/lib/calendar";
import { cn } from "@/lib/utils";
import { toneStyles } from "@/lib/tone";
import { useI18n } from "@/i18n/provider";
import { kindDotClass, kindTone } from "./calendar-meta";

const VISIBLE_CHIPS = 2;

export function MonthView({
  anchor,
  selected,
  events,
  onSelectDate,
  onOpenDay,
  onCreate,
  onSelectEvent,
}: {
  anchor: string;
  selected: string;
  events: CalendarEvent[];
  onSelectDate: (date: string) => void;
  onOpenDay: (date: string) => void;
  onCreate: (date: string) => void;
  onSelectEvent: (event: CalendarEvent) => void;
}) {
  const { locale, t, dict } = useI18n();
  const matrix = buildMonthMatrix(anchor);
  const byDate = new Map<string, CalendarEvent[]>();

  for (const event of events) {
    const list = byDate.get(event.date) ?? [];
    list.push(event);
    byDate.set(event.date, list);
  }

  for (const list of byDate.values()) {
    list.sort(
      (a, b) =>
        a.startMinutes - b.startMinutes || a.endMinutes - b.endMinutes,
    );
  }

  return (
    <div className="flex min-h-[440px] flex-1 flex-col bg-white lg:min-h-0">
      <div className="grid shrink-0 grid-cols-7 gap-px bg-line">
        {dict["calendar.weekDays"].map((label) => (
          <div
            key={label}
            className="bg-[#fbfbff] py-1.5 text-center text-[8px] font-bold uppercase tracking-[0.02em] text-ink-muted sm:text-[9.5px] sm:tracking-[0.08em]"
          >
            {label}
          </div>
        ))}
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-7 grid-rows-6 gap-px overflow-hidden bg-line">
        {matrix.map((date) => {
          const inMonth = isSameMonth(date, anchor);
          const active = date === selected;
          const today = isToday(date);
          const dayEvents = byDate.get(date) ?? [];
          const hidden = Math.max(0, dayEvents.length - VISIBLE_CHIPS);
          const label = formatDayLong(date, locale);

          return (
            <div
              key={date}
              onClick={() => onSelectDate(date)}
              className={cn(
                "group relative flex min-h-0 min-w-0 cursor-pointer flex-col gap-0.5 overflow-hidden p-1 transition-colors sm:p-1.5",
                !inMonth
                  ? "bg-[#fbfbff]"
                  : active
                    ? "bg-[#f4f6ff]"
                    : "bg-white hover:bg-[#f8f9ff]",
                active && inMonth && "ring-1 ring-inset ring-primary/25",
              )}
            >
              <div className="flex shrink-0 items-center justify-between gap-0.5">
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onSelectDate(date);
                  }}
                  aria-label={label}
                  aria-current={today ? "date" : undefined}
                  className={cn(
                    "flex size-5 items-center justify-center rounded-full text-[10.5px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 sm:size-6 sm:text-[11.5px]",
                    today
                      ? "bg-ink text-white"
                      : inMonth
                        ? "text-ink-soft hover:bg-[#eef1fb]"
                        : "text-ink-muted/60 hover:bg-[#f1f3fb]",
                  )}
                >
                  {parseISO(date).getUTCDate()}
                </button>

                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onCreate(date);
                  }}
                  aria-label={t("calendar.newEvent")}
                  title={t("calendar.newEvent")}
                  className={cn(
                    "flex size-5 items-center justify-center rounded-md text-ink-muted transition-all hover:bg-white hover:text-primary focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
                    active
                      ? "opacity-100"
                      : "opacity-0 group-hover:opacity-100",
                  )}
                >
                  <Plus className="size-3.5" />
                </button>
              </div>

              <div className="flex min-h-0 flex-col gap-0.5 overflow-hidden">
                {dayEvents.slice(0, VISIBLE_CHIPS).map((event) => (
                  <button
                    key={event.id}
                    type="button"
                    onClick={(click) => {
                      click.stopPropagation();
                      onSelectEvent(event);
                    }}
                    title={`${formatTime(event.startMinutes, locale)} · ${event.title}`}
                    className={cn(
                      "flex min-w-0 items-center gap-1 rounded px-1 py-0.5 text-start text-[9.5px] font-semibold transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
                      toneStyles[kindTone[event.kind]].soft,
                    )}
                  >
                    <span
                      className={cn(
                        "size-1 shrink-0 rounded-full",
                        kindDotClass[event.kind],
                      )}
                    />
                    <span className="truncate">{event.title}</span>
                  </button>
                ))}

                {hidden > 0 ? (
                  <button
                    type="button"
                    onClick={(click) => {
                      click.stopPropagation();
                      onOpenDay(date);
                    }}
                    className="rounded px-1 py-0.5 text-start text-[9px] font-bold text-ink-muted transition-colors hover:bg-white hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                  >
                    {t("calendar.more", { count: hidden })}
                  </button>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
