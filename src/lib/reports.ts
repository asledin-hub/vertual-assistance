import type { Tone } from "./tone";
import { addDays, formatDayShort, TODAY_ISO } from "./calendar";

/**
 * Reporting helpers for the reports workspace. The demo week ends on the shared
 * anchor day (`TODAY_ISO`, Wednesday Dec 9 2026); reports slice it by range.
 */

export type ReportRange = "7d" | "30d";

export type ReportCategory = "email" | "calendar" | "tasks" | "research";

export interface FocusPoint {
  /** ISO date in the demo timezone. */
  date: string;
  minutes: number;
  savedMinutes: number;
}

export interface CategoryTotal {
  id: ReportCategory;
  /** Minutes spent on this kind of work. */
  minutes: number;
  /** Additional minutes saved by Aria in this category. */
  savedMinutes: number;
  /** Concrete items handled in the range. */
  count: number;
}

export interface ReportHighlight {
  id: string;
  tone: Tone;
  title: string;
  body: string;
  /** Route to jump to, e.g. `/email`. */
  href: string;
  actionLabel: string;
  /** Localized name of an Aria follow-up action shown on the card. */
  ariaLabel: string;
  ariaToastTitle: string;
  ariaToastBody: string;
}

export function dayLabel(iso: string, locale: string): string {
  return formatDayShort(iso, locale);
}

export function dayShort(iso: string, locale: string): string {
  const date = new Date(`${iso}T00:00:00Z`);
  const tag =
    locale === "ar" ? "ar-u-nu-latn" : locale === "fr" ? "fr-FR" : "en-US";

  return new Intl.DateTimeFormat(tag, {
    weekday: "short",
    timeZone: "UTC",
  }).format(date);
}

/** `4h 20m`, `54m`, `1h`. */
export function formatMinutes(minutes: number): string {
  const safe = Math.max(0, Math.round(minutes));
  const hours = Math.floor(safe / 60);
  const rest = safe % 60;

  if (hours === 0) return `${rest}m`;
  if (rest === 0) return `${hours}h`;
  return `${hours}h ${rest}m`;
}

export function sum<T>(items: T[], pick: (item: T) => number): number {
  return items.reduce((total, item) => total + pick(item), 0);
}

export function percentOf(part: number, whole: number): number {
  if (whole <= 0) return 0;
  return Math.round((part / whole) * 100);
}

export function percentChange(current: number, previous: number): number {
  if (previous <= 0) return current > 0 ? 100 : 0;
  return Math.round(((current - previous) / previous) * 100);
}

export function bestDay(points: FocusPoint[]): FocusPoint | null {
  if (points.length === 0) return null;

  return [...points].sort((a, b) => b.minutes - a.minutes)[0];
}

export interface ChartBucket {
  key: string;
  label: string;
  minutes: number;
  savedMinutes: number;
  day?: FocusPoint;
}

/** Chart points for the selected range, ready to render. */
export function chartBuckets(
  points: FocusPoint[],
  range: ReportRange,
  locale: string,
): ChartBucket[] {
  if (range === "7d") {
    return points.slice(-7).map((point) => ({
      key: point.date,
      label: dayShort(point.date, locale),
      minutes: point.minutes,
      savedMinutes: point.savedMinutes,
      day: point,
    }));
  }

  // Last 30 days shown as one bar per week bucket, oldest first.
  const last30 = points.slice(-30);
  const buckets: ChartBucket[] = [];

  for (let i = 0; i < last30.length; i += 7) {
    const chunk = last30.slice(i, i + 7);
    const start = chunk[0]?.date ?? TODAY_ISO;

    buckets.push({
      key: start,
      label: `W${buckets.length + 1}`,
      minutes: sum(chunk, (point) => point.minutes),
      savedMinutes: sum(chunk, (point) => point.savedMinutes),
    });
  }

  return buckets;
}

export function rangeDates(range: ReportRange): { start: string; end: string } {
  const span = range === "7d" ? 6 : 29;

  return { start: addDays(TODAY_ISO, -span), end: TODAY_ISO };
}
