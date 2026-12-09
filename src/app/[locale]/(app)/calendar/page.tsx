import type { Metadata } from "next";
import { getDictionary } from "@/i18n";
import { resolveLocale, type LocaleParams } from "@/i18n/server";
import { PageHeader } from "@/components/shell/page-header";
import { SectionShell } from "@/components/shell/section-shell";
import { HeaderActions } from "@/components/shell/header-actions";
import { CalendarWorkspace } from "@/components/sections/calendar/calendar-workspace";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(resolveLocale(locale));

  return {
    title: dict["calendar.meta.title"],
    description: dict["calendar.meta.description"],
  };
}

export default async function CalendarPage({ params }: LocaleParams) {
  const { locale } = await params;
  const dict = getDictionary(resolveLocale(locale));

  return (
    <SectionShell className="lg:overflow-hidden">
      <PageHeader
        eyebrow={dict["calendar.eyebrow"]}
        title={dict["calendar.title"]}
        description={dict["calendar.description"]}
        actions={<HeaderActions />}
      />

      <CalendarWorkspace key={resolveLocale(locale)} />
    </SectionShell>
  );
}
