"use client";

import { useState, type ReactNode } from "react";
import {
  Bell,
  CalendarClock,
  Check,
  ChevronLeft,
  Copy,
  MapPin,
  Pencil,
  Sparkles,
  Star,
  Trash2,
  Video,
} from "lucide-react";
import type { CalendarEvent } from "@/lib/types";
import {
  formatDayLong,
  formatTimeRange,
} from "@/lib/calendar";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  initialsOf,
  kindLabelKey,
  kindTone,
  reminderKey,
} from "./calendar-meta";

function InfoRow({
  icon,
  children,
}: {
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-lg bg-[#f1f3fb] text-ink-soft">
        {icon}
      </span>
      <div className="min-w-0 flex-1 text-[11.5px] leading-relaxed text-ink-soft">
        {children}
      </div>
    </div>
  );
}

export function EventDetails({
  event,
  hasPrep,
  onBack,
  onEdit,
  onDuplicate,
  onDelete,
  onToggleFavorite,
  onCopyLink,
  onAddPrep,
}: {
  event: CalendarEvent;
  hasPrep: boolean;
  onBack: () => void;
  onEdit: (event: CalendarEvent) => void;
  onDuplicate: (event: CalendarEvent) => void;
  onDelete: (event: CalendarEvent) => void;
  onToggleFavorite: (event: CalendarEvent) => void;
  onCopyLink: (event: CalendarEvent) => void;
  onAddPrep: (event: CalendarEvent) => void;
}) {
  const { locale, t } = useI18n();
  const [confirming, setConfirming] = useState(false);

  return (
    <div className="flex h-full min-h-0 flex-col bg-white">
      <div className="flex shrink-0 items-center gap-0.5 border-b border-line px-2 py-1.5 sm:px-3">
        <button
          type="button"
          onClick={onBack}
          aria-label={t("calendar.details.back")}
          title={t("calendar.details.back")}
          className="me-0.5 flex size-8 items-center justify-center rounded-lg text-ink-soft transition-colors hover:bg-[#f1f3fb] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
        >
          <ChevronLeft className="size-4 rtl:rotate-180" />
        </button>

        <div className="ms-auto flex items-center gap-0.5">
          <button
            type="button"
            onClick={() => onToggleFavorite(event)}
            aria-label={
              event.favorite
                ? t("calendar.details.unstar")
                : t("calendar.details.star")
            }
            title={
              event.favorite
                ? t("calendar.details.unstar")
                : t("calendar.details.star")
            }
            className={cn(
              "flex size-8 items-center justify-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
              event.favorite
                ? "text-[#e0a63c] hover:bg-[#fdf4e3]"
                : "text-ink-soft hover:bg-[#f1f3fb] hover:text-ink",
            )}
          >
            <Star
              className={cn(
                "size-4",
                event.favorite && "fill-[#e0a63c]",
              )}
            />
          </button>

          <button
            type="button"
            onClick={() => onDuplicate(event)}
            aria-label={t("calendar.details.duplicate")}
            title={t("calendar.details.duplicate")}
            className="flex size-8 items-center justify-center rounded-lg text-ink-soft transition-colors hover:bg-[#f1f3fb] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
          >
            <Copy className="size-4" />
          </button>

          <button
            type="button"
            onClick={() => onEdit(event)}
            aria-label={t("calendar.details.edit")}
            title={t("calendar.details.edit")}
            className="flex size-8 items-center justify-center rounded-lg text-ink-soft transition-colors hover:bg-[#f1f3fb] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
          >
            <Pencil className="size-4" />
          </button>
        </div>
      </div>

      <div className="scroll-thin min-h-0 flex-1 overflow-y-auto p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge tone={kindTone[event.kind]} dot>
            {t(kindLabelKey[event.kind])}
          </Badge>
          {event.favorite ? (
            <Badge tone="amber">
              <Star className="size-2.5 fill-[#e0a63c]" />
              {t("calendar.details.prep")}
            </Badge>
          ) : null}
          {event.createdBy === "aria" ? (
            <Badge tone="violet">
              <Sparkles className="size-2.5" />
              {t("calendar.aria.title")}
            </Badge>
          ) : null}
        </div>

        <h2 className="mt-2.5 font-display text-[19px] font-extrabold leading-tight tracking-[-0.02em] text-ink">
          {event.title}
        </h2>

        <p className="mt-1 text-[11.5px] font-semibold text-ink-soft">
          {formatDayLong(event.date, locale)}
        </p>
        <p className="mt-0.5 text-[12px] font-bold tabular-nums text-primary">
          {formatTimeRange(event.startMinutes, event.endMinutes, locale)}
        </p>

        <div className="mt-3.5 flex flex-col gap-2.5">
          {event.location ? (
            <InfoRow icon={<MapPin className="size-3.5" />}>
              {event.location}
            </InfoRow>
          ) : null}

          {event.videoLink ? (
            <InfoRow icon={<Video className="size-3.5" />}>
              <button
                type="button"
                onClick={() => onCopyLink(event)}
                className="group flex max-w-full items-center gap-1.5 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
              >
                <span className="truncate text-[11.5px] font-semibold text-primary">
                  {event.videoLink}
                </span>
                <span className="flex shrink-0 items-center gap-0.5 rounded-md bg-white px-1 py-0.5 text-[9px] font-bold text-ink-muted group-hover:text-primary">
                  <Copy className="size-2.5" />
                  {t("calendar.details.copyLink")}
                </span>
              </button>
            </InfoRow>
          ) : null}

          <InfoRow icon={<Bell className="size-3.5" />}>
            {t(reminderKey[event.reminder])}
          </InfoRow>
        </div>

        <div className="mt-4">
          <p className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-ink-muted">
            {t("calendar.details.attendees")}
          </p>

          {event.attendees.length > 0 ? (
            <ul className="mt-1.5 flex flex-col gap-1">
              {event.attendees.map((name) => (
                <li
                  key={name}
                  className="flex items-center gap-2 rounded-xl bg-[#f8f9ff] px-2 py-1.5"
                >
                  <Avatar initials={initialsOf(name)} size="xs" />
                  <span className="truncate text-[11.5px] font-semibold text-ink">
                    {name}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-1.5 text-[11px] text-ink-muted">
              {t("calendar.details.noAttendees")}
            </p>
          )}
        </div>

        <div className="mt-4">
          <p className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-ink-muted">
            {t("calendar.details.notes")}
          </p>
          <p className="mt-1.5 whitespace-pre-line text-[11.5px] leading-relaxed text-ink-soft">
            {event.notes || t("calendar.details.noNotes")}
          </p>
        </div>

        {event.kind === "meeting" && !event.prepFor ? (
          <div className="mt-4 rounded-2xl border border-[#e6e9ff] bg-[#f4f6ff] p-3">
            <div className="flex items-center gap-1.5">
              <Sparkles className="size-3.5 text-[#7250e8]" />
              <p className="text-[10px] font-bold uppercase tracking-[0.09em] text-[#7250e8]">
                {t("calendar.aria.title")}
              </p>
            </div>
            <p className="mt-1.5 text-[11px] font-medium leading-relaxed text-ink-soft">
              {t("calendar.aria.prepBody")}
            </p>
            <button
              type="button"
              onClick={() => onAddPrep(event)}
              disabled={hasPrep}
              className={cn(
                "mt-2.5 flex h-9 w-full items-center justify-center gap-1.5 rounded-xl text-[11.5px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
                hasPrep
                  ? "cursor-default bg-[#e8f9f1] text-[#2fa873]"
                  : "bg-primary text-white hover:bg-primary-strong",
              )}
            >
              {hasPrep ? (
                <Check className="size-3.5" />
              ) : (
                <CalendarClock className="size-3.5" />
              )}
              {hasPrep
                ? t("calendar.aria.prepAdded")
                : t("calendar.aria.prepCta")}
            </button>
          </div>
        ) : null}
      </div>

      <div className="shrink-0 border-t border-line p-3">
        {confirming ? (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onDelete(event)}
              className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-xl bg-urgent text-[11.5px] font-bold text-white transition-colors hover:bg-[#c93a30] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-urgent/40"
            >
              <Trash2 className="size-3.5" />
              {t("calendar.details.confirmDelete")}
            </button>
            <button
              type="button"
              onClick={() => setConfirming(false)}
              className="h-9 rounded-xl border border-line px-3 text-[11.5px] font-bold text-ink-soft transition-colors hover:bg-[#f6f7ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
            >
              {t("calendar.details.cancel")}
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setConfirming(true)}
              className="flex h-9 items-center justify-center gap-1.5 rounded-xl border border-line px-3 text-[11.5px] font-bold text-ink-soft transition-colors hover:border-urgent/30 hover:bg-[#feeceb] hover:text-urgent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-urgent/25"
            >
              <Trash2 className="size-3.5" />
              <span className="hidden sm:inline">
                {t("calendar.details.delete")}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onEdit(event)}
              className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary text-[11.5px] font-bold text-white transition-colors hover:bg-primary-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <Pencil className="size-3.5" />
              {t("calendar.details.edit")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
