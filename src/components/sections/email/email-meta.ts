import {
  Archive,
  Clock3,
  FileText,
  Inbox,
  Send,
  Star,
  Trash2,
  type LucideIcon,
} from "lucide-react";
import type { Dictionary } from "@/i18n/en";
import type { EmailTag } from "@/lib/types";

export const mailboxes = [
  "inbox",
  "starred",
  "snoozed",
  "sent",
  "drafts",
  "archive",
  "trash",
] as const;

export type Mailbox = (typeof mailboxes)[number];

export type EmailFilter = "all" | "unread" | "urgent";

export const mailboxIcons: Record<Mailbox, LucideIcon> = {
  inbox: Inbox,
  starred: Star,
  snoozed: Clock3,
  sent: Send,
  drafts: FileText,
  archive: Archive,
  trash: Trash2,
};

export const mailboxLabelKey: Record<Mailbox, keyof Dictionary> = {
  inbox: "email.folders.inbox",
  starred: "email.folders.starred",
  snoozed: "email.folders.snoozed",
  sent: "email.folders.sent",
  drafts: "email.folders.drafts",
  archive: "email.folders.archive",
  trash: "email.folders.trash",
};

export const tagTone = {
  Client: "violet",
  Team: "blue",
  Finance: "amber",
  Personal: "mint",
} as const;

export const tagKey: Record<EmailTag, keyof Dictionary> = {
  Client: "email.tags.client",
  Team: "email.tags.team",
  Finance: "email.tags.finance",
  Personal: "email.tags.personal",
};

/** Sorts the inbox so unread messages always sit on top. */
export function sortByUnread<T extends { unread: boolean; urgent: boolean }>(
  items: T[],
): T[] {
  return [...items].sort(
    (a, b) => Number(b.unread) - Number(a.unread) || Number(b.urgent) - Number(a.urgent),
  );
}

export function initialsFrom(value: string): string {
  const parts = value
    .trim()
    .split(/[\s@._-]+/)
    .filter(Boolean);

  if (parts.length === 0) return "?";
  return `${parts[0][0] ?? ""}${parts[1]?.[0] ?? ""}`.toUpperCase();
}

export function parseAddress(value: string): { name: string; email: string } {
  const trimmed = value.trim();
  const match = trimmed.match(/^"?([^"<]*?)"?\s*<([^>]+)>$/);

  if (match) {
    return {
      name: match[1].trim() || match[2].trim(),
      email: match[2].trim(),
    };
  }

  return { name: trimmed, email: trimmed };
}

export function shortPreview(body: string, fallback: string): string {
  const clean = body.replace(/\s+/g, " ").trim();
  if (!clean) return fallback;
  return clean.length > 110 ? `${clean.slice(0, 110)}…` : clean;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const subjectPrefix = /^(re|fwd|fw|tr|رد|إعادة)\s*:\s*/i;

/** Drops any existing Re:/Fwd: prefix before adding the localized one. */
export function stripSubjectPrefix(subject: string): string {
  let value = subject.trim();
  while (subjectPrefix.test(value)) {
    value = value.replace(subjectPrefix, "");
  }
  return value;
}
