import type { Metadata } from "next";
import { getMockData } from "@/lib/mock";
import { getDictionary } from "@/i18n";
import { resolveLocale, type LocaleParams } from "@/i18n/server";
import { PageHeader } from "@/components/shell/page-header";
import { SectionShell } from "@/components/shell/section-shell";
import { HeaderActions } from "@/components/shell/header-actions";
import { EmailWorkspace } from "@/components/sections/email/email-workspace";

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
    <SectionShell className="lg:overflow-hidden">
      <PageHeader
        eyebrow={dict["email.eyebrow"]}
        title={dict["email.title"]}
        description={dict["email.description"]}
        actions={<HeaderActions />}
      />

      <EmailWorkspace
        key={resolveLocale(locale)}
        totalHandled={data.totalEmailsHandled}
      />
    </SectionShell>
  );
}
