"use client";

import { getUser } from "@/lib/mock/user";
import { useI18n } from "@/i18n/provider";
import { useSession } from "@/components/shell/auth-context";

export function AssistantStatus() {
  const { locale, t } = useI18n();
  const { session } = useSession();
  const currentUser = session?.user ?? getUser(locale);

  return (
    <div className="hidden items-center gap-2.5 rounded-full border border-white/70 bg-white/70 py-1.5 ps-3 pe-2 shadow-[0_12px_36px_-30px_rgba(8,21,60,0.65)] backdrop-blur-md xl:flex">
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-2 animate-pulse-soft rounded-full bg-[#40c080]" />
        <span className="relative inline-flex size-2 rounded-full bg-[#40c080]" />
      </span>
      <span className="text-[12.5px] font-semibold text-ink">
        {t("assistantStatus.active")}
      </span>
      <span className="h-3 w-px bg-line" />
      <span className="text-[11.5px] font-medium text-ink-soft">
        {t("assistantStatus.synced", { time: currentUser.lastSync })}
      </span>
      <span className="rounded-full bg-[#e8f9f1] px-2 py-0.5 text-[10.5px] font-bold text-[#2fa873]">
        {t("assistantStatus.allClear")}
      </span>
    </div>
  );
}
