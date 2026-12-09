"use client";

import { Check, Star } from "lucide-react";
import type { EventKind } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";
import { eventKinds, kindDotClass, kindLabelKey } from "./calendar-meta";

export function CalendarFilters({
  visible,
  starredOnly,
  onToggleKind,
  onToggleStarred,
}: {
  visible: Record<EventKind, boolean>;
  starredOnly: boolean;
  onToggleKind: (kind: EventKind) => void;
  onToggleStarred: () => void;
}) {
  const { t } = useI18n();

  return (
    <section className="rounded-2xl border border-line bg-white p-2.5">
      <p className="px-1 text-[9.5px] font-bold uppercase tracking-[0.12em] text-ink-muted">
        {t("calendar.rail.filters")}
      </p>

      <div className="mt-1.5 flex flex-col gap-0.5">
        {eventKinds.map((kind) => {
          const active = visible[kind];

          return (
            <button
              key={kind}
              type="button"
              onClick={() => onToggleKind(kind)}
              aria-pressed={active}
              className={cn(
                "flex h-8 items-center gap-2 rounded-lg px-2 text-[11.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25",
                active
                  ? "text-ink hover:bg-[#f6f7ff]"
                  : "text-ink-muted hover:bg-[#f8f9ff]",
              )}
            >
              <span
                className={cn(
                  "size-2 rounded-full",
                  active ? kindDotClass[kind] : "bg-[#d7d9e6]",
                )}
              />
              <span className={cn("flex-1 text-start", !active && "line-through")}>
                {t(kindLabelKey[kind])}
              </span>
              {active ? (
                <Check className="size-3.5 text-primary" />
              ) : null}
            </button>
          );
        })}

        <span className="my-1 h-px bg-line" />

        <button
          type="button"
          onClick={onToggleStarred}
          aria-pressed={starredOnly}
          className={cn(
            "flex h-8 items-center gap-2 rounded-lg px-2 text-[11.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25",
            starredOnly
              ? "bg-[#fdf4e3] text-[#b77c14]"
              : "text-ink-soft hover:bg-[#f6f7ff]",
          )}
        >
          <Star
            className={cn(
              "size-3.5",
              starredOnly
                ? "fill-[#e0a63c] text-[#e0a63c]"
                : "text-ink-muted",
            )}
          />
          <span className="flex-1 text-start">
            {t("calendar.rail.starred")}
          </span>
        </button>
      </div>
    </section>
  );
}
