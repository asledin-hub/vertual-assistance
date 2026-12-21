"use client";

import { CalendarDays, Sparkles } from "lucide-react";
import { getUser } from "@/lib/mock/user";
import { useI18n } from "@/i18n/provider";
import { useSession } from "@/components/shell/auth-context";
import { HeaderActions } from "./header-actions";

export function DashboardHeader() {
  const { locale, t } = useI18n();
  const { session } = useSession();
  const currentUser = session?.user ?? getUser(locale);

  return (
    <header className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-5 mt-2 ">
      <div className="min-w-0  mb-5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 mb-5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/70 px-2.5 py-1 text-[11px] font-semibold text-ink-soft shadow-[0_10px_30px_-26px_rgba(8,21,60,0.6)] backdrop-blur-sm">
            <CalendarDays className="size-3 text-primary" />
            {currentUser.dateLabel}
          </span>

          <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-ink-muted">
            <Sparkles className="size-3 text-[#7250e8]" />
            {t("header.assistantBriefReady")}
          </span>
        </div>

        <h1 className="mt-2 font-display text-[26px] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink sm:text-[30px] xl:text-[32px]">
          {currentUser.greeting}
          <span className="text-primary">.</span>
        </h1>

        <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-ink-soft sm:text-[14px]">
          <span className="font-semibold text-ink">{currentUser.headline}</span>{" "}
          <br />
          {currentUser.support}
        </p>
      </div>

      <div className="flex shrink-0 items-center justify-end sm:pt-1">
        <HeaderActions />
      </div>
    </header>
  );
}
