import type { CalendarEvent } from "./types";

/**
 * Date helpers for the calendar page. Everything works on ISO `YYYY-MM-DD`
 * strings in UTC so the demo renders identically on the server and in the
 * browser, regardless of the visitor's timezone.
 */

export const TODAY_ISO = "2026-12-09";
export const DAY_START = 7 * 60;
export const DAY_END = 21 * 60;
export const SLOT_STEP = 15;
export const BUFFER = 15;

const localeTags: Record<string, string> = {
  en: "en-US",
  ar: "ar-u-nu-latn",
  fr: "fr-FR",
};

function tagFor(locale: string): string {
  return localeTags[locale] ?? "en-US";
}

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

export function parseISO(iso: string): Date {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

export function toISO(date: Date): string {
  return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(
    date.getUTCDate(),
  )}`;
}

export function addDays(iso: string, days: number): string {
  const date = parseISO(iso);
  date.setUTCDate(date.getUTCDate() + days);
  return toISO(date);
}

export function addMonths(iso: string, months: number): string {
  const date = parseISO(iso);
  const day = date.getUTCDate();
  const target = new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + months, 1),
  );
  const daysInTarget = new Date(
    Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0),
  ).getUTCDate();
  target.setUTCDate(Math.min(day, daysInTarget));
  return toISO(target);
}

/** Monday-first week start. */
export function startOfWeek(iso: string): string {
  const date = parseISO(iso);
  const weekday = (date.getUTCDay() + 6) % 7;
  return addDays(iso, -weekday);
}

export function endOfWeek(iso: string): string {
  return addDays(startOfWeek(iso), 6);
}

export function weekDates(iso: string): string[] {
  const start = startOfWeek(iso);
  return Array.from({ length: 7 }, (_, index) => addDays(start, index));
}

/** Six full Monday-first weeks covering the month of `iso`. */
export function monthMatrix(iso: string): string[] {
  const first = `${iso.slice(0, 7)}-01`;
  const start = startOfWeek(first);
  return Array.from({ length: 42 }, (_, index) => addDays(start, index));
}

export const buildMonthMatrix = monthMatrix;

export function isSameMonth(iso: string, anchor: string): boolean {
  return iso.slice(0, 7) === anchor.slice(0, 7);
}

export function isToday(iso: string): boolean {
  return iso === TODAY_ISO;
}

export function monthOf(iso: string): string {
  return iso.slice(0, 7);
}

export function formatMonth(iso: string, locale: string): string {
  return new Intl.DateTimeFormat(tagFor(locale), {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(parseISO(iso));
}

export function formatDayLong(iso: string, locale: string): string {
  return new Intl.DateTimeFormat(tagFor(locale), {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(parseISO(iso));
}

export function formatDayShort(iso: string, locale: string): string {
  return new Intl.DateTimeFormat(tagFor(locale), {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(parseISO(iso));
}

export function formatWeekRange(iso: string, locale: string): string {
  const start = parseISO(startOfWeek(iso));
  const end = parseISO(endOfWeek(iso));
  const tag = tagFor(locale);
  const startLabel = new Intl.DateTimeFormat(tag, {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(start);
  const endLabel = new Intl.DateTimeFormat(tag, {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(end);

  return `${startLabel} – ${endLabel}`;
}

export function formatTime(minutes: number, locale: string): string {
  const hour = Math.floor(minutes / 60) % 24;
  const minute = minutes % 60;
  const date = new Date(Date.UTC(2026, 0, 1, hour, minute));

  return new Intl.DateTimeFormat(tagFor(locale), {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  }).format(date);
}

export function formatTimeRange(
  startMinutes: number,
  endMinutes: number,
  locale: string,
): string {
  return `${formatTime(startMinutes, locale)} – ${formatTime(
    endMinutes,
    locale,
  )}`;
}

export function toTimeInput(minutes: number): string {
  return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
}

export function fromTimeInput(value: string): number | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value);
  if (!match) return null;

  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours > 23 || minutes > 59) return null;

  return hours * 60 + minutes;
}

export function roundToStep(minutes: number, step = SLOT_STEP): number {
  return Math.round(minutes / step) * step;
}

export function eventsOn(events: CalendarEvent[], date: string): CalendarEvent[] {
  return events
    .filter((event) => event.date === date)
    .sort(
      (a, b) => a.startMinutes - b.startMinutes || a.endMinutes - b.endMinutes,
    );
}

export function focusMinutes(events: CalendarEvent[]): number {
  return events
    .filter((event) => event.kind === "focus")
    .reduce((total, event) => total + (event.endMinutes - event.startMinutes), 0);
}

export interface PositionedEvent {
  event: CalendarEvent;
  column: number;
  columns: number;
}

/** Assigns side-by-side columns to overlapping events on a single day. */
export function layoutDayEvents(events: CalendarEvent[]): PositionedEvent[] {
  const sorted = [...events].sort(
    (a, b) => a.startMinutes - b.startMinutes || b.endMinutes - a.endMinutes,
  );
  const result: PositionedEvent[] = [];
  let cluster: PositionedEvent[] = [];
  let columnEnds: number[] = [];
  let clusterEnd = -1;

  function flush() {
    if (cluster.length === 0) return;
    const columns = Math.max(columnEnds.length, 1);
    for (const item of cluster) item.columns = columns;
    result.push(...cluster);
    cluster = [];
    columnEnds = [];
    clusterEnd = -1;
  }

  for (const event of sorted) {
    if (cluster.length > 0 && event.startMinutes >= clusterEnd) flush();

    let column = columnEnds.findIndex((end) => end <= event.startMinutes);
    if (column === -1) {
      column = columnEnds.length;
      columnEnds.push(event.endMinutes);
    } else {
      columnEnds[column] = event.endMinutes;
    }

    clusterEnd = Math.max(clusterEnd, event.endMinutes);
    cluster.push({ event, column, columns: columnEnds.length });
  }

  flush();
  return result;
}

/** First free window of `duration` inside a day, respecting a buffer. */
export function findFreeSlot(
  events: CalendarEvent[],
  duration: number,
  options: {
    from?: number;
    to?: number;
    buffer?: number;
    ignoreId?: string;
  } = {},
): number | null {
  const from = options.from ?? DAY_START;
  const to = options.to ?? DAY_END;
  const buffer = options.buffer ?? BUFFER;
  const blocks = events.filter((event) => event.id !== options.ignoreId);

  for (let start = from; start + duration <= to; start += SLOT_STEP) {
    const windowStart = start - buffer;
    const windowEnd = start + duration + buffer;
    const conflict = blocks.some(
      (event) =>
        event.startMinutes < windowEnd && event.endMinutes > windowStart,
    );

    if (!conflict) return start;
  }

  return null;
}

/** Latest free window of `duration` that ends at or before `endLimit`. */
export function findSlotBefore(
  events: CalendarEvent[],
  endLimit: number,
  duration: number,
  options: { earliest?: number; buffer?: number; ignoreId?: string } = {},
): number | null {
  const earliest = options.earliest ?? DAY_START;
  const buffer = options.buffer ?? 10;
  const blocks = events.filter((event) => event.id !== options.ignoreId);

  for (let start = endLimit - duration; start >= earliest; start -= SLOT_STEP) {
    const windowStart = start - buffer;
    const windowEnd = start + duration + buffer;
    const conflict = blocks.some(
      (event) =>
        event.startMinutes < windowEnd && event.endMinutes > windowStart,
    );

    if (!conflict) return start;
  }

  return null;
}
