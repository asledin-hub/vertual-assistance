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

export default async function EmailPage({
  params,
  searchParams,
}: LocaleParams & {
  searchParams: Promise<{ email?: string | string[] }>;
}) {
  const { locale } = await params;
  const { email } = await searchParams;
  const resolvedLocale = resolveLocale(locale);
  const initialEmailId = typeof email === "string" ? email : undefined;
  const dict = getDictionary(resolvedLocale);
  const data = getMockData(resolvedLocale);

  return (
    <SectionShell className="lg:overflow-hidden">
      <PageHeader
        eyebrow={dict["email.eyebrow"]}
        title={dict["email.title"]}
        description={dict["email.description"]}
        actions={<HeaderActions />}
      />

      <EmailWorkspace
        key={`${resolvedLocale}:${initialEmailId ?? ""}`}
        totalHandled={data.totalEmailsHandled}
        initialEmailId={initialEmailId}
      />
    </SectionShell>
  );
}
