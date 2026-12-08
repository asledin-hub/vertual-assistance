import type { Tone } from "./tone";

export type EmailTag = "Client" | "Team" | "Finance" | "Personal";

export interface Email {
  id: string;
  sender: string;
  initials: string;
  subject: string;
  preview: string;
  time: string;
  tag: EmailTag;
  urgent: boolean;
  unread: boolean;
  tone: Tone;
}

export type EventKind = "meeting" | "focus" | "personal";

export interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  end: string;
  meta: string;
  kind: EventKind;
  favorite: boolean;
  next: boolean;
}

export type TaskPriority = "urgent" | "high" | "normal";

export interface Task {
  id: string;
  title: string;
  project: string;
  dueLabel: string;
  dueInDays: number;
  priority: TaskPriority;
  done: boolean;
}

export type NotificationKind = "email" | "event" | "task" | "insight";

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  kind: NotificationKind;
  unread: boolean;
}

export interface FocusItem {
  id: string;
  kind: "event" | "email" | "task";
  eyebrow: string;
  title: string;
  meta: string;
  time: string;
  tone: Tone;
  href: string;
}

export interface AttentionMetric {
  id: "email" | "calendar" | "tasks";
  label: string;
  icon: "mail" | "calendar" | "tasks";
  value: number;
  attention: string;
  attentionValue: number;
  href: string;
  tone: Tone;
}

export interface Insight {
  id: string;
  tone: Tone;
  title: string;
  body: string;
}

export interface WeekFocusPoint {
  day: string;
  minutes: number;
}

export interface UserProfile {
  name: string;
  firstName: string;
  role: string;
  email: string;
  initials: string;
  greeting: string;
  headline: string;
  support: string;
  dateLabel: string;
  lastSync: string;
}
