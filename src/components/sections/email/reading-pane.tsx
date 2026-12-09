"use client";

import type { ReactNode } from "react";
import {
  Archive,
  CalendarClock,
  CheckCircle2,
  CheckSquare,
  ChevronLeft,
  Clock3,
  FileText,
  Forward,
  Inbox,
  Mail,
  PenLine,
  Reply,
  ReplyAll,
  Sparkles,
  Star,
  Trash2,
} from "lucide-react";
import type { Email } from "@/lib/types";
import type { Dictionary } from "@/i18n/en";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Popover } from "@/components/ui/popover";
import { tagKey, tagTone } from "./email-meta";

const snoozeOptions: Array<{ key: keyof Dictionary }> = [
  { key: "email.snooze.oneHour" },
  { key: "email.snooze.tomorrow" },
  { key: "email.snooze.nextWeek" },
];

function IconButton({
  label,
  onClick,
  active,
  children,
}: {
  label: string;
  onClick: () => void;
  active?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={cn(
        "flex size-8 items-center justify-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
        active
          ? "text-[#e0a63c] hover:bg-[#fdf4e3]"
          : "text-ink-soft hover:bg-[#f1f3fb] hover:text-ink",
      )}
    >
      {children}
    </button>
  );
}

export function ReadingPane({
  email,
  userEmail,
  onBack,
  onReply,
  onReplyAll,
  onForward,
  onArchive,
  onTrash,
  onRestore,
  onSnooze,
  onToggleStar,
  onMarkUnread,
  onAriaReply,
  onAddTask,
  onFollowUp,
  onEditDraft,
  taskAdded,
  followUpAt,
}: {
  email: Email | null;
  userEmail: string;
  onBack: () => void;
  onReply: (email: Email) => void;
  onReplyAll: (email: Email) => void;
  onForward: (email: Email) => void;
  onArchive: (email: Email) => void;
  onTrash: (email: Email) => void;
  onRestore: (email: Email) => void;
  onSnooze: (email: Email, when: string) => void;
  onToggleStar: (email: Email) => void;
  onMarkUnread: (email: Email) => void;
  onAriaReply: (email: Email) => void;
  onAddTask: (email: Email) => void;
  onFollowUp: (email: Email) => void;
  onEditDraft: (email: Email) => void;
  taskAdded: boolean;
  followUpAt: string | null;
}) {
  const { t } = useI18n();

  if (!email) {
    return (
      <div className="flex h-full min-h-0 flex-col items-center justify-center gap-2.5 bg-white p-8 text-center">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-[#edf1ff] text-primary">
          <Mail className="size-6" />
        </span>
        <p className="font-display text-[15px] font-bold text-ink">
          {t("email.reading.emptyTitle")}
        </p>
        <p className="max-w-[280px] text-[12px] leading-relaxed text-ink-soft">
          {t("email.reading.emptyBody")}
        </p>
      </div>
    );
  }

  const outgoing = email.folder === "sent" || email.folder === "drafts";
  const inTrash = email.folder === "trash";
  const inArchive = email.folder === "archive";
  const isDraft = email.folder === "drafts";
  const showSnooze =
    email.folder === "inbox" || email.folder === "snoozed" || inArchive;

  return (
    <div className="flex h-full min-h-0 flex-col bg-white">
      <div className="flex shrink-0 items-center gap-0.5 border-b border-line px-2 py-1.5 sm:px-3">
        <button
          type="button"
          onClick={onBack}
          aria-label={t("email.workspace.back")}
          title={t("email.workspace.back")}
          className="me-0.5 flex size-8 items-center justify-center rounded-lg text-ink-soft transition-colors hover:bg-[#f1f3fb] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 lg:hidden"
        >
          <ChevronLeft className="size-4 rtl:rotate-180" />
        </button>

        {inArchive || inTrash ? (
          <IconButton
            label={t("email.reading.restore")}
            onClick={() => onRestore(email)}
          >
            <Inbox className="size-4" />
          </IconButton>
        ) : (
          <IconButton
            label={t("email.reading.archive")}
            onClick={() => onArchive(email)}
          >
            <Archive className="size-4" />
          </IconButton>
        )}

        {inTrash ? null : (
          <IconButton
            label={t("email.reading.delete")}
            onClick={() => onTrash(email)}
          >
            <Trash2 className="size-4" />
          </IconButton>
        )}

        <div className="ms-auto flex items-center gap-0.5">
          {showSnooze ? (
            <Popover
              label={t("email.snooze.title")}
              panelClassName="w-[min(92vw,240px)]"
              trigger={({ open, toggle, controls }) => (
                <button
                  type="button"
                  onClick={toggle}
                  aria-expanded={open}
                  aria-controls={controls}
                  aria-label={t("email.reading.snooze")}
                  title={t("email.reading.snooze")}
                  className="flex size-8 items-center justify-center rounded-lg text-ink-soft transition-colors hover:bg-[#f1f3fb] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                >
                  <Clock3 className="size-4" />
                </button>
              )}
            >
              {({ close }) => (
                <div className="p-1.5">
                  <p className="px-2 pb-1 pt-1 text-[10px] font-bold uppercase tracking-[0.08em] text-ink-muted">
                    {t("email.snooze.title")}
                  </p>
                  {snoozeOptions.map((option) => (
                    <button
                      key={option.key}
                      type="button"
                      onClick={() => {
                        close();
                        onSnooze(email, t(option.key));
                      }}
                      className="flex w-full items-center gap-2 rounded-xl px-2 py-2 text-start text-[12px] font-semibold text-ink-soft transition-colors hover:bg-[#f6f7ff] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
                    >
                      <Clock3 className="size-3.5 text-ink-muted" />
                      {t(option.key)}
                    </button>
                  ))}
                </div>
              )}
            </Popover>
          ) : null}

          <IconButton
            label={email.starred ? t("email.reading.unstar") : t("email.reading.star")}
            onClick={() => onToggleStar(email)}
            active={email.starred}
          >
            <Star className={cn("size-4", email.starred && "fill-current")} />
          </IconButton>

          <IconButton
            label={t("email.reading.markUnread")}
            onClick={() => onMarkUnread(email)}
          >
            <Mail className="size-4" />
          </IconButton>
        </div>
      </div>

      <div className="scroll-thin min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
        <div className="flex items-start gap-3">
          <Avatar initials={email.initials} tone={email.tone} size="lg" />

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <p className="font-display text-[14px] font-bold text-ink">
                {email.sender}
              </p>
              <Badge tone={tagTone[email.tag]}>{t(tagKey[email.tag])}</Badge>
              {email.urgent ? (
                <span className="rounded-full bg-[#feeceb] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.05em] text-[#e0453a]">
                  {t("email.workspace.urgent")}
                </span>
              ) : null}
              {email.folder === "sent" ? (
                <Badge tone="mint">{t("email.folders.sent")}</Badge>
              ) : null}
              {isDraft ? (
                <Badge tone="amber">{t("email.folders.drafts")}</Badge>
              ) : null}
              {inArchive ? (
                <Badge tone="slate">{t("email.folders.archive")}</Badge>
              ) : null}
              {inTrash ? (
                <Badge tone="rose">{t("email.folders.trash")}</Badge>
              ) : null}
            </div>

            <p className="mt-1 text-[11px] leading-relaxed text-ink-muted">
              <span className="font-medium text-ink-soft">{email.senderEmail}</span>
              {" · "}
              {outgoing
                ? t("email.reading.sentByYou")
                : email.senderEmail === userEmail
                  ? t("email.reading.sentByYou")
                  : t("email.reading.toMe")}
            </p>
          </div>

          <span className="shrink-0 pt-0.5 text-[10.5px] font-medium text-ink-muted">
            {email.time}
          </span>
        </div>

        <h2 className="mt-5 font-display text-[19px] font-extrabold leading-snug tracking-[-0.02em] text-ink sm:text-[21px]">
          {email.subject}
        </h2>

        {email.attachments?.length ? (
          <div className="mt-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-ink-muted">
              {t("email.reading.attachments")}
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {email.attachments.map((attachment) => (
                <span
                  key={attachment.id}
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-[#fafbff] px-2.5 py-1.5 text-[11px] font-semibold text-ink-soft"
                >
                  <FileText className="size-3.5 shrink-0 text-primary" />
                  <span className="max-w-[180px] truncate">{attachment.name}</span>
                  <span className="text-[10px] font-medium text-ink-muted">
                    {attachment.size}
                  </span>
                </span>
              ))}
            </div>
          </div>
        ) : null}

        {email.summary.length > 0 && !outgoing ? (
          <div className="mt-4 rounded-2xl border border-[#e3e7ff] bg-[linear-gradient(135deg,#f6f8ff,#eef1ff)] p-3.5">
            <div className="flex items-center gap-1.5">
              <Sparkles className="size-3.5 text-primary" />
              <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-primary">
                {t("email.reading.ariaTitle")}
              </p>
            </div>

            <ul className="mt-2 space-y-1.5">
              {email.summary.map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-2 text-[11.5px] leading-relaxed text-ink-soft"
                >
                  <span className="mt-1.5 size-1 shrink-0 rounded-full bg-primary/70" />
                  {line}
                </li>
              ))}
            </ul>

            <div className="mt-3 flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => onAriaReply(email)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-2.5 py-1.5 text-[10.5px] font-bold text-white transition-colors hover:bg-primary-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                <Sparkles className="size-3" />
                {t("email.reading.ariaReply")}
              </button>
              <button
                type="button"
                onClick={() => onAddTask(email)}
                disabled={taskAdded}
                aria-pressed={taskAdded}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[10.5px] font-bold ring-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
                  taskAdded
                    ? "cursor-default bg-[#f0fbf6] text-[#2fa873] ring-[#cdeee0]"
                    : "bg-white text-ink-soft ring-[#dde3ff] hover:text-ink",
                )}
              >
                {taskAdded ? (
                  <CheckCircle2 className="size-3" />
                ) : (
                  <CheckSquare className="size-3" />
                )}
                {taskAdded
                  ? t("email.reading.taskAdded")
                  : t("email.reading.ariaTask")}
              </button>
              <button
                type="button"
                onClick={() => onFollowUp(email)}
                disabled={Boolean(followUpAt)}
                aria-pressed={Boolean(followUpAt)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[10.5px] font-bold ring-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
                  followUpAt
                    ? "cursor-default bg-[#f4f6ff] text-primary ring-[#d7defe]"
                    : "bg-white text-ink-soft ring-[#dde3ff] hover:text-ink",
                )}
              >
                <CalendarClock className="size-3" />
                {followUpAt
                  ? t("email.reading.followUpSet", { when: followUpAt })
                  : t("email.reading.ariaFollowUp")}
              </button>
            </div>
          </div>
        ) : null}

        <div className="mt-5 space-y-3 text-[13px] leading-relaxed text-ink-soft">
          {email.body.map((paragraph, index) => (
            <p key={`${email.id}-p-${index}`} className="whitespace-pre-line">
              {paragraph}
            </p>
          ))}
        </div>

        {email.thread?.length ? (
          <details className="mt-5 rounded-xl border border-line bg-[#fafbff] p-3">
            <summary className="cursor-pointer text-[11.5px] font-semibold text-ink">
              {email.thread.length === 1
                ? t("email.reading.earlier", { count: email.thread.length })
                : t("email.reading.earlierPlural", { count: email.thread.length })}
            </summary>
            <div className="mt-3 space-y-3">
              {email.thread.map((message, index) => (
                <div
                  key={`${email.id}-thread-${index}`}
                  className="border-t border-line/80 pt-3 first:border-0 first:pt-0"
                >
                  <p className="text-[11px] font-bold text-ink">
                    {message.from}
                    <span className="ms-1.5 font-medium text-ink-muted">
                      {message.time}
                    </span>
                  </p>
                  <div className="mt-1 space-y-2 text-[11.5px] leading-relaxed text-ink-soft">
                    {message.body.map((paragraph, bodyIndex) => (
                      <p key={`${email.id}-thread-${index}-${bodyIndex}`}>
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </details>
        ) : null}
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-1.5 border-t border-line px-3 py-2.5 sm:px-4">
        {isDraft ? (
          <button
            type="button"
            onClick={() => onEditDraft(email)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3 py-2 text-[11.5px] font-bold text-white transition-colors hover:bg-primary-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            <PenLine className="size-3.5" />
            {t("email.reading.editDraft")}
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={() => onReply(email)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3 py-2 text-[11.5px] font-bold text-white transition-colors hover:bg-primary-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <Reply className="size-3.5 rtl:-scale-x-100" />
              {t("email.reading.reply")}
            </button>
            <button
              type="button"
              onClick={() => onReplyAll(email)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-white px-3 py-2 text-[11.5px] font-bold text-ink-soft transition-colors hover:bg-[#f6f7ff] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
            >
              <ReplyAll className="size-3.5 rtl:-scale-x-100" />
              {t("email.reading.replyAll")}
            </button>
            <button
              type="button"
              onClick={() => onForward(email)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-white px-3 py-2 text-[11.5px] font-bold text-ink-soft transition-colors hover:bg-[#f6f7ff] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
            >
              <Forward className="size-3.5 rtl:-scale-x-100" />
              {t("email.reading.forward")}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
