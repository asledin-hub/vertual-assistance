"use client";

import { PenLine, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";
import {
  mailboxes,
  mailboxIcons,
  mailboxLabelKey,
  type Mailbox,
} from "./email-meta";

export function FolderRail({
  active,
  counts,
  triagedCount,
  syncedAt,
  onSelect,
  onCompose,
}: {
  active: Mailbox;
  counts: Record<Mailbox, number>;
  triagedCount: number;
  syncedAt: string;
  onSelect: (mailbox: Mailbox) => void;
  onCompose: () => void;
}) {
  const { t } = useI18n();

  return (
    <aside className="scroll-thin hidden h-full min-h-0 flex-col gap-1 overflow-y-auto border-e border-line bg-[#fbfbff] p-2 lg:flex xl:p-3">
      <button
        type="button"
        onClick={onCompose}
        aria-label={t("email.workspace.compose")}
        className="flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-primary px-2 text-[12px] font-bold text-white shadow-[0_14px_28px_-18px_rgba(61,95,240,0.9)] transition-colors hover:bg-primary-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#fbfbff] xl:justify-start xl:px-3"
      >
        <PenLine className="size-4 shrink-0" />
        <span className="hidden xl:inline">{t("email.workspace.compose")}</span>
      </button>

      <nav
        aria-label={t("email.title")}
        className="mt-2 flex flex-col gap-0.5"
      >
        {mailboxes.map((mailbox) => {
          const Icon = mailboxIcons[mailbox];
          const label = t(mailboxLabelKey[mailbox]);
          const isActive = active === mailbox;
          const count = counts[mailbox];

          return (
            <button
              key={mailbox}
              type="button"
              onClick={() => onSelect(mailbox)}
              title={label}
              aria-label={label}
              aria-pressed={isActive}
              className={cn(
                "flex h-9 w-full items-center justify-center gap-2.5 rounded-xl px-2 text-[12px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25 xl:justify-start xl:px-2.5",
                isActive
                  ? "bg-[#edf1ff] text-primary"
                  : "text-ink-soft hover:bg-[#f4f5fb] hover:text-ink",
              )}
            >
              <Icon className="size-4 shrink-0" strokeWidth={isActive ? 2.3 : 1.9} />
              <span className="hidden flex-1 truncate text-start xl:inline">
                {label}
              </span>
              {count > 0 ? (
                <span
                  className={cn(
                    "hidden min-w-5 rounded-full px-1.5 text-center text-[10px] font-bold leading-5 xl:inline",
                    isActive
                      ? "bg-white text-primary"
                      : "bg-[#f1f2f7] text-ink-muted",
                  )}
                >
                  {count}
                </span>
              ) : null}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto hidden rounded-2xl border border-[#e6e9ff] bg-[#f4f6ff] p-3 xl:block">
        <div className="flex items-center gap-1.5">
          <Sparkles className="size-3.5 text-primary" />
          <p className="text-[10px] font-bold uppercase tracking-[0.09em] text-primary">
            {t("email.reading.ariaTitle")}
          </p>
        </div>
        <p className="mt-1.5 text-[11px] font-medium leading-relaxed text-ink-soft">
          {t("email.folders.ariaTriaged", { count: triagedCount })}
        </p>
        <p className="mt-0.5 text-[10px] font-medium text-ink-muted">
          {t("email.folders.ariaSynced", { time: syncedAt })}
        </p>
      </div>
    </aside>
  );
}
