"use client";

import { CalendarDays, Star } from "lucide-react";
import { getEvents } from "@/lib/mock/events";
import type { Dictionary } from "@/i18n/en";
import type { EventKind } from "@/lib/types";
import { cn } from "@/lib/utils";
import { toneStyles, type Tone } from "@/lib/tone";
import { useI18n } from "@/i18n/provider";
import { useToast } from "@/components/ui/toast";

const kindTone: Record<EventKind, Tone> = {
  meeting: "blue",
  focus: "violet",
  personal: "mint",
};

const kindLabelKey: Record<EventKind, keyof Dictionary> = {
  meeting: "calendar.agenda.meeting",
  focus: "calendar.agenda.focus",
  personal: "calendar.agenda.personal",
};

export function CalendarAgenda() {
  const { locale, t } = useI18n();
  const events = getEvents(locale);
  const { toast } = useToast();

  return (
    <section className="panel flex min-h-0 flex-col overflow-hidden">
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-line px-4 py-3.5 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-xl bg-[#f0ebff] text-[#7250e8]">
            <CalendarDays className="size-[17px]" />
          </span>
          <div>
            <h2 className="font-display text-[14px] font-bold tracking-tight text-ink">
              {t("calendar.agenda.title")}
            </h2>
            <p className="text-[11px] text-ink-muted">
              {t("calendar.agenda.subtitle", { count: events.length })}
            </p>
          </div>
        </div>

        <div className="hidden items-center gap-3 sm:flex">
          {(Object.keys(kindLabelKey) as EventKind[]).map((kind) => (
            <span
              key={kind}
              className="flex items-center gap-1.5 text-[10.5px] font-medium text-ink-soft"
            >
              <span
                className={cn("size-1.5 rounded-full", toneStyles[kindTone[kind]].dot)}
              />
              {t(kindLabelKey[kind])}
            </span>
          ))}
        </div>
      </div>

      <div className="scroll-thin min-h-0 flex-1 overflow-y-auto p-2 sm:p-3">
        <ul>
          {events.map((event) => {
            const tone = kindTone[event.kind];
            return (
              <li key={event.id}>
                <button
                  type="button"
                  onClick={() =>
                    toast({
                      title: event.title,
                      description: `${event.start} – ${event.end} · ${event.meta}`,
                      tone: event.favorite ? "violet" : "blue",
                    })
                  }
                  className={cn(
                    "group flex w-full items-stretch gap-3 rounded-2xl px-2 py-2.5 text-start transition-colors hover:bg-[#f7f8ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25",
                    event.next && "bg-[#f6f7ff]",
                  )}
                >
                  <span className="w-[52px] shrink-0 pt-0.5 text-end">
                    <span className="block text-[11px] font-bold text-ink">
                      {event.start}
                    </span>
                    <span className="block text-[10px] font-medium text-ink-muted">
                      {event.end}
                    </span>
                  </span>

                  <span className="relative flex w-3 shrink-0 justify-center">
                    <span className="absolute inset-y-0 w-px bg-line" />
                    <span
                      className={cn(
                        "relative mt-1 size-2.5 rounded-full ring-[3px] ring-white",
                        toneStyles[tone].dot,
                      )}
                    />
                  </span>

                  <span className="min-w-0 flex-1 pb-1">
                    <span className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[13px] font-semibold text-ink">
                        {event.title}
                      </span>

                      {event.favorite ? (
                        <Star
                          className="size-2.5 fill-[#e0a63c] text-[#e0a63c]"
                          aria-label={t("calendar.agenda.favourite")}
                        />
                      ) : null}

                      {event.next ? (
                        <span className="rounded-full bg-[#edf1ff] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] text-[#3d5ff0]">
                          {t("calendar.agenda.next")}
                        </span>
                      ) : null}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-ink-soft">
                      {event.meta}
                    </span>
                  </span>

                  <span
                    className={cn(
                      "mt-0.5 h-fit shrink-0 rounded-full px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.06em]",
                      toneStyles[tone].soft,
                    )}
                  >
                    {t(kindLabelKey[event.kind])}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="shrink-0 border-t border-line px-4 py-2.5 text-[10.5px] font-medium text-ink-muted sm:px-5">
        {t("calendar.agenda.footer")}
      </div>
    </section>
  );
}