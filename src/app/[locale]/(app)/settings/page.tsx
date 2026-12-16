import type { Metadata } from "next";
import { Clock3, Lock, Palette, ShieldCheck } from "lucide-react";
import { getDictionary } from "@/i18n";
import { resolveLocale, type LocaleParams } from "@/i18n/server";
import { getCompany, getUser } from "@/lib/mock/user";
import { PageHeader } from "@/components/shell/page-header";
import { SectionShell } from "@/components/shell/section-shell";
import { HeaderActions } from "@/components/shell/header-actions";
import { PhaseNote } from "@/components/sections/phase-note";
import { SettingsForm } from "@/components/sections/settings-form";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(resolveLocale(locale));

  return {
    title: dict["settings.meta.title"],
    description: dict["settings.meta.description"],
  };
}

export default async function SettingsPage({ params }: LocaleParams) {
  const { locale: localeParam } = await params;
  const locale = resolveLocale(localeParam);
  const dict = getDictionary(locale);
  const company = getCompany();
  const currentUser = getUser(locale);
  const accessRoleLabel =
    currentUser.accountRole === "admin"
      ? dict["common.roleAdmin"]
      : dict["common.roleMember"];

  return (
    <SectionShell>
      <PageHeader
        eyebrow={dict["settings.eyebrow"]}
        title={dict["settings.title"]}
        description={dict["settings.description"]}
        actions={<HeaderActions />}
      />

      <div className="grid grid-cols-1 gap-3 sm:gap-4 xl:grid-cols-[minmax(0,1fr)_340px] xl:items-start">
        <SettingsForm />

        <div className="space-y-3 sm:space-y-4">
          <PhaseNote
            icon={<Lock className="size-4" />}
            title={dict["settings.phase.title"]}
            body={dict["settings.phase.body"]}
            items={dict["settings.phase.items"]}
          />

          <section className="rounded-[24px] border border-white bg-white/85 p-4 shadow-card backdrop-blur-sm sm:p-5">
            <div className="flex items-center gap-2">
              <Clock3 className="size-4 text-primary" />
              <h2 className="font-display text-[13.5px] font-bold text-ink">
                {dict["settings.quiet.title"]}
              </h2>
            </div>

            <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-soft">
              {dict["settings.quiet.body"]}
            </p>

            <div className="mt-3 flex items-center gap-2">
              <span className="flex-1 rounded-xl border border-line bg-[#f8f9ff] px-3 py-2">
                <span className="block text-[11px] font-bold uppercase tracking-[0.08em] text-ink-muted">
                  {dict["settings.quiet.from"]}
                </span>
                <span className="text-[14px] font-bold text-ink">
                  {dict["settings.quiet.fromValue"]}
                </span>
              </span>
              <span className="h-px w-3 bg-line" />
              <span className="flex-1 rounded-xl border border-line bg-[#f8f9ff] px-3 py-2">
                <span className="block text-[11px] font-bold uppercase tracking-[0.08em] text-ink-muted">
                  {dict["settings.quiet.until"]}
                </span>
                <span className="text-[14px] font-bold text-ink">
                  {dict["settings.quiet.untilValue"]}
                </span>
              </span>
            </div>
          </section>

          <section
            id="workspace"
            className="scroll-mt-24 rounded-[24px] border border-white bg-white/85 p-4 shadow-card backdrop-blur-sm sm:p-5"
          >
            <div className="flex items-center gap-2">
              <Palette className="size-4 text-[#7250e8]" />
              <h2 className="font-display text-[13.5px] font-bold text-ink">
                {dict["settings.workspace.title"]}
              </h2>
            </div>

            <dl className="mt-3 space-y-2 text-[12.5px]">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-muted">{dict["settings.workspace.company"]}</dt>
                <dd className="font-semibold text-ink">{company.name}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-muted">
                  {dict["settings.workspace.accessRole"]}
                </dt>
                <dd className="rounded-full bg-[#edf1ff] px-2 py-0.5 font-bold text-[#3d5ff0]">
                  {accessRoleLabel}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-muted">{dict["settings.workspace.plan"]}</dt>
                <dd className="font-semibold text-ink">
                  {dict["settings.workspace.planValue"]}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-muted">
                  {dict["settings.workspace.dataMode"]}
                </dt>
                <dd className="rounded-full bg-[#fdf4e3] px-2 py-0.5 font-bold text-[#b77c14]">
                  {dict["settings.workspace.dataModeValue"]}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-muted">
                  {dict["settings.workspace.lastSync"]}
                </dt>
                <dd className="font-semibold text-ink">
                  {dict["settings.workspace.lastSyncValue"]}
                </dd>
              </div>
            </dl>

            <p className="mt-3 flex items-start gap-1.5 border-t border-line pt-3 text-[12.5px] leading-relaxed text-ink-muted">
              <ShieldCheck className="mt-0.5 size-3 shrink-0 text-[#2fa873]" />
              {dict["settings.workspace.privacy"]}
            </p>
          </section>
        </div>
      </div>
    </SectionShell>
  );
}