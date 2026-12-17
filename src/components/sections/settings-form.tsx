"use client";

import { useState, type FormEvent } from "react";
import {
  Bell,
  CalendarClock,
  Check,
  Link2,
  Mail,
  Pencil,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { getCompany, getUser, getUsers } from "@/lib/mock/user";
import type { Dictionary } from "@/i18n/en";
import type { AccountRole, UserProfile } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";
import { Avatar } from "@/components/ui/avatar";
import { useToast } from "@/components/ui/toast";
import { useSession } from "@/components/shell/auth-context";
import { isAdmin } from "@/lib/roles";

type Preference = {
  id: string;
  titleKey: keyof Dictionary;
  bodyKey: keyof Dictionary;
  icon: typeof Bell;
  enabled: boolean;
};

type ProfileDraft = {
  name: string;
  email: string;
  role: string;
};

type ProfileErrors = Partial<
  Record<keyof ProfileDraft, keyof Dictionary>
>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const profileLabelClass =
  "block text-[11px] font-bold uppercase tracking-[0.08em] text-ink-muted";
const profileFieldClass =
  "mt-1.5 w-full rounded-xl border border-line bg-white px-3 py-2 text-[13px] font-medium text-ink transition-colors placeholder:text-ink-muted focus-visible:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30";

function profileFromUser(user: ProfileDraft): ProfileDraft {
  return { name: user.name, email: user.email, role: user.role };
}

function initialsForName(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  return (
    words
      .slice(0, 2)
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase() || "AM"
  );
}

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

const seedAccounts: Account[] = [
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
  const { locale, t } = useI18n();
  const { toast } = useToast();
  const { session } = useSession();
  const canEdit = isAdmin(session);
  const [preferences, setPreferences] = useState(seedPreferences);
  const [accounts, setAccounts] = useState(seedAccounts);
  const [profile, setProfile] = useState<ProfileDraft>(() =>
    profileFromUser(getUser(locale)),
  );
  const [profileDraft, setProfileDraft] = useState<ProfileDraft>(profile);
  const [profileErrors, setProfileErrors] = useState<ProfileErrors>({});
  const [editingProfile, setEditingProfile] = useState(false);
  const company = getCompany();
  const [teamMembers, setTeamMembers] = useState<UserProfile[]>(() => getUsers(locale));

  function openProfileEditor() {
    setProfileDraft(profile);
    setProfileErrors({});
    setEditingProfile(true);
  }

  function cancelProfileEditing() {
    setProfileDraft(profile);
    setProfileErrors({});
    setEditingProfile(false);
  }

  function updateProfileField(field: keyof ProfileDraft, value: string) {
    setProfileDraft((prev) => ({ ...prev, [field]: value }));
    setProfileErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function submitProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const name = profileDraft.name.trim().replace(/\s+/g, " ");
    const email = profileDraft.email.trim();
    const role = profileDraft.role.trim().replace(/\s+/g, " ");
    const nextErrors: ProfileErrors = {};

    if (!name) nextErrors.name = "settings.form.profileNameRequired";
    if (!email) nextErrors.email = "settings.form.profileEmailRequired";
    else if (!EMAIL_PATTERN.test(email))
      nextErrors.email = "settings.form.profileEmailInvalid";
    if (!role) nextErrors.role = "settings.form.profileRoleRequired";

    setProfileErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const nextProfile = { name, email, role };
    setProfile(nextProfile);
    setProfileDraft(nextProfile);
    setEditingProfile(false);
    toast({
      title: t("settings.form.profileSavedTitle"),
      description: t("settings.form.profileSavedBody"),
      tone: "mint",
    });
  }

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
      <section
        id="profile"
        className="scroll-mt-24 rounded-[24px] border border-white bg-white/85 p-4 shadow-card backdrop-blur-sm sm:p-5"
      >
        {editingProfile ? (
          <form onSubmit={submitProfile} noValidate className="space-y-4">
            <div className="flex items-start gap-3">
              <Avatar
                initials={initialsForName(profileDraft.name || profile.name)}
                tone="blue"
                size="lg"
                ring
              />
              <div className="min-w-0">
                <h2 className="font-display text-[15px] font-bold tracking-tight text-ink">
                  {t("settings.form.profileTitle")}
                </h2>
                <p className="mt-1 text-[12.5px] leading-relaxed text-ink-muted">
                  {t("settings.form.profileBody")}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block min-w-0">
                <span className={profileLabelClass}>
                  {t("settings.form.profileName")}
                </span>
                <input
                  type="text"
                  value={profileDraft.name}
                  onChange={(event) =>
                    updateProfileField("name", event.target.value)
                  }
                  autoComplete="name"
                  required
                  autoFocus
                  aria-invalid={Boolean(profileErrors.name)}
                  aria-describedby={
                    profileErrors.name ? "profile-name-error" : undefined
                  }
                  className={cn(
                    profileFieldClass,
                    profileErrors.name && "border-urgent/60",
                  )}
                />
                {profileErrors.name ? (
                  <span
                    id="profile-name-error"
                    className="mt-1 block text-[11px] font-semibold text-urgent"
                  >
                    {t(profileErrors.name)}
                  </span>
                ) : null}
              </label>

              <label className="block min-w-0">
                <span className={profileLabelClass}>
                  {t("settings.form.profileEmail")}
                </span>
                <input
                  type="email"
                  value={profileDraft.email}
                  onChange={(event) =>
                    updateProfileField("email", event.target.value)
                  }
                  autoComplete="email"
                  required
                  aria-invalid={Boolean(profileErrors.email)}
                  aria-describedby={
                    profileErrors.email ? "profile-email-error" : undefined
                  }
                  className={cn(
                    profileFieldClass,
                    profileErrors.email && "border-urgent/60",
                  )}
                />
                {profileErrors.email ? (
                  <span
                    id="profile-email-error"
                    className="mt-1 block text-[11px] font-semibold text-urgent"
                  >
                    {t(profileErrors.email)}
                  </span>
                ) : null}
              </label>

              <label className="block min-w-0 sm:col-span-2">
                <span className={profileLabelClass}>
                  {t("settings.form.profileRole")}
                </span>
                <input
                  type="text"
                  value={profileDraft.role}
                  onChange={(event) =>
                    updateProfileField("role", event.target.value)
                  }
                  autoComplete="organization-title"
                  required
                  aria-invalid={Boolean(profileErrors.role)}
                  aria-describedby={
                    profileErrors.role ? "profile-role-error" : undefined
                  }
                  className={cn(
                    profileFieldClass,
                    profileErrors.role && "border-urgent/60",
                  )}
                />
                {profileErrors.role ? (
                  <span
                    id="profile-role-error"
                    className="mt-1 block text-[11px] font-semibold text-urgent"
                  >
                    {t(profileErrors.role)}
                  </span>
                ) : null}
              </label>
            </div>

            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={cancelProfileEditing}
                className="rounded-xl border border-line bg-white px-3 py-2 text-[12.5px] font-semibold text-ink-soft transition-colors hover:bg-[#f7f8ff] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
              >
                {t("settings.form.profileCancel")}
              </button>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary px-3 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-primary-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
              >
                <Check className="size-3.5" />
                {t("settings.form.profileSave")}
              </button>
            </div>
          </form>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <Avatar
                initials={initialsForName(profile.name)}
                tone="blue"
                size="lg"
                ring
              />
              <div className="min-w-0">
                <h2 className="truncate font-display text-[15px] font-bold tracking-tight text-ink">
                  {profile.name}
                </h2>
                <p className="break-words text-[12.5px] font-medium text-ink-muted">
                  {profile.email}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex max-w-full items-center gap-1 rounded-full bg-[#e8f9f1] px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#2fa873]">
                    <ShieldCheck className="size-2.5 shrink-0" />
                    <span className="truncate">{profile.role}</span>
                  </span>
                  <span className="inline-flex items-center rounded-full bg-[#edf1ff] px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#3d5ff0]">
                    {t(
                      getUser(locale).accountRole === "admin"
                        ? "common.roleAdmin"
                        : "common.roleMember",
                    )}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={canEdit ? openProfileEditor : () => toast({
                title: t("settings.form.profileAccessTitle"),
                description: t("settings.form.profileAccessBody"),
                tone: "slate",
              })}
              className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-white px-3 py-2 text-[12.5px] font-semibold text-ink transition-colors hover:bg-[#f7f8ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
            >
              <Pencil className="size-3" />
              {t("settings.form.editProfile")}
            </button>
          </div>
        )}
      </section>

      <section
        id="preferences"
        className="scroll-mt-24 rounded-[24px] border border-white bg-white/85 p-4 shadow-card backdrop-blur-sm sm:p-5"
      >
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-[14px] font-bold tracking-tight text-ink">
              {t("settings.form.howTitle")}
            </h2>
            <p className="text-[12.5px] text-ink-muted">
              {t("settings.form.howSubtitle")}
            </p>
          </div>
          <span className="hidden rounded-full bg-[#edf1ff] px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#3d5ff0] sm:inline">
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
                  <p className="text-[13.5px] font-semibold text-ink">{title}</p>
                  <p className="mt-0.5 text-[12px] leading-relaxed text-ink-soft">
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
                <p className="text-[13px] font-semibold text-ink">
                  {t(account.nameKey)}
                </p>
                <p className="truncate text-[12px] text-ink-muted">
                  {account.detailKey
                    ? t(account.detailKey)
                    : (account.detail ?? "")}
                </p>
              </div>

              {account.connected ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#e8f9f1] px-2 py-0.5 text-[11px] font-bold text-[#2fa873]">
                  <Check className="size-2.5" strokeWidth={3} />
                  {t("settings.form.connected")}
                </span>
              ) : canEdit ? (
                <button
                  type="button"
                  onClick={() => {
                    setAccounts((prev) =>
                      prev.map((entry) =>
                        entry.id === account.id
                          ? {
                              ...entry,
                              connected: true,
                              detail: "Northwind workspace",
                              detailKey: undefined,
                            }
                          : entry,
                      ),
                    );
                    toast({
                      title: t("settings.form.connectTitle"),
                      description: t("settings.form.connectBody"),
                      tone: "mint",
                    });
                  }}
                  className="rounded-full bg-ink px-2.5 py-1 text-[11px] font-bold text-white transition-colors hover:bg-navy-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                >
                  {t("settings.form.connect")}
                </button>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#f4f5fb] px-2 py-0.5 text-[11px] font-bold text-ink-muted">
                  {t("settings.form.connectAdminOnly")}
                </span>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-[24px] border border-white bg-white/85 p-4 shadow-card backdrop-blur-sm sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Users className="size-4 text-primary" />
            <div>
              <h2 className="font-display text-[14px] font-bold tracking-tight text-ink">
                {t("settings.team.title")}
              </h2>
              <p className="text-[12.5px] text-ink-muted">
                {t("settings.team.body")}
              </p>
            </div>
          </div>
          <span className="hidden rounded-full bg-[#edf1ff] px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#3d5ff0] sm:inline">
            {company.name}
          </span>
        </div>

        <ul className="mt-3 space-y-2">
          {teamMembers.map((member) => {
            const isCurrentUser = member.id === getUser(locale).id;
            const roleLabel =
              member.accountRole === "admin"
                ? t("common.roleAdmin")
                : t("common.roleMember");
            const isAdminUser = member.accountRole === "admin";

            return (
              <li
                key={member.id}
                className="flex items-center gap-3 rounded-2xl border border-line/80 bg-[#fbfbff] p-3"
              >
                <Avatar
                  initials={member.initials}
                  tone="blue"
                  size="sm"
                  ring={isCurrentUser}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-[13px] font-semibold text-ink">
                      {member.name}
                    </p>
                    {isCurrentUser ? (
                      <span className="rounded-full bg-[#f4f5fb] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] text-ink-muted">
                        {t("settings.team.you")}
                      </span>
                    ) : null}
                  </div>
                  <p className="truncate text-[12px] text-ink-muted">
                    {member.email}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "inline-flex shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold",
                      isAdminUser
                        ? "bg-[#edf1ff] text-[#3d5ff0]"
                        : "bg-[#f4f5fb] text-ink-soft",
                    )}
                  >
                    {roleLabel}
                  </span>
                  {canEdit && !isCurrentUser && (
                    <button
                      type="button"
                      onClick={() => {
                        setTeamMembers((prev: typeof teamMembers) =>
                          prev.map((m) =>
                            m.id === member.id
                              ? { ...m, accountRole: isAdminUser ? ("member" as AccountRole) : ("admin" as AccountRole) }
                              : m,
                          ),
                        );
                        toast({
                          title: isAdminUser
                            ? t("settings.team.demotedTitle")
                            : t("settings.team.promotedTitle"),
                          description: t("settings.team.roleChangedBody", { name: member.name }),
                          tone: "mint",
                        });
                      }}
                      className="text-[11px] font-semibold text-primary transition-colors hover:text-primary-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                    >
                      {isAdminUser ? t("settings.team.makeMember") : t("settings.team.makeAdmin")}
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}