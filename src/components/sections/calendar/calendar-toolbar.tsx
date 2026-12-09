"use client";

import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Plus,
  Star,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";
import { calendarViews, viewLabelKey, type CalendarView } from "./calendar-meta";

export function CalendarToolbar({
  view,
  periodLabel,
  count,
  todayEvents,
  focusMinutes,
  prepCount,
  onView,
  onToday,
  onPrev,
  onNext,
  onNew,
}: {
  view: CalendarView;
  periodLabel: string;
  count: number;
  todayEvents: number;
  focusMinutes: number;
  prepCount: number;
  onView: (view: CalendarView) => void;
  onToday: () => void;
  onPrev: () => void;
  onNext: () => void;
  onNew: () => void;
}) {
  const { t } = useI18n();

  return (
    <div className="shrink-0 border-b border-line bg-white">
      <div className="flex flex-wrap items-center gap-2 px-3 py-2.5 sm:px-4">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#f0ebff] text-[#7250e8]">
          <CalendarDays className="size-4" />
        </span>

        <div className="min-w-0">
          <p className="truncate font-display text-[12.5px] font-bold text-ink">
            {periodLabel}
          </p>
          <p className="text-[10px] font-medium text-ink-muted">
            {t("calendar.workspace.events", { count })}
          </p>
        </div>

        <div className="ms-auto flex items-center gap-1.5">
          <div className="hidden items-center gap-1 md:flex">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#edf1ff] px-2 py-1 text-[10px] font-bold text-[#3d5ff0]">
              <CalendarDays className="size-3" />
              {todayEvents}
              <span className="hidden xl:inline">{t("calendar.chip.events")}</span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#e8f9f1] px-2 py-1 text-[10px] font-bold text-[#2fa873]">
              <Clock3 className="size-3" />
              {t("calendar.duration.minutes", { count: focusMinutes })}
              <span className="hidden xl:inline">{t("calendar.chip.focus")}</span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#fdf4e3] px-2 py-1 text-[10px] font-bold text-[#b77c14]">
              <Star className="size-3" />
              {prepCount}
              <span className="hidden xl:inline">{t("calendar.chip.prep")}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={onNew}
            aria-label={t("calendar.newEvent")}
            className="flex h-9 items-center gap-1.5 rounded-xl bg-primary px-2.5 text-[12px] font-bold text-white shadow-[0_14px_28px_-18px_rgba(61,95,240,0.9)] transition-colors hover:bg-primary-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2"
          >
            <Plus className="size-4" />
            <span className="hidden sm:inline">{t("calendar.newEvent")}</span>
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-line/70 bg-[#fbfbff] px-3 py-2 sm:px-4">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onToday}
            className="h-8 rounded-lg border border-line bg-white px-2.5 text-[11px] font-bold text-ink-soft transition-colors hover:border-primary/30 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
          >
            {t("calendar.today")}
          </button>

          <button
            type="button"
            onClick={onPrev}
            aria-label={t("calendar.previous")}
            title={t("calendar.previous")}
            className="flex size-8 items-center justify-center rounded-lg text-ink-soft transition-colors hover:bg-[#eef1fb] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
          >
            <ChevronLeft className="size-4 rtl:rotate-180" />
          </button>

          <button
            type="button"
            onClick={onNext}
            aria-label={t("calendar.next")}
            title={t("calendar.next")}
            className="flex size-8 items-center justify-center rounded-lg text-ink-soft transition-colors hover:bg-[#eef1fb] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
          >
            <ChevronRight className="size-4 rtl:rotate-180" />
          </button>
        </div>

        <div
          role="group"
          aria-label={t("calendar.title")}
          className="ms-auto flex rounded-xl bg-[#eef0f9] p-0.5"
        >
          {calendarViews.map((option) => {
            const active = option === view;

            return (
              <button
                key={option}
                type="button"
                onClick={() => onView(option)}
                aria-pressed={active}
                className={cn(
                  "h-7 rounded-[10px] px-2.5 text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
                  active
                    ? "bg-white text-ink shadow-[0_4px_10px_-6px_rgba(8,21,60,0.5)]"
                    : "text-ink-muted hover:text-ink",
                )}
              >
                {t(viewLabelKey[option])}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
