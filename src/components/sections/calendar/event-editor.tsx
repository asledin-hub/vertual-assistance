"use client";

import { useState, type FormEvent } from "react";
import {
  Check,
  ChevronLeft,
  Star,
  Trash2,
} from "lucide-react";
import type {
  CalendarEvent,
  EventKind,
  EventReminder,
} from "@/lib/types";
import { fromTimeInput, toTimeInput } from "@/lib/calendar";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";
import {
  eventKinds,
  kindDotClass,
  kindLabelKey,
  reminderKey,
  reminderOptions,
} from "./calendar-meta";

export type EventDraft = {
  id?: string;
  title: string;
  kind: EventKind;
  date: string;
  startMinutes: number;
  endMinutes: number;
  location: string;
  videoLink: string;
  attendees: string;
  notes: string;
  reminder: EventReminder;
  favorite: boolean;
};

export function emptyEventDraft(
  date: string,
  startMinutes: number,
): EventDraft {
  return {
    title: "",
    kind: "meeting",
    date,
    startMinutes,
    endMinutes: Math.min(startMinutes + 30, 23 * 60 + 45),
    location: "",
    videoLink: "",
    attendees: "",
    notes: "",
    reminder: "15",
    favorite: false,
  };
}

export function draftFromEvent(event: CalendarEvent): EventDraft {
  return {
    id: event.id,
    title: event.title,
    kind: event.kind,
    date: event.date,
    startMinutes: event.startMinutes,
    endMinutes: event.endMinutes,
    location: event.location,
    videoLink: event.videoLink ?? "",
    attendees: event.attendees.join(", "),
    notes: event.notes,
    reminder: event.reminder,
    favorite: event.favorite,
  };
}

const fieldClass =
  "h-9 w-full rounded-xl border border-line bg-[#f8f9ff] px-2.5 text-[12px] text-ink placeholder:text-ink-muted focus:border-primary/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/15";

const labelClass =
  "mb-1 block text-[9.5px] font-bold uppercase tracking-[0.1em] text-ink-muted";

export function EventEditor({
  mode,
  initial,
  onSave,
  onCancel,
  onDelete,
  onBack,
}: {
  mode: "create" | "edit";
  initial: EventDraft;
  onSave: (draft: EventDraft) => void;
  onCancel: () => void;
  onDelete?: () => void;
  onBack: () => void;
}) {
  const { t } = useI18n();
  const [draft, setDraft] = useState<EventDraft>(initial);
  const [errors, setErrors] = useState<{
    title?: boolean;
    time?: boolean;
    date?: boolean;
  }>({});
  const [confirming, setConfirming] = useState(false);

  function update<K extends keyof EventDraft>(
    key: K,
    value: EventDraft[K],
  ) {
    setDraft((prev) => ({ ...prev, [key]: value }));
  }

  function changeStart(value: string) {
    const minutes = fromTimeInput(value);
    if (minutes === null) return;

    setDraft((prev) => ({
      ...prev,
      startMinutes: minutes,
      endMinutes:
        prev.endMinutes <= minutes
          ? Math.min(minutes + 30, 23 * 60 + 45)
          : prev.endMinutes,
    }));
  }

  function submit(event: FormEvent) {
    event.preventDefault();

    const next = {
      title: draft.title.trim().length === 0,
      date: draft.date.length === 0,
      time: draft.endMinutes <= draft.startMinutes,
    };

    setErrors(next);
    if (next.title || next.date || next.time) return;

    onSave({ ...draft, title: draft.title.trim() });
  }

  return (
    <form
      onSubmit={submit}
      className="flex h-full min-h-0 flex-col bg-white"
      noValidate
    >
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

        <p className="truncate text-[12.5px] font-bold text-ink">
          {mode === "edit"
            ? t("calendar.editor.editTitle")
            : t("calendar.editor.createTitle")}
        </p>
      </div>

      <div className="scroll-thin min-h-0 flex-1 overflow-y-auto p-3.5">
        <label className="block">
          <span className={labelClass}>{t("calendar.editor.title")}</span>
          <input
            type="text"
            value={draft.title}
            onChange={(event) => update("title", event.target.value)}
            placeholder={t("calendar.editor.titlePlaceholder")}
            className={cn(fieldClass, errors.title && "border-urgent/60")}
            autoFocus
          />
          {errors.title ? (
            <span className="mt-1 block text-[10px] font-semibold text-urgent">
              {t("calendar.editor.errorTitle")}
            </span>
          ) : null}
        </label>

        <div className="mt-2.5">
          <span className={labelClass}>{t("calendar.editor.kind")}</span>
          <div className="grid grid-cols-3 gap-1 rounded-xl bg-[#f1f3fb] p-0.5">
            {eventKinds.map((kind) => {
              const active = draft.kind === kind;

              return (
                <button
                  key={kind}
                  type="button"
                  onClick={() => update("kind", kind)}
                  aria-pressed={active}
                  className={cn(
                    "flex h-7 items-center justify-center gap-1 rounded-[9px] text-[10.5px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
                    active
                      ? "bg-white text-ink shadow-[0_3px_8px_-5px_rgba(8,21,60,0.5)]"
                      : "text-ink-muted hover:text-ink",
                  )}
                >
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      kindDotClass[kind],
                    )}
                  />
                  {t(kindLabelKey[kind])}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-2.5">
          <label className="block">
            <span className={labelClass}>{t("calendar.editor.date")}</span>
            <input
              type="date"
              value={draft.date}
              onChange={(event) => update("date", event.target.value)}
              className={cn(fieldClass, errors.date && "border-urgent/60")}
            />
          </label>
          {errors.date ? (
            <span className="mt-1 block text-[10px] font-semibold text-urgent">
              {t("calendar.editor.errorDate")}
            </span>
          ) : null}
        </div>

        <div className="mt-2.5 grid grid-cols-2 gap-2">
          <label className="block">
            <span className={labelClass}>{t("calendar.editor.start")}</span>
            <input
              type="time"
              value={toTimeInput(draft.startMinutes)}
              onChange={(event) => changeStart(event.target.value)}
              className={fieldClass}
            />
          </label>

          <label className="block">
            <span className={labelClass}>{t("calendar.editor.end")}</span>
            <input
              type="time"
              value={toTimeInput(draft.endMinutes)}
              onChange={(event) => {
                const minutes = fromTimeInput(event.target.value);
                if (minutes !== null) update("endMinutes", minutes);
              }}
              className={cn(fieldClass, errors.time && "border-urgent/60")}
            />
          </label>
        </div>
        {errors.time ? (
          <span className="mt-1 block text-[10px] font-semibold text-urgent">
            {t("calendar.editor.errorTime")}
          </span>
        ) : null}

        <label className="mt-2.5 block">
          <span className={labelClass}>{t("calendar.editor.location")}</span>
          <input
            type="text"
            value={draft.location}
            onChange={(event) => update("location", event.target.value)}
            placeholder={t("calendar.editor.locationPlaceholder")}
            className={fieldClass}
          />
        </label>

        <label className="mt-2.5 block">
          <span className={labelClass}>{t("calendar.editor.video")}</span>
          <input
            type="url"
            value={draft.videoLink}
            onChange={(event) => update("videoLink", event.target.value)}
            placeholder={t("calendar.editor.videoPlaceholder")}
            className={fieldClass}
          />
        </label>

        <label className="mt-2.5 block">
          <span className={labelClass}>{t("calendar.editor.attendees")}</span>
          <input
            type="text"
            value={draft.attendees}
            onChange={(event) => update("attendees", event.target.value)}
            placeholder={t("calendar.editor.attendeesPlaceholder")}
            className={fieldClass}
          />
        </label>

        <label className="mt-2.5 block">
          <span className={labelClass}>{t("calendar.editor.notes")}</span>
          <textarea
            value={draft.notes}
            onChange={(event) => update("notes", event.target.value)}
            placeholder={t("calendar.editor.notesPlaceholder")}
            rows={3}
            className="w-full resize-y rounded-xl border border-line bg-[#f8f9ff] px-2.5 py-2 text-[12px] leading-relaxed text-ink placeholder:text-ink-muted focus:border-primary/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/15"
          />
        </label>

        <label className="mt-2.5 block">
          <span className={labelClass}>{t("calendar.editor.reminder")}</span>
          <select
            value={draft.reminder}
            onChange={(event) =>
              update("reminder", event.target.value as EventReminder)
            }
            className={fieldClass}
          >
            {reminderOptions.map((option) => (
              <option key={option} value={option}>
                {t(reminderKey[option])}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={() => update("favorite", !draft.favorite)}
          aria-pressed={draft.favorite}
          className={cn(
            "mt-3 flex h-9 w-full items-center justify-center gap-1.5 rounded-xl border text-[11.5px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25",
            draft.favorite
              ? "border-[#f2dcae] bg-[#fdf4e3] text-[#b77c14]"
              : "border-line bg-[#fbfbff] text-ink-soft hover:border-[#f2dcae] hover:text-[#b77c14]",
          )}
        >
          <Star
            className={cn(
              "size-3.5",
              draft.favorite && "fill-[#e0a63c] text-[#e0a63c]",
            )}
          />
          {t("calendar.editor.star")}
        </button>
      </div>

      <div className="shrink-0 border-t border-line p-3">
        {confirming ? (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onDelete}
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
            {mode === "edit" && onDelete ? (
              <button
                type="button"
                onClick={() => setConfirming(true)}
                aria-label={t("calendar.editor.delete")}
                title={t("calendar.editor.delete")}
                className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-line text-ink-soft transition-colors hover:border-urgent/30 hover:bg-[#feeceb] hover:text-urgent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-urgent/25"
              >
                <Trash2 className="size-3.5" />
              </button>
            ) : null}

            <button
              type="button"
              onClick={onCancel}
              className="h-9 rounded-xl border border-line px-3 text-[11.5px] font-bold text-ink-soft transition-colors hover:bg-[#f6f7ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
            >
              {t("calendar.editor.cancel")}
            </button>

            <button
              type="submit"
              className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary text-[11.5px] font-bold text-white transition-colors hover:bg-primary-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <Check className="size-3.5" />
              {mode === "edit"
                ? t("calendar.editor.saveChanges")
                : t("calendar.editor.save")}
            </button>
          </div>
        )}
      </div>
    </form>
  );
}
