import type { Metadata } from "next";
import { getMockData } from "@/lib/mock";
import { getDictionary } from "@/i18n";
import { resolveLocale } from "@/i18n/server";
import { DashboardHeader } from "@/components/shell/dashboard-header";
import { UrgentAttention } from "@/components/dashboard/urgent-attention";
import { EmailPanel } from "@/components/dashboard/email-panel";
import { SchedulePanel } from "@/components/dashboard/schedule-panel";
import { TasksPanel } from "@/components/dashboard/tasks-panel";
import { InsightsPanel } from "@/components/dashboard/insights-panel";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(resolveLocale(locale));

  return {
    title: dict["dashboard.meta.title"],
    description: dict["dashboard.meta.description"],
  };
}

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const data = getMockData(resolveLocale(locale));

  return (
    <>
      <DashboardHeader />

      <div className="scroll-thin flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto pb-1 sm:gap-4 xl:overflow-hidden">
        <div className="mb-5 w-full max-w-4xl shrink-0 xl:max-w-5xl">
          <UrgentAttention metrics={data.attentionMetrics} />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:min-h-0 xl:flex-1 xl:grid-cols-4 xl:grid-rows-[minmax(0,1fr)]">
          <EmailPanel
            items={data.getPanelEmails()}
            className="h-[390px] md:h-[420px] xl:h-auto"
          />

          <SchedulePanel
            items={data.events}
            className="h-[390px] md:h-[420px] xl:h-auto"
          />

          <TasksPanel
            items={data.getPanelTasks()}
            className="h-[390px] md:h-[420px] xl:h-auto"
          />

          <InsightsPanel className="min-h-[460px] xl:min-h-0" />
        </div>
      </div>
    </>
  );
}
