"use client";

import { CalendarDays, Star } from "lucide-react";
import type { CalendarEvent, EventKind } from "@/lib/types";
import type { Tone } from "@/lib/tone";
import { cn } from "@/lib/utils";
import { formatTime, TODAY_ISO } from "@/lib/calendar";
import { toneStyles } from "@/lib/tone";
import { useFitCount } from "@/hooks/use-fit-count";
import { Panel } from "@/components/ui/panel";
import { useToast } from "@/components/ui/toast";
import { useI18n } from "@/i18n/provider";
import { PanelHeader } from "./panel-header";
import { PanelFooter } from "./panel-footer";

const ROW_HEIGHT = 58;

const kindTone: Record<EventKind, Tone> = {
  meeting: "blue",
  focus: "violet",
  personal: "mint",
};

export function SchedulePanel({
  items,
  className,
}: {
  items: CalendarEvent[];
  className?: string;
}) {
  const { ref, fit } = useFitCount(items.length, ROW_HEIGHT);
  const { toast } = useToast();
  const { locale, t } = useI18n();

  const prepCount = items.filter((event) => event.favorite).length;
  const visible = items.slice(0, fit);
  const nextId =
    items.find(
      (event) => event.date === TODAY_ISO && event.startMinutes >= 9 * 60,
    )?.id ?? items[0]?.id;

  return (
    <Panel
      className={cn(
        "animate-fade-up overflow-hidden [animation-delay:120ms]",
        className,
      )}
    >
      <PanelHeader
        icon={<CalendarDays className="size-[18px]" />}
        tone="violet"
        title={t("panel.calendar.title")}
        subtitle={t("panel.calendar.subtitle", { count: items.length })}
        count={prepCount}
        countLabel={t("panel.calendar.countLabel")}
      />

      <p className="px-4 pt-2.5 text-[11.5px] leading-relaxed text-ink-soft sm:px-5">
        {t("panel.calendar.description")}
      </p>

      <div ref={ref} className="mt-1.5 min-h-0 flex-1 overflow-hidden px-1.5">
        <ul>
          {visible.map((event) => (
            <li key={event.id}>
              <button
                type="button"
                onClick={() =>
                  toast({
                    title: event.title,
                    description: `${formatTime(event.startMinutes, locale)} – ${formatTime(event.endMinutes, locale)} · ${event.location}`,
                    tone: event.favorite ? "violet" : "blue",
                  })
                }
                className={cn(
                  "group flex h-[58px] w-full items-center gap-2 rounded-xl px-2 text-start transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25",
                  event.id === nextId ? "bg-[#f4f6ff]" : "hover:bg-[#f6f7ff]",
                )}
              >
                <span className="w-[46px] shrink-0 text-end">
                  <span className="block text-[10.5px] font-bold text-ink">
                    {formatTime(event.startMinutes, locale)}
                  </span>
                  <span className="block text-[9.5px] font-medium text-ink-muted">
                    {formatTime(event.endMinutes, locale)}
                  </span>
                </span>

                <span className="relative flex h-full w-3.5 items-center justify-center">
                  <span className="absolute inset-y-0 w-px bg-line" />
                  <span
                    className={cn(
                      "relative size-2 rounded-full ring-[3px] ring-white",
                      toneStyles[kindTone[event.kind]].dot,
                    )}
                  />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1">
                    <span className="truncate text-[12px] font-semibold text-ink">
                      {event.title}
                    </span>
                    {event.favorite ? (
                      <Star
                        className="size-2.5 shrink-0 fill-[#e0a63c] text-[#e0a63c]"
                        aria-label={t("panel.calendar.favourite")}
                      />
                    ) : null}
                  </span>
                  <span className="mt-0.5 block truncate text-[10.5px] text-ink-soft">
                    {event.location}
                  </span>
                </span>

                {event.id === nextId ? (
                  <span className="shrink-0 rounded-full bg-[#edf1ff] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] text-[#3d5ff0]">
                    {t("panel.calendar.next")}
                  </span>
                ) : null}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <PanelFooter
        href="/calendar"
        label={t("panel.calendar.viewAll")}
        shown={visible.length}
        total={items.length}
      />
    </Panel>
  );
}
