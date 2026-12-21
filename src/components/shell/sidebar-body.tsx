"use client";

import { usePathname } from "next/navigation";
import { CalendarDays, ListChecks, Mail, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { toneStyles } from "@/lib/tone";
import type { FocusItem } from "@/lib/types";
import { getUser } from "@/lib/mock/user";
import { useI18n, stripLocale } from "@/i18n/provider";
import { useSession } from "@/components/shell/auth-context";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { Brand } from "./brand";
import { navItems } from "./nav-items";

const focusIcons = {
  event: CalendarDays,
  email: Mail,
  task: ListChecks,
} as const;

export function SidebarBody({
  focusItems,
  counts,
  className,
  onNavigate,
}: {
  focusItems: FocusItem[];
  counts: Record<string, number | undefined>;
  className?: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const { locale, t } = useI18n();
  const { session } = useSession();
  const currentUser = session?.user ?? getUser(locale);
  const activePath = stripLocale(pathname ?? "", locale);

  return (
    <div
      className={cn("flex h-full min-h-0 flex-col gap-5 p-4 sm:p-5", className)}
    >
      <Brand className="px-1 pt-0.5" />

      <nav
        aria-label={t("nav.mainNavigation")}
        className="no-scrollbar -mx-1 flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-1"
      >
        {navItems.map((item) => {
          const active =
            activePath === item.href || activePath.startsWith(`${item.href}/`);
          const Icon = item.icon;
          const badge = counts[item.href];

          return (
            <LocalizedLink
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "group relative flex h-[42px] items-center gap-3 rounded-xl px-3 text-[14px] font-medium transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-soft/60",
                active
                  ? "bg-white/[0.09] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                  : "text-white/55 hover:bg-white/[0.05] hover:text-white/90",
              )}
            >
              {active ? (
                <span className="absolute start-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-e-full bg-primary-soft" />
              ) : null}

              <Icon
                className={cn(
                  "size-[17px] shrink-0 transition-colors",
                  active
                    ? "text-primary-soft"
                    : "text-white/40 group-hover:text-white/70",
                )}
                strokeWidth={active ? 2.2 : 1.9}
              />

              <span className="flex-1 truncate">{t(item.labelKey)}</span>

              {badge ? (
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[11px] font-bold leading-none",
                    active
                      ? "bg-primary-soft/20 text-primary-soft"
                      : "bg-white/[0.07] text-white/55",
                  )}
                >
                  {badge}
                </span>
              ) : null}
            </LocalizedLink>
          );
        })}
      </nav>

      <div className="focus-card shrink-0 rounded-2xl border-2 border-primary-soft/20 p-3.5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-white/60">
            <Sparkles className="size-3 text-primary-soft" />
            {t("nav.todayFocus")}
          </span>
          <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-white/55">
            {t("nav.itemCount", { count: focusItems.length })}
          </span>
        </div>

        <ul className="mt-2 space-y-0.5">
          {focusItems.map((item) => {
            const Icon = focusIcons[item.kind];
            return (
              <li key={item.id}>
                <LocalizedLink
                  href={item.href}
                  onClick={onNavigate}
                  className="group flex items-start gap-2.5 rounded-xl px-1.5 py-1.5 transition-colors hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-soft/60"
                >
                  <span
                    className={cn(
                      "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-[8px]",
                      toneStyles[item.tone].soft,
                    )}
                  >
                    <Icon className="size-3.5" />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-[9.5px] font-semibold uppercase tracking-[0.1em] text-white/35">
                      {item.eyebrow}
                    </span>
                    <span className="mt-0.5 block truncate text-[12.5px] font-semibold text-white/90">
                      {item.title}
                    </span>
                    <span className="block truncate text-[11px] text-white/45">
                      {item.meta}
                    </span>
                  </span>
                </LocalizedLink>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex size-1.5 animate-pulse-soft rounded-full bg-[#40c080]" />
          <span className="relative inline-flex size-1.5 rounded-full bg-[#40c080]" />
        </span>
        <span className="text-[11.5px] font-medium text-white/70">
          {t("nav.allSystemsOnTrack")}
        </span>
        <span className="ms-auto text-[10.5px] font-medium text-white/35">
          {currentUser.lastSync}
        </span>
      </div>
    </div>
  );
}
