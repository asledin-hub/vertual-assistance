import type { Metadata } from "next";
import { getDictionary } from "@/i18n";
import { resolveLocale, type LocaleParams } from "@/i18n/server";
import { PageHeader } from "@/components/shell/page-header";
import { SectionShell } from "@/components/shell/section-shell";
import { HeaderActions } from "@/components/shell/header-actions";
import { TasksWorkspace } from "@/components/sections/tasks/tasks-workspace";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(resolveLocale(locale));

  return {
    title: dict["tasks.meta.title"],
    description: dict["tasks.meta.description"],
  };
}

export default async function TasksPage({
  params,
  searchParams,
}: LocaleParams & {
  searchParams: Promise<{ task?: string | string[] }>;
}) {
  const { locale } = await params;
  const { task } = await searchParams;
  const resolvedLocale = resolveLocale(locale);
  const initialTaskId = typeof task === "string" ? task : undefined;
  const dict = getDictionary(resolvedLocale);

  return (
    <SectionShell className="lg:overflow-hidden">
      <PageHeader
        eyebrow={dict["tasks.eyebrow"]}
        title={dict["tasks.title"]}
        description={dict["tasks.description"]}
        actions={<HeaderActions />}
      />

      <TasksWorkspace
        key={`${resolvedLocale}:${initialTaskId ?? ""}`}
        initialTaskId={initialTaskId}
      />
    </SectionShell>
  );
}
