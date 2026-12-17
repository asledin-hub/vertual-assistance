import type { Tone } from "./tone";

export type EmailTag = "Client" | "Team" | "Finance" | "Personal";

export type EmailFolder =
  | "inbox"
  | "sent"
  | "drafts"
  | "archive"
  | "trash"
  | "snoozed";

export interface EmailAttachment {
  id: string;
  name: string;
  size: string;
}

export interface EmailThreadMessage {
  from: string;
  time: string;
  body: string[];
}

export interface Email {
  id: string;
  sender: string;
  senderEmail: string;
  initials: string;
  subject: string;
  preview: string;
  time: string;
  tag: EmailTag;
  urgent: boolean;
  unread: boolean;
  tone: Tone;
  folder: EmailFolder;
  starred: boolean;
  body: string[];
  summary: string[];
  attachments?: EmailAttachment[];
  thread?: EmailThreadMessage[];
}

export type EventKind = "meeting" | "focus" | "personal";

export type EventReminder = "none" | "5" | "15" | "30" | "60" | "1440";

export interface CalendarEvent {
  id: string;
  title: string;
  /** ISO date in the demo timezone, e.g. "2026-12-09". */
  date: string;
  startMinutes: number;
  endMinutes: number;
  kind: EventKind;
  location: string;
  videoLink?: string;
  attendees: string[];
  notes: string;
  reminder: EventReminder;
  favorite: boolean;
  createdBy?: "aria";
  /** Set on prep blocks Aria creates for a specific meeting. */
  prepFor?: string;
}

export type TaskPriority = "urgent" | "high" | "normal";

export type TaskRepeat = "none" | "daily" | "weekly" | "monthly";

export interface Subtask {
  id: string;
  title: string;
  done: boolean;
}

export interface Task {
  id: string;
  title: string;
  notes: string;
  projectId: string;
  /** ISO date in the demo timezone, e.g. "2026-12-09". Empty string means no date. */
  dueDate: string;
  /** Minutes from midnight, or null when the task is due any time that day. */
  dueTime: number | null;
  priority: TaskPriority;
  done: boolean;
  important: boolean;
  subtasks: Subtask[];
  tags: string[];
  estimateMinutes: number | null;
  repeat: TaskRepeat;
  /** True when Aria put the task on today's short list. */
  myDay: boolean;
  createdAt: string;
  completedAt?: string;
  createdBy?: "aria";
}

export interface Project {
  id: string;
  name: string;
  tone: Tone;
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

export type AccountRole = "admin" | "member";

export interface Company {
  id: string;
  name: string;
  /** Single-company SaaS for now; keep explicit for DB migration. */
  slug: string;
}

export interface UserProfile {
  id: string;
  companyId: string;
  /** SaaS access role within the company. */
  accountRole: AccountRole;
  name: string;
  firstName: string;
  /** Display title shown in the UI (job title), not access control. */
  role: string;
  email: string;
  initials: string;
  greeting: string;
  headline: string;
  support: string;
  dateLabel: string;
  lastSync: string;
  /** Optimistic locking version for conflict detection. */
  version: number;
}

/** Invitation payload for adding a new team member (admin only). */
export interface InviteMemberInput {
  name: string;
  email: string;
  role: string; // job title
  accountRole: AccountRole;
}
