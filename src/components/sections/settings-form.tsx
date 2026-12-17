"use client";

import { useState, type FormEvent, useEffect, useRef } from "react";
import {
  Bell,
  CalendarClock,
  Check,
  Link2,
  Mail,
  Pencil,
  Plus,
  ShieldCheck,
  Sparkles,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { getCompany, getUser, getUsers, addTeamMember, removeTeamMember, updateTeamMember } from "@/lib/mock/user";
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

type Account = {
  id: string;
  nameKey: keyof Dictionary;
  detailKey?: keyof Dictionary;
  detail?: string;
  tone: keyof typeof accountTone;
  connected: boolean;
};

type TeamMemberWithVersion = UserProfile;

type AddMemberForm = {
  name: string;
  email: string;
  role: string;
};

type AddMemberErrors = Partial<Record<keyof AddMemberForm, keyof Dictionary>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const profileLabelClass =
  "block text-[11px] font-bold uppercase tracking-[0.08em] text-ink-muted";
const profileFieldClass =
  "mt-1.5 w-full rounded-xl border border-line bg-white px-3 py-2 text-[13px] font-medium text-ink transition-colors placeholder:text-ink-muted focus-visible:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30";

function profileFromUser(user: UserProfile): ProfileDraft {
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

// BroadcastChannel for cross-tab sync
const TEAM_CHANNEL = new BroadcastChannel("aria_team_sync");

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
  const [teamMembers, setTeamMembers] = useState<TeamMemberWithVersion[]>(() =>
    getUsers(locale),
  );

  // Modals state
  const [showAddModal, setShowAddModal] = useState(false);
  const [showRemoveModal, setShowRemoveModal] = useState<string | null>(null);
  const [addMemberForm, setAddMemberForm] = useState<AddMemberForm>({
    name: "",
    email: "",
    role: "",
  });
  const [addMemberErrors, setAddMemberErrors] = useState<AddMemberErrors>({});

  // Cross-tab sync: listen for team updates from other tabs
  useEffect(() => {
    function handleMessage(event: MessageEvent) {
      if (event.data?.type === "TEAM_UPDATED" && event.data.locale === locale) {
        // Refresh from mock store
        setTeamMembers(getUsers(locale));
        toast({
          title: t("settings.team.conflictTitle"),
          description: t("settings.team.conflictBody"),
          tone: "amber",
        });
      }
    }
    TEAM_CHANNEL.addEventListener("message", handleMessage);
    return () => TEAM_CHANNEL.removeEventListener("message", handleMessage);
  }, [locale, t, toast]);

  function broadcastTeamUpdate() {
    TEAM_CHANNEL.postMessage({ type: "TEAM_UPDATED", locale });
  }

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

  function connectAccount(accountId: string) {
    setAccounts((prev) =>
      prev.map((entry) =>
        entry.id === accountId
          ? {
              ...entry,
              connected: true,
              detail: "alex@northwind.studio",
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
  }

  // Add Member Modal
  function openAddMemberModal() {
    setAddMemberForm({ name: "", email: "", role: "" });
    setAddMemberErrors({});
    setShowAddModal(true);
  }

  function closeAddMemberModal() {
    setShowAddModal(false);
    setAddMemberForm({ name: "", email: "", role: "" });
    setAddMemberErrors({});
  }

  function validateAddMemberForm(): boolean {
    const errors: AddMemberErrors = {};
    if (!addMemberForm.name.trim()) errors.name = "settings.team.addNameRequired";
    if (!addMemberForm.email.trim()) errors.email = "settings.team.addEmailRequired";
    else if (!EMAIL_PATTERN.test(addMemberForm.email.trim()))
      errors.email = "settings.team.addEmailInvalid";
    if (!addMemberForm.role.trim()) errors.role = "settings.team.addRoleRequired";

    setAddMemberErrors(errors);
    return Object.keys(errors).length === 0;
  }

  function submitAddMember(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validateAddMemberForm()) return;
    if (!canEdit) return;

    const newMember = addTeamMember(locale, {
      name: addMemberForm.name.trim(),
      email: addMemberForm.email.trim().toLowerCase(),
      role: addMemberForm.role.trim(),
      accountRole: getAccountRoleFromEmail(addMemberForm.email.trim().toLowerCase()),
    });

    // Check if email already exists (conflict)
    const existing = teamMembers.find(
      (m) => m.email.toLowerCase() === addMemberForm.email.trim().toLowerCase(),
    );
    if (existing && existing.id !== newMember.id) {
      toast({
        title: t("settings.team.addConflictTitle"),
        description: t("settings.team.addConflictBody"),
        tone: "rose",
      });
      return;
    }

    setTeamMembers((prev) => [...prev, newMember]);
    broadcastTeamUpdate();
    closeAddMemberModal();
    toast({
      title: t("settings.team.addSuccessTitle"),
      description: t("settings.team.addSuccessBody", { name: newMember.name }),
      tone: "mint",
    });
  }

  // Remove Member Modal
  function openRemoveMemberModal(memberId: string) {
    setShowRemoveModal(memberId);
  }

  function closeRemoveMemberModal() {
    setShowRemoveModal(null);
  }

  function confirmRemoveMember() {
    if (!showRemoveModal || !canEdit) return;

    const member = teamMembers.find((m) => m.id === showRemoveModal);
    if (!member) return;

    // Prevent removing last admin
    const adminCount = teamMembers.filter((m) => m.accountRole === "admin").length;
    if (member.accountRole === "admin" && adminCount <= 1) {
      toast({
        title: t("settings.team.removeLastAdminTitle"),
        description: t("settings.team.removeLastAdminBody"),
        tone: "rose",
      });
      closeRemoveMemberModal();
      return;
    }

    const removed = removeTeamMember(locale, showRemoveModal);
    if (removed) {
      setTeamMembers((prev) => prev.filter((m) => m.id !== showRemoveModal));
      broadcastTeamUpdate();
      toast({
        title: t("settings.team.removeSuccessTitle"),
        description: t("settings.team.removeSuccessBody", { name: member.name }),
        tone: "mint",
      });
    }
    closeRemoveMemberModal();
  }

  // Role toggle with optimistic locking
  function toggleMemberRole(member: TeamMemberWithVersion) {
    if (!canEdit) return;

    const newRole: AccountRole = member.accountRole === "admin" ? "member" : "admin";

    // Prevent demoting last admin
    if (member.accountRole === "admin") {
      const adminCount = teamMembers.filter((m) => m.accountRole === "admin").length;
      if (adminCount <= 1) {
        toast({
          title: t("settings.team.removeLastAdminTitle"),
          description: t("settings.team.removeLastAdminBody"),
          tone: "rose",
        });
        return;
      }
    }

    const updated = updateTeamMember(
      locale,
      member.id,
      { accountRole: newRole },
      member.version,
    );

    if (!updated) {
      // Conflict - refresh from store
      setTeamMembers(getUsers(locale));
      toast({
        title: t("settings.team.conflictTitle"),
        description: t("settings.team.conflictBody"),
        tone: "amber",
      });
      return;
    }

    setTeamMembers((prev) =>
      prev.map((m) => (m.id === member.id ? updated : m)),
    );
    broadcastTeamUpdate();
    toast({
      title: newRole === "admin"
        ? t("settings.team.promotedTitle")
        : t("settings.team.demotedTitle"),
      description: t("settings.team.roleChangedBody", { name: member.name }),
      tone: "mint",
    });
  }

  // Helper to determine account role from email (same logic as login)
  function getAccountRoleFromEmail(email: string): AccountRole {
    const normalizedEmail = email.toLowerCase().trim();
    const adminEmails = ["alex@northwind.studio"];
    return adminEmails.includes(normalizedEmail) ? "admin" : "member";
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

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={cancelProfileEditing}
                className="rounded-xl border border-line bg-white px-4 py-2 text-[13px] font-medium text-ink transition-colors hover:bg-line/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
              >
                {t("settings.form.profileCancel")}
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[linear-gradient(135deg,#4b71fa,#5a43ad)] px-4 py-2 text-[13px] font-bold text-white transition-colors hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2"
              >
                {t("settings.form.profileSave")}
              </button>
            </div>
          </form>
        ) : (
          <>
            <div className="flex items-start gap-3">
              <Avatar initials={initialsForName(profile.name)} tone="blue" size="lg" ring />
              <div className="min-w-0">
                <h2 className="font-display text-[15px] font-bold tracking-tight text-ink">
                  {t("settings.form.profileTitle")}
                </h2>
                <p className="mt-1 text-[12.5px] leading-relaxed text-ink-muted">
                  {t("settings.form.profileBody")}
                </p>
              </div>
            </div>
            <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink-muted">
                  {t("settings.form.profileName")}
                </dt>
                <dd className="mt-0.5 truncate font-medium text-ink">{profile.name}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink-muted">
                  {t("settings.form.profileEmail")}
                </dt>
                <dd className="mt-0.5 truncate font-medium text-ink">{profile.email}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink-muted">
                  {t("settings.form.profileRole")}
                </dt>
                <dd className="mt-0.5 truncate font-medium text-ink">{profile.role}</dd>
              </div>
            </dl>
            {canEdit && (
              <div className="mt-4">
                <button
                  type="button"
                  onClick={openProfileEditor}
                  className="flex items-center gap-1.5 rounded-xl border border-line bg-white px-3 py-2 text-[13px] font-medium text-ink transition-colors hover:bg-line/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                >
                  <Pencil className="size-3.5" />
                  {t("settings.form.editProfile")}
                </button>
              </div>
            )}
            {!canEdit && (
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() =>
                    toast({
                      title: t("settings.form.profileAccessTitle"),
                      description: t("settings.form.profileAccessBody"),
                      tone: "rose",
                    })
                  }
                  className="flex items-center gap-1.5 rounded-xl border border-line bg-white px-3 py-2 text-[13px] font-medium text-ink transition-colors hover:bg-line/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                >
                  <Pencil className="size-3.5" />
                  {t("settings.form.editProfile")}
                </button>
              </div>
            )}
          </>
        )}
      </section>

      <section
        id="how"
        className="rounded-[24px] border border-white bg-white/85 p-4 shadow-card backdrop-blur-sm sm:p-5"
      >
        <div className="flex items-center gap-2">
          <ShieldCheck className="size-4 text-primary" />
          <div>
            <h2 className="font-display text-[14px] font-bold tracking-tight text-ink">
              {t("settings.form.howTitle")}
            </h2>
            <p className="text-[12.5px] text-ink-muted">
              {t("settings.form.howSubtitle")}
            </p>
          </div>
        </div>

        <ul className="mt-3 space-y-2">
          {preferences.map((preference) => (
            <li
              key={preference.id}
              className="flex items-center justify-between gap-3 rounded-2xl border border-line/80 bg-[#fbfbff] p-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={cn(
                    "shrink-0 rounded-xl p-2",
                    accountTone[preference.icon === Sparkles ? "rose" : preference.icon === Bell ? "blue" : preference.icon === Mail ? "violet" : "blue"],
                  )}
                >
                  <preference.icon className="size-4 text-white" />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-medium text-ink">
                    {t(preference.titleKey)}
                  </p>
                  <p className="truncate text-[12px] text-ink-muted">
                    {t(preference.bodyKey)}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => toggle(preference)}
                role="switch"
                aria-checked={preference.enabled}
                className={cn(
                  "shrink-0 relative h-6 w-11 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
                  preference.enabled
                    ? "bg-[linear-gradient(135deg,#4b71fa,#5a43ad)]"
                    : "bg-line",
                )}
              >
                <span
                  className={cn(
                    "absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
                    preference.enabled && "translate-x-full rtl:-translate-x-full",
                  )}
                />
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section
        id="accounts"
        className="rounded-[24px] border border-white bg-white/85 p-4 shadow-card backdrop-blur-sm sm:p-5"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Link2 className="size-4 text-primary" />
            <div>
              <h2 className="font-display text-[14px] font-bold tracking-tight text-ink">
                {t("settings.form.accounts")}
              </h2>
              <p className="text-[12.5px] text-ink-muted">
                {t("settings.form.accountsBody")}
              </p>
            </div>
          </div>
        </div>

        <ul className="mt-3 space-y-2">
          {accounts.map((account) => (
            <li
              key={account.id}
              className="flex items-center justify-between gap-3 rounded-2xl border border-line/80 bg-[#fbfbff] p-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className={cn("shrink-0 rounded-xl p-2", accountTone[account.tone])}>
                  {account.id === "gmail" && <Mail className="size-4 text-white" />}
                  {account.id === "calendar" && <CalendarClock className="size-4 text-white" />}
                  {account.id === "slack" && <Check className="size-4 text-white" />}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-medium text-ink">
                    {t(account.nameKey)}
                  </p>
                  <p className="truncate text-[12px] text-ink-muted">
                    {account.detailKey ? t(account.detailKey) : account.detail ?? ""}
                  </p>
                </div>
              </div>
              {canEdit ? (
                account.connected ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#dcfce7] px-2 py-0.5 text-[11px] font-bold text-[#166534]">
                    {t("settings.form.connected")}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => connectAccount(account.id)}
                    className="rounded-full bg-ink px-2.5 py-1 text-[11px] font-bold text-white transition-colors hover:bg-navy-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                  >
                    {t("settings.form.connect")}
                  </button>
                )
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
          {canEdit && (
            <button
              type="button"
              onClick={openAddMemberModal}
              className="shrink-0 flex items-center gap-1.5 rounded-xl bg-[linear-gradient(135deg,#4b71fa,#5a43ad)] px-3 py-1.5 text-[12px] font-semibold text-white transition-colors hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2"
            >
              <Plus className="size-3.5" />
              {t("settings.team.addMember")}
            </button>
          )}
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
                    <>
                      <button
                        type="button"
                        onClick={() => toggleMemberRole(member)}
                        className="text-[11px] font-semibold text-primary transition-colors hover:text-primary-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                      >
                        {isAdminUser
                          ? t("settings.team.makeMember")
                          : t("settings.team.makeAdmin")}
                      </button>
                      <button
                        type="button"
                        onClick={() => openRemoveMemberModal(member.id)}
                        className="text-[11px] font-semibold text-rose transition-colors hover:text-rose-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose/30"
                      >
                        {t("settings.team.remove")}
                      </button>
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Add Member Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4 backdrop-blur-sm"
          onClick={closeAddMemberModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-member-title"
        >
          <div
            className="w-full max-w-md rounded-[24px] border border-white bg-white/95 p-5 shadow-xl backdrop-blur-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 id="add-member-title" className="font-display text-[16px] font-bold tracking-tight text-ink">
                {t("settings.team.addTitle")}
              </h3>
              <button
                type="button"
                onClick={closeAddMemberModal}
                className="rounded-lg p-1 text-ink-muted transition-colors hover:bg-line/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                aria-label={t("common.dismiss")}
              >
                <X className="size-5" />
              </button>
            </div>
            <p className="mt-2 text-[13px] text-ink-muted">{t("settings.team.addBody")}</p>

            <form onSubmit={submitAddMember} className="mt-4 space-y-3" noValidate>
              <div>
                <label
                  htmlFor="add-name"
                  className="block text-[11px] font-bold uppercase tracking-[0.08em] text-ink-muted"
                >
                  {t("settings.team.addName")}
                </label>
                <input
                  id="add-name"
                  type="text"
                  value={addMemberForm.name}
                  onChange={(e) => setAddMemberForm((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder={t("settings.team.addNamePlaceholder")}
                  className={cn(
                    "mt-1.5 w-full rounded-xl border border-line bg-white px-3 py-2 text-[13px] font-medium text-ink transition-colors placeholder:text-ink-muted focus-visible:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
                    addMemberErrors.name && "border-urgent/60",
                  )}
                  autoFocus
                />
                {addMemberErrors.name && (
                  <span className="mt-1 block text-[11px] font-semibold text-urgent">
                    {t(addMemberErrors.name)}
                  </span>
                )}
              </div>

              <div>
                <label
                  htmlFor="add-email"
                  className="block text-[11px] font-bold uppercase tracking-[0.08em] text-ink-muted"
                >
                  {t("settings.team.addEmail")}
                </label>
                <input
                  id="add-email"
                  type="email"
                  value={addMemberForm.email}
                  onChange={(e) => setAddMemberForm((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder={t("settings.team.addEmailPlaceholder")}
                  className={cn(
                    "mt-1.5 w-full rounded-xl border border-line bg-white px-3 py-2 text-[13px] font-medium text-ink transition-colors placeholder:text-ink-muted focus-visible:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
                    addMemberErrors.email && "border-urgent/60",
                  )}
                />
                {addMemberErrors.email && (
                  <span className="mt-1 block text-[11px] font-semibold text-urgent">
                    {t(addMemberErrors.email)}
                  </span>
                )}
              </div>

              <div>
                <label
                  htmlFor="add-role"
                  className="block text-[11px] font-bold uppercase tracking-[0.08em] text-ink-muted"
                >
                  {t("settings.team.addRole")}
                </label>
                <input
                  id="add-role"
                  type="text"
                  value={addMemberForm.role}
                  onChange={(e) => setAddMemberForm((prev) => ({ ...prev, role: e.target.value }))}
                  placeholder={t("settings.team.addRolePlaceholder")}
                  className={cn(
                    "mt-1.5 w-full rounded-xl border border-line bg-white px-3 py-2 text-[13px] font-medium text-ink transition-colors placeholder:text-ink-muted focus-visible:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
                    addMemberErrors.role && "border-urgent/60",
                  )}
                />
                {addMemberErrors.role && (
                  <span className="mt-1 block text-[11px] font-semibold text-urgent">
                    {t(addMemberErrors.role)}
                  </span>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={closeAddMemberModal}
                  className="rounded-xl border border-line bg-white px-4 py-2 text-[13px] font-medium text-ink transition-colors hover:bg-line/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                >
                  {t("settings.team.addCancel")}
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[linear-gradient(135deg,#4b71fa,#5a43ad)] px-4 py-2 text-[13px] font-bold text-white transition-colors hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2"
                >
                  {t("settings.team.addSubmit")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Remove Member Modal */}
      {showRemoveModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4 backdrop-blur-sm"
          onClick={closeRemoveMemberModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="remove-member-title"
        >
          <div
            className="w-full max-w-md rounded-[24px] border border-white bg-white/95 p-5 shadow-xl backdrop-blur-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="remove-member-title" className="font-display text-[16px] font-bold tracking-tight text-ink">
              {t("settings.team.removeTitle")}
            </h3>
            <p className="mt-2 text-[13px] text-ink-muted">
              {t("settings.team.removeBody", { name: teamMembers.find((m) => m.id === showRemoveModal)?.name ?? "" })}
            </p>

            <div className="mt-5 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={closeRemoveMemberModal}
                className="rounded-xl border border-line bg-white px-4 py-2 text-[13px] font-medium text-ink transition-colors hover:bg-line/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
              >
                {t("settings.team.removeCancel")}
              </button>
              <button
                type="button"
                onClick={confirmRemoveMember}
                className="rounded-xl bg-[linear-gradient(135deg,#e0453a,#b91c1c)] px-4 py-2 text-[13px] font-bold text-white transition-colors hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose/50 focus-visible:ring-offset-2"
              >
                {t("settings.team.removeConfirm")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}