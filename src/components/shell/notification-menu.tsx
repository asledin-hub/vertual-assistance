"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Bell,
  CalendarDays,
  CheckCircle2,
  Mail,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { getNotifications } from "@/lib/mock/notifications";
import type { NotificationItem, NotificationKind } from "@/lib/types";
import type { Tone } from "@/lib/tone";
import { useI18n } from "@/i18n/provider";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { IconTile } from "@/components/ui/icon-tile";
import { Popover } from "@/components/ui/popover";
import { useToast } from "@/components/ui/toast";

const kindMeta: Record<
  NotificationKind,
  { icon: LucideIcon; tone: Tone }
> = {
  email: { icon: Mail, tone: "blue" },
  event: { icon: CalendarDays, tone: "violet" },
  task: { icon: CheckCircle2, tone: "amber" },
  insight: { icon: Sparkles, tone: "mint" },
};

export function NotificationMenu() {
  const { locale, t } = useI18n();
  const [items, setItems] = useState<NotificationItem[]>(() =>
    getNotifications(locale),
  );
  const { toast } = useToast();
  const unread = items.filter((item) => item.unread).length;

  function openNotification(item: NotificationItem, close: () => void) {
    setItems((prev) =>
      prev.map((entry) =>
        entry.id === item.id ? { ...entry, unread: false } : entry,
      ),
    );
    close();
    toast({ title: item.title, description: item.body, tone: "blue" });
  }

  function markAllRead(close: () => void) {
    setItems((prev) => prev.map((entry) => ({ ...entry, unread: false })));
    close();
    toast({
      title: t("notifications.allCaughtUp"),
      description: t("notifications.allCaughtUpBody"),
      tone: "mint",
    });
  }

  return (
    <Popover
      label={t("notifications.label")}
      trigger={({ open, toggle, controls }) => (
        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          aria-controls={controls}
          aria-label={
            unread > 0
              ? t("notifications.unreadAria", { count: unread })
              : t("notifications.label")
          }
          className="relative flex size-10 items-center justify-center rounded-full border border-white/70 bg-white/80 text-ink-soft shadow-[0_12px_36px_-30px_rgba(8,21,60,0.65)] backdrop-blur-md transition-colors hover:bg-white hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          <Bell className="size-[17px]" />
          {unread > 0 ? (
            <span className="absolute -right-0.5 -top-0.5 flex size-[18px] items-center justify-center rounded-full bg-[#e0453a] text-[10px] font-bold text-white ring-2 ring-canvas rtl:-left-0.5 rtl:right-auto">
              {unread}
            </span>
          ) : null}
        </button>
      )}
    >
      {({ close }) => (
        <div>
          <div className="border-b border-line px-4 pb-3 pt-3.5">
            <div className="flex items-center justify-between gap-2">
              <p className="font-display text-[14.5px] font-bold text-ink">
                {t("notifications.title")}
              </p>
              <span className="rounded-full bg-[#feeceb] px-2 py-0.5 text-[10.5px] font-bold text-[#e0453a]">
                {t("notifications.newCount", { count: unread })}
              </span>
            </div>
            <p className="mt-0.5 text-[11.5px] text-ink-muted">
              {t("notifications.subtitle")}
            </p>
          </div>

          <ul className="scroll-thin max-h-[308px] overflow-y-auto p-1.5">
            {items.map((item) => {
              const meta = kindMeta[item.kind];
              const Icon = meta.icon;

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => openNotification(item, close)}
                    className="flex w-full items-start gap-2.5 rounded-xl p-2.5 text-start transition-colors hover:bg-[#f6f7ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                  >
                    <IconTile tone={meta.tone} size="sm">
                      <Icon className="size-3.5" />
                    </IconTile>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1.5">
                        <span className="truncate text-[13px] font-semibold text-ink">
                          {item.title}
                        </span>
                        {item.unread ? (
                          <span className="size-1.5 shrink-0 rounded-full bg-primary" />
                        ) : null}
                      </span>
                      <span className="mt-0.5 line-clamp-2 text-[11.5px] leading-relaxed text-ink-soft">
                        {item.body}
                      </span>
                      <span className="mt-1 block text-[10.5px] font-medium text-ink-muted">
                        {item.time}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center justify-between gap-2 border-t border-line px-3 py-2.5">
            <button
              type="button"
              onClick={() => markAllRead(close)}
              className="text-[12px] font-semibold text-primary transition-colors hover:text-primary-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
            >
              {t("notifications.markAllRead")}
            </button>
            <LocalizedLink
              href="/reports"
              onClick={close}
              className="flex items-center gap-1 text-[12px] font-semibold text-ink-soft transition-colors hover:text-ink"
            >
              {t("notifications.activity")}
              <ArrowUpRight className="size-3 rtl:rotate-180" />
            </LocalizedLink>
          </div>
        </div>
      )}
    </Popover>
  );
}
