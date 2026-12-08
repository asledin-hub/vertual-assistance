"use client";

import { useMemo, useState } from "react";
import { Inbox, Search, SlidersHorizontal } from "lucide-react";
import { getEmails } from "@/lib/mock/emails";
import type { Dictionary } from "@/i18n/en";
import type { Email, EmailTag } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";

const filters = [
  { id: "all", labelKey: "email.inbox.filterAll" },
  { id: "urgent", labelKey: "email.inbox.filterUrgent" },
  { id: "unread", labelKey: "email.inbox.filterUnread" },
] as const;

type Filter = (typeof filters)[number]["id"];

const tagTone = {
  Client: "violet",
  Team: "blue",
  Finance: "amber",
  Personal: "mint",
} as const;

const tagKey: Record<EmailTag, keyof Dictionary> = {
  Client: "email.tags.client",
  Team: "email.tags.team",
  Finance: "email.tags.finance",
  Personal: "email.tags.personal",
};

export function EmailInbox() {
  const { locale, t } = useI18n();
  const [items, setItems] = useState<Email[]>(() => getEmails(locale));
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const { toast } = useToast();

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return items.filter((email) => {
      if (filter === "urgent" && !email.urgent) return false;
      if (filter === "unread" && !email.unread) return false;
      if (!needle) return true;
      return `${email.sender} ${email.subject} ${email.preview}`
        .toLowerCase()
        .includes(needle);
    });
  }, [items, filter, query]);

  function openEmail(email: Email) {
    setItems((prev) =>
      prev.map((entry) =>
        entry.id === email.id ? { ...entry, unread: false } : entry,
      ),
    );
    toast({
      title: email.subject,
      description: `${email.sender} · ${email.preview}`,
      tone: email.urgent ? "rose" : "blue",
    });
  }

  return (
    <section className="panel flex min-h-0 flex-col overflow-hidden">
      <div className="flex shrink-0 flex-col gap-3 border-b border-line px-4 py-4 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-xl bg-[#edf1ff] text-[#3d5ff0]">
              <Inbox className="size-[17px]" />
            </span>
            <div>
              <h2 className="font-display text-[15px] font-bold tracking-tight text-ink">
                {t("email.inbox.title")}
              </h2>
              <p className="text-[11.5px] text-ink-muted">
                {t("email.inbox.unreadUrgent", {
                  unread: items.filter((email) => email.unread).length,
                  urgent: items.filter((email) => email.urgent).length,
                })}
              </p>
            </div>
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute start-2.5 top-1/2 size-3.5 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("email.inbox.search")}
              aria-label={t("email.inbox.search")}
              className="h-9 w-full min-w-[180px] rounded-xl border border-line bg-[#f8f9ff] ps-8 pe-3 text-[12.5px] text-ink placeholder:text-ink-muted focus:border-primary/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/15 sm:w-[220px]"
            />
          </div>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {filters.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setFilter(option.id)}
              aria-pressed={filter === option.id}
              className={cn(
                "rounded-full px-3 py-1.5 text-[11.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
                filter === option.id
                  ? "bg-ink text-white"
                  : "bg-[#f4f5fb] text-ink-soft hover:bg-[#eceefa] hover:text-ink",
              )}
            >
              {t(option.labelKey)}
            </button>
          ))}

          <span className="ms-auto hidden items-center gap-1 text-[10.5px] font-medium text-ink-muted sm:flex">
            <SlidersHorizontal className="size-3" />
            {t("email.inbox.sorts")}
          </span>
        </div>
      </div>

      <div className="scroll-thin min-h-0 flex-1 overflow-y-auto p-1.5 sm:p-2">
        {visible.length === 0 ? (
          <div className="flex h-full min-h-[220px] flex-col items-center justify-center gap-2 p-6 text-center">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-[#f1f2f7] text-ink-muted">
              <Search className="size-5" />
            </span>
            <p className="text-[13.5px] font-semibold text-ink">
              {t("email.inbox.emptyTitle")}
            </p>
            <p className="max-w-[240px] text-[11.5px] leading-relaxed text-ink-soft">
              {t("email.inbox.emptyBody")}
            </p>
          </div>
        ) : (
          <ul className="space-y-0.5">
            {visible.map((email) => (
              <li key={email.id}>
                <button
                  type="button"
                  onClick={() => openEmail(email)}
                  className="group flex w-full items-start gap-3 rounded-2xl p-3 text-start transition-colors hover:bg-[#f7f8ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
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
                    <span className="flex items-center gap-2">
                      <span
                        className={cn(
                          "truncate text-[13px]",
                          email.unread
                            ? "font-bold text-ink"
                            : "font-semibold text-ink/85",
                        )}
                      >
                        {email.sender}
                      </span>

                      <Badge tone={tagTone[email.tag]} className="shrink-0">
                        {t(tagKey[email.tag])}
                      </Badge>

                      {email.urgent ? (
                        <span className="shrink-0 rounded-full bg-[#feeceb] px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.06em] text-[#e0453a]">
                          {t("email.inbox.urgent")}
                        </span>
                      ) : null}

                      <span className="ms-auto shrink-0 text-[10.5px] font-medium text-ink-muted">
                        {email.time}
                      </span>
                    </span>

                    <span className="mt-1 block truncate text-[12.5px] font-semibold text-ink">
                      {email.subject}
                    </span>
                    <span className="mt-0.5 line-clamp-1 text-[11.5px] leading-relaxed text-ink-soft">
                      {email.preview}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex shrink-0 items-center justify-between gap-2 border-t border-line px-4 py-2.5 text-[10.5px] font-medium text-ink-muted sm:px-5">
        <span>
          {t("email.inbox.count", {
            shown: visible.length,
            total: items.length,
          })}
        </span>
        <span className="hidden sm:block">{t("email.inbox.openClears")}</span>
      </div>
    </section>
  );
}