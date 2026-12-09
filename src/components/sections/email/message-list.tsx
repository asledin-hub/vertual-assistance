"use client";

import { Paperclip, PenLine, Search, SlidersHorizontal, Star } from "lucide-react";
import type { Email } from "@/lib/types";
import type { Dictionary } from "@/i18n/en";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  mailboxes,
  mailboxIcons,
  mailboxLabelKey,
  tagKey,
  tagTone,
  type EmailFilter,
  type Mailbox,
} from "./email-meta";

const filters: Array<{ id: EmailFilter; labelKey: keyof Dictionary }> = [
  { id: "all", labelKey: "email.workspace.filterAll" },
  { id: "unread", labelKey: "email.workspace.filterUnread" },
  { id: "urgent", labelKey: "email.workspace.filterUrgent" },
];

export function MessageList({
  active,
  counts,
  items,
  total,
  query,
  filter,
  selectedId,
  onQuery,
  onFilter,
  onSelectMailbox,
  onSelect,
  onToggleStar,
  onCompose,
}: {
  active: Mailbox;
  counts: Record<Mailbox, number>;
  items: Email[];
  total: number;
  query: string;
  filter: EmailFilter;
  selectedId: string | null;
  onQuery: (value: string) => void;
  onFilter: (filter: EmailFilter) => void;
  onSelectMailbox: (mailbox: Mailbox) => void;
  onSelect: (email: Email) => void;
  onToggleStar: (email: Email) => void;
  onCompose: () => void;
}) {
  const { t } = useI18n();

  return (
    <div className="flex h-full min-h-0 flex-col bg-white">
      <div className="flex shrink-0 flex-col gap-2.5 border-b border-line px-3 py-3 sm:px-4">
        <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 lg:hidden">
          {mailboxes.map((mailbox) => {
            const Icon = mailboxIcons[mailbox];
            const isActive = active === mailbox;
            const count = counts[mailbox];

            return (
              <button
                key={mailbox}
                type="button"
                onClick={() => onSelectMailbox(mailbox)}
                aria-pressed={isActive}
                className={cn(
                  "flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25",
                  isActive
                    ? "bg-ink text-white"
                    : "bg-[#f4f5fb] text-ink-soft hover:bg-[#eceefa] hover:text-ink",
                )}
              >
                <Icon className="size-3.5" />
                {t(mailboxLabelKey[mailbox])}
                {count > 0 ? (
                  <span
                    className={cn(
                      "rounded-full px-1 text-[9.5px] font-bold leading-4",
                      isActive ? "bg-white/20 text-white" : "bg-white text-ink-muted",
                    )}
                  >
                    {count}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute start-2.5 top-1/2 size-3.5 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={query}
              onChange={(event) => onQuery(event.target.value)}
              placeholder={t("email.workspace.search")}
              aria-label={t("email.workspace.search")}
              className="h-9 w-full rounded-xl border border-line bg-[#f8f9ff] ps-8 pe-3 text-[12.5px] text-ink placeholder:text-ink-muted focus:border-primary/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/15"
            />
          </div>
          <button
            type="button"
            onClick={onCompose}
            aria-label={t("email.workspace.compose")}
            title={t("email.workspace.compose")}
            className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-white transition-colors hover:bg-primary-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 lg:hidden"
          >
            <PenLine className="size-4" />
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          {filters.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => onFilter(option.id)}
              aria-pressed={filter === option.id}
              className={cn(
                "rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25",
                filter === option.id
                  ? "bg-[#edf1ff] text-primary"
                  : "text-ink-soft hover:bg-[#f4f5fb] hover:text-ink",
              )}
            >
              {t(option.labelKey)}
            </button>
          ))}

          <span className="ms-auto hidden items-center gap-1 text-[10px] font-medium text-ink-muted xl:flex">
            <SlidersHorizontal className="size-3" />
            {t("email.workspace.sortHint")}
          </span>
        </div>
      </div>

      <div className="scroll-thin min-h-0 flex-1 overflow-y-auto p-1.5 sm:p-2">
        {items.length === 0 ? (
          <div className="flex h-full min-h-[240px] flex-col items-center justify-center gap-2 p-6 text-center">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-[#f1f2f7] text-ink-muted">
              <Search className="size-5" />
            </span>
            <p className="text-[13px] font-semibold text-ink">
              {t("email.workspace.emptyTitle")}
            </p>
            <p className="max-w-[240px] text-[11.5px] leading-relaxed text-ink-soft">
              {t("email.workspace.emptyBody")}
            </p>
          </div>
        ) : (
          <ul className="space-y-0.5">
            {items.map((email) => {
              const selected = email.id === selectedId;
              const isDraft = email.folder === "drafts";

              return (
                <li key={email.id} className="relative">
                  <button
                    type="button"
                    onClick={() => onSelect(email)}
                    aria-current={selected ? "true" : undefined}
                    aria-label={`${t("email.list.open")}: ${email.subject}`}
                    className={cn(
                      "flex w-full items-start gap-2.5 rounded-2xl p-2.5 pe-9 text-start transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25 sm:p-3 sm:pe-10",
                      selected
                        ? "bg-[#eef2ff]"
                        : "hover:bg-[#f7f8ff]",
                    )}
                  >
                    <span className="relative shrink-0">
                      <Avatar
                        initials={email.initials}
                        tone={email.tone}
                        size="md"
                      />
                      {email.unread ? (
                        <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full bg-primary ring-2 ring-white rtl:-left-0.5 rtl:right-auto" />
                      ) : null}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1.5">
                        <span
                          className={cn(
                            "truncate text-[12.5px]",
                            email.unread
                              ? "font-bold text-ink"
                              : "font-semibold text-ink/85",
                          )}
                        >
                          {email.sender}
                        </span>

                        {isDraft ? (
                          <Badge tone="amber" className="shrink-0">
                            {t("email.list.draft")}
                          </Badge>
                        ) : null}

                        {email.attachments?.length ? (
                          <Paperclip
                            className="size-3 shrink-0 text-ink-muted"
                            aria-label={t("email.list.attachment")}
                          />
                        ) : null}

                        <span className="ms-auto shrink-0 text-[10.5px] font-medium text-ink-muted">
                          {email.time}
                        </span>
                      </span>

                      <span
                        className={cn(
                          "mt-0.5 block truncate text-[12.5px]",
                          email.unread
                            ? "font-semibold text-ink"
                            : "font-medium text-ink/80",
                        )}
                      >
                        {email.subject}
                      </span>

                      <span className="mt-0.5 line-clamp-1 text-[11.5px] leading-relaxed text-ink-soft">
                        {email.preview}
                      </span>

                      <span className="mt-1.5 flex flex-wrap items-center gap-1.5">
                        <Badge tone={tagTone[email.tag]}>
                          {t(tagKey[email.tag])}
                        </Badge>

                        {email.urgent ? (
                          <span className="rounded-full bg-[#feeceb] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.05em] text-[#e0453a]">
                            {t("email.workspace.urgent")}
                          </span>
                        ) : null}

                        {email.unread ? (
                          <span className="ms-auto size-1.5 rounded-full bg-primary" />
                        ) : null}
                      </span>
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleStar(email)}
                    aria-label={
                      email.starred
                        ? t("email.list.unstar")
                        : t("email.list.star")
                    }
                    aria-pressed={email.starred}
                    className="absolute end-1 top-2 flex size-7 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-white hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 sm:end-2 sm:top-2.5"
                  >
                    <Star
                      className={cn(
                        "size-3.5",
                        email.starred && "fill-[#e0a63c] text-[#e0a63c]",
                      )}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div className="flex shrink-0 items-center justify-between gap-2 border-t border-line px-3 py-2 text-[10.5px] font-medium text-ink-muted sm:px-4">
        <span>{t("email.workspace.count", { shown: items.length, total })}</span>
        <span className="hidden sm:block">{t("email.workspace.sortHint")}</span>
      </div>
    </div>
  );
}
