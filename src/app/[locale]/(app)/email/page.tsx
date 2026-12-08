import type { Metadata } from "next";
import { CheckCircle2, Clock3, Mail, TriangleAlert } from "lucide-react";
import { getMockData } from "@/lib/mock";
import { getDictionary } from "@/i18n";
import { resolveLocale, type LocaleParams } from "@/i18n/server";
import { PageHeader } from "@/components/shell/page-header";
import { SectionShell } from "@/components/shell/section-shell";
import { HeaderActions } from "@/components/shell/header-actions";
import { PhaseNote } from "@/components/sections/phase-note";
import { EmailInbox } from "@/components/sections/email-inbox";
import { StatTile } from "@/components/ui/stat-tile";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(resolveLocale(locale));

  return {
    title: dict["email.meta.title"],
    description: dict["email.meta.description"],
  };
}

export default async function EmailPage({ params }: LocaleParams) {
  const { locale } = await params;
  const dict = getDictionary(resolveLocale(locale));
  const data = getMockData(resolveLocale(locale));

  return (
    <SectionShell>
      <PageHeader
        eyebrow={dict["email.eyebrow"]}
        title={dict["email.title"]}
        description={dict["email.description"]}
        actions={<HeaderActions />}
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <StatTile
          icon={<Mail className="size-[18px]" />}
          label={dict["email.stats.handled"]}
          value={String(data.totalEmailsHandled)}
          hint={dict["email.stats.handledHint"]}
          tone="blue"
        />
        <StatTile
          icon={<TriangleAlert className="size-[18px]" />}
          label={dict["email.stats.urgent"]}
          value={String(data.urgentEmails.length)}
          hint={dict["email.stats.urgentHint"]}
          tone="rose"
        />
        <StatTile
          icon={<Clock3 className="size-[18px]" />}
          label={dict["email.stats.awaiting"]}
          value={String(data.unreadCount)}
          hint={dict["email.stats.awaitingHint"]}
          tone="amber"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:gap-4 xl:grid-cols-[minmax(0,1fr)_320px] xl:items-start">
        <div className="h-[540px] sm:h-[600px] xl:h-[620px]">
          <EmailInbox />
        </div>

        <div className="space-y-3 sm:space-y-4">
          <PhaseNote
            title={dict["email.phase.title"]}
            body={dict["email.phase.body"]}
            items={dict["email.phase.items"]}
          />

          <section className="rounded-[24px] border border-white bg-white/85 p-4 shadow-card backdrop-blur-sm sm:p-5">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-[#2fa873]" />
              <h2 className="font-display text-[13.5px] font-bold text-ink">
                {dict["email.triage.title"]}
              </h2>
            </div>

            <ul className="mt-3 space-y-2.5">
              {dict["email.triage.rules"].map((rule, index) => (
                <li key={rule} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md bg-[#f1f2f7] text-[10px] font-bold text-ink-soft">
                    {index + 1}
                  </span>
                  <p className="text-[11.5px] leading-relaxed text-ink-soft">
                    {rule}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </SectionShell>
  );
}