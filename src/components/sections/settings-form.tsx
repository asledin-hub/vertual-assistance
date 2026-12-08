"use client";

import { useState } from "react";
import {
  Bell,
  CalendarClock,
  Check,
  Link2,
  Mail,
  Pencil,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { getUser } from "@/lib/mock/user";
import type { Dictionary } from "@/i18n/en";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";
import { Avatar } from "@/components/ui/avatar";
import { useToast } from "@/components/ui/toast";

type Preference = {
  id: string;
  titleKey: keyof Dictionary;
  bodyKey: keyof Dictionary;
  icon: typeof Bell;
  enabled: boolean;
};

const seedPreferences: Preference[] = [
  {
    id: "brief",
    titleKey: "settings.form.prefs.briefTitle",
    bodyKey: "settings.form.prefs.briefBody",
    icon: Sparkles,
    enabled: true,
  },
  {
    id: "urgent",
    titleKey: "settings.form.prefs.urgentTitle",
    bodyKey: "settings.form.prefs.urgentBody",
    icon: Bell,
    enabled: true,
  },
  {
    id: "drafts",
    titleKey: "settings.form.prefs.draftsTitle",
    bodyKey: "settings.form.prefs.draftsBody",
    icon: Mail,
    enabled: true,
  },
  {
    id: "focus",
    titleKey: "settings.form.prefs.focusTitle",
    bodyKey: "settings.form.prefs.focusBody",
    icon: CalendarClock,
    enabled: false,
  },
];

type Account = {
  id: string;
  nameKey: keyof Dictionary;
  detailKey?: keyof Dictionary;
  detail?: string;
  tone: keyof typeof accountTone;
  connected: boolean;
};

const accounts: Account[] = [
  {
    id: "gmail",
    nameKey: "settings.account.gmail",
    detail: "alex@northwind.studio",
    tone: "rose",
    connected: true,
  },
  {
    id: "calendar",
    nameKey: "settings.account.calendarName",
    detailKey: "settings.account.calendarDetail",
    tone: "blue",
    connected: true,
  },
  {
    id: "slack",
    nameKey: "settings.account.slack",
    detailKey: "settings.account.notConnected",
    tone: "violet",
    connected: false,
  },
];

const accountTone = {
  rose: "bg-[#feeceb] text-[#e0453a]",
  blue: "bg-[#edf1ff] text-[#3d5ff0]",
  violet: "bg-[#f0ebff] text-[#7250e8]",
} as const;

export function SettingsForm() {
  const [preferences, setPreferences] = useState(seedPreferences);
  const { toast } = useToast();
  const { locale, t } = useI18n();
  const currentUser = getUser(locale);

  function toggle(preference: Preference) {
    const enabled = !preference.enabled;
    setPreferences((prev) =>
      prev.map((entry) =>
        entry.id === preference.id ? { ...entry, enabled } : entry,
      ),
    );

    const title = t(preference.titleKey);
    toast({
      title: enabled
        ? t("settings.form.toggleOn", { title })
        : t("settings.form.toggleOff", { title }),
      description: enabled
        ? t("settings.form.saved")
        : t("settings.form.paused"),
      tone: enabled ? "mint" : "slate",
    });
  }

  return (
    <div className="space-y-3 sm:space-y-4">
      <section className="rounded-[24px] border border-white bg-white/85 p-4 shadow-card backdrop-blur-sm sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Avatar initials={currentUser.initials} tone="blue" size="lg" ring />
            <div className="min-w-0">
              <h2 className="font-display text-[15px] font-bold tracking-tight text-ink">
                {currentUser.name}
              </h2>
              <p className="text-[11.5px] font-medium text-ink-muted">
                {currentUser.email}
              </p>
              <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#e8f9f1] px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#2fa873]">
                <ShieldCheck className="size-2.5" />
                {currentUser.role}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              toast({
                title: t("settings.form.profileTitle"),
                description: t("settings.form.profileBody"),
                tone: "blue",
              })
            }
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-white px-3 py-2 text-[11.5px] font-semibold text-ink transition-colors hover:bg-[#f7f8ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
          >
            <Pencil className="size-3" />
            {t("settings.form.editProfile")}
          </button>
        </div>
      </section>

      <section className="rounded-[24px] border border-white bg-white/85 p-4 shadow-card backdrop-blur-sm sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-[14px] font-bold tracking-tight text-ink">
              {t("settings.form.howTitle")}
            </h2>
            <p className="text-[11px] text-ink-muted">
              {t("settings.form.howSubtitle")}
            </p>
          </div>
          <span className="hidden rounded-full bg-[#edf1ff] px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#3d5ff0] sm:inline">
            {t("settings.form.active", {
              count: preferences.filter((item) => item.enabled).length,
            })}
          </span>
        </div>

        <ul className="mt-3 divide-y divide-line">
          {preferences.map((preference) => {
            const Icon = preference.icon;
            const title = t(preference.titleKey);
            return (
              <li
                key={preference.id}
                className="flex items-center gap-3 py-3 first:pt-1 last:pb-0"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#f4f5fb] text-ink-soft">
                  <Icon className="size-4" />
                </span>

                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold text-ink">{title}</p>
                  <p className="mt-0.5 text-[10.5px] leading-relaxed text-ink-soft">
                    {t(preference.bodyKey)}
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={preference.enabled}
                  aria-label={title}
                  onClick={() => toggle(preference)}
                  className={cn(
                    "relative h-5 w-9 shrink-0 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2",
                    preference.enabled ? "bg-primary" : "bg-[#dfe2ee]",
                  )}
                >
                  <span
                    className={cn(
                      "absolute top-0.5 size-4 rounded-full bg-white shadow-sm transition-[inset-inline-start]",
                      preference.enabled ? "start-[18px]" : "start-0.5",
                    )}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="rounded-[24px] border border-white bg-white/85 p-4 shadow-card backdrop-blur-sm sm:p-5">
        <div className="flex items-center gap-2">
          <Link2 className="size-4 text-primary" />
          <h2 className="font-display text-[14px] font-bold tracking-tight text-ink">
            {t("settings.form.accounts")}
          </h2>
        </div>

        <ul className="mt-3 space-y-2">
          {accounts.map((account) => (
            <li
              key={account.id}
              className="flex items-center gap-3 rounded-2xl border border-line/80 bg-[#fbfbff] p-3"
            >
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-lg text-[12px] font-bold uppercase",
                  accountTone[account.tone],
                )}
              >
                {t(account.nameKey).slice(0, 1)}
              </span>

              <div className="min-w-0 flex-1">
                <p className="text-[12px] font-semibold text-ink">
                  {t(account.nameKey)}
                </p>
                <p className="truncate text-[10.5px] text-ink-muted">
                  {account.detailKey
                    ? t(account.detailKey)
                    : (account.detail ?? "")}
                </p>
              </div>

              {account.connected ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#e8f9f1] px-2 py-0.5 text-[9.5px] font-bold text-[#2fa873]">
                  <Check className="size-2.5" strokeWidth={3} />
                  {t("settings.form.connected")}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    toast({
                      title: t("settings.form.connectTitle"),
                      description: t("settings.form.connectBody"),
                      tone: "violet",
                    })
                  }
                  className="rounded-full bg-ink px-2.5 py-1 text-[10px] font-bold text-white transition-colors hover:bg-navy-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                >
                  {t("settings.form.connect")}
                </button>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}