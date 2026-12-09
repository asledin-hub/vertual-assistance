import type { Dictionary } from "@/i18n/en";
import type { EventKind, EventReminder } from "@/lib/types";
import type { Tone } from "@/lib/tone";

export type CalendarView = "month" | "week" | "day";

export const calendarViews: CalendarView[] = ["month", "week", "day"];

export const viewLabelKey: Record<CalendarView, keyof Dictionary> = {
  month: "calendar.views.month",
  week: "calendar.views.week",
  day: "calendar.views.day",
};

export const eventKinds: EventKind[] = ["meeting", "focus", "personal"];

export const kindTone: Record<EventKind, Tone> = {
  meeting: "blue",
  focus: "violet",
  personal: "mint",
};

export const kindLabelKey: Record<EventKind, keyof Dictionary> = {
  meeting: "calendar.kind.meeting",
  focus: "calendar.kind.focus",
  personal: "calendar.kind.personal",
};

export const kindBlockClass: Record<EventKind, string> = {
  meeting: "border-[#4b71fa] bg-[#edf1ff] text-[#233a9e]",
  focus: "border-[#7250e8] bg-[#f0ebff] text-[#4a2fa0]",
  personal: "border-[#2fa873] bg-[#e8f9f1] text-[#1c6a49]",
};

export const kindDotClass: Record<EventKind, string> = {
  meeting: "bg-[#4b71fa]",
  focus: "bg-[#7250e8]",
  personal: "bg-[#2fa873]",
};

export const reminderOptions: EventReminder[] = [
  "none",
  "5",
  "15",
  "30",
  "60",
  "1440",
];

export const reminderKey: Record<EventReminder, keyof Dictionary> = {
  none: "calendar.reminder.none",
  "5": "calendar.reminder.5",
  "15": "calendar.reminder.15",
  "30": "calendar.reminder.30",
  "60": "calendar.reminder.60",
  "1440": "calendar.reminder.1440",
};

export function initialsOf(value: string): string {
  const parts = value
    .trim()
    .split(/[\s._-]+/)
    .filter(Boolean);

  if (parts.length === 0) return "?";
  return `${parts[0][0] ?? ""}${parts[1]?.[0] ?? ""}`.toUpperCase();
}
