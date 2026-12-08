"use client";

import {
  ChevronDown,
  LogOut,
  SlidersHorizontal,
  UserRound,
} from "lucide-react";
import { getUser } from "@/lib/mock/user";
import { useI18n } from "@/i18n/provider";
import { Avatar } from "@/components/ui/avatar";
import { Popover } from "@/components/ui/popover";
import { useToast } from "@/components/ui/toast";

export function UserMenu() {
  const { locale, t } = useI18n();
  const currentUser = getUser(locale);
  const { toast } = useToast();

  function handleAction(title: string, description: string) {
    toast({ title, description, tone: "blue" });
  }

  return (
    <Popover
      label={t("userMenu.label")}
      trigger={({ open, toggle, controls }) => (
        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          aria-controls={controls}
          aria-label={t("userMenu.open")}
          className="flex items-center gap-2 rounded-full border border-white/70 bg-white/80 p-1 pe-2.5 shadow-[0_12px_36px_-30px_rgba(8,21,60,0.65)] backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          <Avatar initials={currentUser.initials} tone="blue" size="md" />
          <span className="hidden text-start sm:block">
            <span className="block text-[12.5px] font-semibold leading-tight text-ink">
              {currentUser.name}
            </span>
            <span className="block text-[10.5px] font-medium leading-tight text-ink-muted">
              {t("userMenu.assistantPro")}
            </span>
          </span>
          <ChevronDown className="hidden size-3 text-ink-muted sm:block" />
        </button>
      )}
    >
      {({ close }) => (
        <div>
          <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
            <Avatar initials={currentUser.initials} tone="blue" size="lg" />
            <div className="min-w-0">
              <p className="truncate text-[14px] font-semibold text-ink">
                {currentUser.name}
              </p>
              <p className="truncate text-[11.5px] text-ink-muted">
                {currentUser.email}
              </p>
              <p className="mt-0.5 truncate text-[10.5px] font-semibold text-primary">
                {currentUser.role}
              </p>
            </div>
          </div>

          <div className="p-1.5">
            <button
              type="button"
              onClick={() => {
                close();
                handleAction(
                  t("userMenu.profileTitle"),
                  t("userMenu.profileBody"),
                );
              }}
              className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] font-medium text-ink-soft transition-colors hover:bg-[#f6f7ff] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
            >
              <UserRound className="size-3.5" />
              {t("userMenu.profileWorkspace")}
            </button>

            <button
              type="button"
              onClick={() => {
                close();
                handleAction(
                  t("userMenu.preferencesTitle"),
                  t("userMenu.preferencesBody"),
                );
              }}
              className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] font-medium text-ink-soft transition-colors hover:bg-[#f6f7ff] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
            >
              <SlidersHorizontal className="size-3.5" />
              {t("userMenu.preferences")}
            </button>
          </div>

          <div className="border-t border-line p-1.5">
            <button
              type="button"
              onClick={() => {
                close();
                handleAction(t("userMenu.demoTitle"), t("userMenu.demoBody"));
              }}
              className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] font-medium text-[#e0453a] transition-colors hover:bg-[#feeceb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0453a]/30"
            >
              <LogOut className="size-3.5" />
              {t("userMenu.signOut")}
            </button>
          </div>

          <p className="border-t border-line px-4 py-2 text-[10.5px] font-medium text-ink-muted">
            {t("userMenu.phasePreview")}
          </p>
        </div>
      )}
    </Popover>
  );
}
