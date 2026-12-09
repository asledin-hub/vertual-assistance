"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import type { CalendarEvent } from "@/lib/types";
import {
  DAY_END,
  DAY_START,
  formatTime,
  isToday,
  layoutDayEvents,
  parseISO,
  roundToStep,
} from "@/lib/calendar";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";
import { kindBlockClass, kindDotClass } from "./calendar-meta";

const ROW_HEIGHT = 48;
const MINUTES = DAY_END - DAY_START;
const TOTAL_HEIGHT = (MINUTES / 60) * ROW_HEIGHT;
const HOURS = Array.from({ length: MINUTES / 60 }, (_, index) => index + 7);

export function TimeGrid({
  days,
  events,
  selected,
  onSelectDate,
  onSelectEvent,
  onSlot,
}: {
  days: string[];
  events: CalendarEvent[];
  selected: string;
  onSelectDate: (date: string) => void;
  onSelectEvent: (event: CalendarEvent) => void;
  onSlot: (date: string, minutes: number) => void;
}) {
  const { locale, dict } = useI18n();
  const scrollRef = useRef<HTMLDivElement>(null);
  const signature = days.join("|");

  useEffect(() => {
    const node = scrollRef.current;
    if (!node) return;
    node.scrollTop = Math.max(
      0,
      ((9 * 60 - DAY_START) / 60) * ROW_HEIGHT - 8,
    );
  }, [signature]);

  const byDate = new Map<string, CalendarEvent[]>();
  for (const event of events) {
    const list = byDate.get(event.date) ?? [];
    list.push(event);
    byDate.set(event.date, list);
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-white">
      <div className="flex shrink-0 border-b border-line">
        <div className="w-12 shrink-0 border-e border-line bg-[#fbfbff] sm:w-14" />

        <div
          className="grid flex-1"
          style={{
            gridTemplateColumns: `repeat(${days.length}, minmax(0, 1fr))`,
          }}
        >
          {days.map((day) => {
            const weekday = (parseISO(day).getUTCDay() + 6) % 7;
            const active = day === selected;
            const today = isToday(day);

            return (
              <button
                key={day}
                type="button"
                onClick={() => onSelectDate(day)}
                aria-current={today ? "date" : undefined}
                className={cn(
                  "flex flex-col items-center gap-0.5 border-s border-line/70 py-1.5 transition-colors first:border-s-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/30",
                  today
                    ? "bg-ink text-white"
                    : active
                      ? "bg-[#edf1ff] text-primary"
                      : "text-ink-soft hover:bg-[#f8f9ff]",
                )}
              >
                <span
                  className={cn(
                    "text-[9px] font-bold uppercase tracking-[0.06em]",
                    today ? "text-white/65" : "text-ink-muted",
                  )}
                >
                  {dict["calendar.weekDays"][weekday]}
                </span>
                <span className="font-display text-[14px] font-extrabold leading-none">
                  {parseISO(day).getUTCDate()}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div ref={scrollRef} className="scroll-thin min-h-0 flex-1 overflow-y-auto">
        <div className="flex" style={{ height: TOTAL_HEIGHT }}>
          <div className="relative w-12 shrink-0 border-e border-line bg-[#fbfbff] sm:w-14">
            {HOURS.map((hour) => (
              <span
                key={hour}
                className="pointer-events-none absolute end-1.5 -translate-y-1/2 text-[9.5px] font-semibold tabular-nums text-ink-muted"
                style={{ top: ((hour * 60 - DAY_START) / 60) * ROW_HEIGHT }}
              >
                {formatTime(hour * 60, locale)}
              </span>
            ))}
          </div>

          <div
            className="grid flex-1"
            style={{
              gridTemplateColumns: `repeat(${days.length}, minmax(0, 1fr))`,
            }}
          >
            {days.map((day, index) => {
              const dayEvents = byDate.get(day) ?? [];
              const positioned = layoutDayEvents(dayEvents);

              return (
                <div
                  key={day}
                  onClick={(event: MouseEvent<HTMLDivElement>) => {
                    const rect = event.currentTarget.getBoundingClientRect();
                    const offset = event.clientY - rect.top;
                    const minutes = roundToStep(
                      DAY_START + (offset / ROW_HEIGHT) * 60,
                    );
                    onSlot(
                      day,
                      Math.min(Math.max(minutes, DAY_START), DAY_END - 15),
                    );
                  }}
                  className={cn(
                    "relative min-w-0 border-s border-line/70",
                    index === 0 && "border-s-0",
                    isToday(day) ? "bg-[#fbfbff]" : "bg-white",
                  )}
                >
                  {HOURS.map((hour) => (
                    <span
                      key={hour}
                      className="pointer-events-none absolute inset-x-0 border-t border-line/55"
                      style={{
                        top: ((hour * 60 - DAY_START) / 60) * ROW_HEIGHT,
                      }}
                    />
                  ))}

                  {positioned.map(({ event, column, columns }) => {
                    const start = Math.max(event.startMinutes, DAY_START);
                    const end = Math.min(event.endMinutes, DAY_END);
                    const top = ((start - DAY_START) / 60) * ROW_HEIGHT;
                    const height = Math.max(
                      ((end - start) / 60) * ROW_HEIGHT - 2,
                      22,
                    );
                    const width = 100 / columns;

                    return (
                      <button
                        key={event.id}
                        type="button"
                        onClick={(click) => {
                          click.stopPropagation();
                          onSelectEvent(event);
                        }}
                        title={`${formatTime(event.startMinutes, locale)} – ${formatTime(event.endMinutes, locale)} · ${event.title}`}
                        style={{
                          top,
                          height,
                          insetInlineStart: `calc(${column * width}% + 2px)`,
                          width: `calc(${width}% - 4px)`,
                        }}
                        className={cn(
                          "absolute z-10 overflow-hidden rounded-md border-s-[3px] px-1 py-0.5 text-start leading-tight shadow-[0_2px_6px_-4px_rgba(8,21,60,0.5)] transition-shadow hover:z-20 hover:shadow-pop focus-visible:z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                          kindBlockClass[event.kind],
                          height < 34 ? "px-1" : "px-1.5",
                        )}
                      >
                        {height >= 32 ? (
                          <span className="block truncate text-[9.5px] font-bold tabular-nums opacity-80">
                            {formatTime(event.startMinutes, locale)}
                          </span>
                        ) : null}
                        <span
                          className={cn(
                            "block truncate font-semibold",
                            height >= 46 ? "text-[10.5px]" : "text-[9.5px]",
                          )}
                        >
                          {event.title}
                        </span>
                        {height >= 54 ? (
                          <span className="mt-0.5 flex items-center gap-1 truncate text-[9px] font-medium opacity-70">
                            <span
                              className={cn(
                                "size-1 shrink-0 rounded-full",
                                kindDotClass[event.kind],
                              )}
                            />
                            {event.location}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
