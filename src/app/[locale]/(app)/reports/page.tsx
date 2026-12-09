import type { Metadata } from "next";
import { getDictionary } from "@/i18n";
import { resolveLocale, type LocaleParams } from "@/i18n/server";
import { PageHeader } from "@/components/shell/page-header";
import { SectionShell } from "@/components/shell/section-shell";
import { HeaderActions } from "@/components/shell/header-actions";
import { ReportsWorkspace } from "@/components/sections/reports/reports-workspace";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(resolveLocale(locale));

  return {
    title: dict["reports.meta.title"],
    description: dict["reports.meta.description"],
  };
}

export default async function ReportsPage({ params }: LocaleParams) {
  const { locale } = await params;
  const dict = getDictionary(resolveLocale(locale));

  return (
    <SectionShell>
      <PageHeader
        eyebrow={dict["reports.eyebrow"]}
        title={dict["reports.title"]}
        description={dict["reports.description"]}
        actions={<HeaderActions />}
      />

      <ReportsWorkspace key={resolveLocale(locale)} />
    </SectionShell>
  );
}
