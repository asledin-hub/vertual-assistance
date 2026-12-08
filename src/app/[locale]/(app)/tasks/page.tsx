import type { Metadata } from "next";
import { CalendarCheck2, CircleCheckBig, ListChecks, Sparkles } from "lucide-react";
import { getMockData } from "@/lib/mock";
import { getDictionary } from "@/i18n";
import { resolveLocale, type LocaleParams } from "@/i18n/server";
import { PageHeader } from "@/components/shell/page-header";
import { SectionShell } from "@/components/shell/section-shell";
import { HeaderActions } from "@/components/shell/header-actions";
import { PhaseNote } from "@/components/sections/phase-note";
import { TaskBoard } from "@/components/sections/task-board";
import { StatTile } from "@/components/ui/stat-tile";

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

export default async function TasksPage({ params }: LocaleParams) {
  const { locale } = await params;
  const dict = getDictionary(resolveLocale(locale));
  const data = getMockData(resolveLocale(locale));

  const open = data.tasks.filter((task) => !task.done).length;
  const done = data.tasks.length - open;
  const suggested = data.dueSoonTasks.slice(0, 3);

  return (
    <SectionShell>
      <PageHeader
        eyebrow={dict["tasks.eyebrow"]}
        title={dict["tasks.title"]}
        description={dict["tasks.description"]}
        actions={<HeaderActions />}
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <StatTile
          icon={<ListChecks className="size-[18px]" />}
          label={dict["tasks.stats.open"]}
          value={String(open)}
          hint={dict["tasks.stats.openHint"]}
          tone="blue"
        />
        <StatTile
          icon={<CalendarCheck2 className="size-[18px]" />}
          label={dict["tasks.stats.due"]}
          value={String(data.dueSoonTasks.length)}
          hint={dict["tasks.stats.dueHint"]}
          tone="amber"
        />
        <StatTile
          icon={<CircleCheckBig className="size-[18px]" />}
          label={dict["tasks.stats.completed"]}
          value={String(done)}
          hint={dict["tasks.stats.completedHint"]}
          tone="mint"
        />
      </div>

      <TaskBoard />

      <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <section className="rounded-[24px] border border-white bg-white/85 p-4 shadow-card backdrop-blur-sm sm:p-5">
          <div className="flex items-center gap-2">
            <Sparkles className="size-4 text-[#7250e8]" />
            <h2 className="font-display text-[13.5px] font-bold text-ink">
              {dict["tasks.suggested.title"]}
            </h2>
            <span className="rounded-full bg-[#f0ebff] px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#7250e8]">
              {dict["tasks.suggested.today"]}
            </span>
          </div>

          <ol className="mt-3 space-y-2">
            {suggested.map((task, index) => (
              <li
                key={task.id}
                className="flex items-start gap-3 rounded-xl bg-[#f8f9ff] px-3 py-2.5"
              >
                <span className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-white text-[11px] font-bold text-primary shadow-[0_4px_10px_-6px_rgba(8,21,60,0.4)]">
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-[12px] font-semibold text-ink">
                    {task.title}
                  </p>
                  <p className="mt-0.5 text-[10.5px] text-ink-soft">
                    {task.project} · {task.dueLabel}
                  </p>
                </div>
                <span className="ms-auto shrink-0 text-[10px] font-semibold text-ink-muted">
                  {index === 0
                    ? dict["tasks.suggested.startHere"]
                    : dict["tasks.suggested.minutes"].replace(
                        "{count}",
                        String(20 + index * 10),
                      )}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <PhaseNote
          icon={<ListChecks className="size-4" />}
          title={dict["tasks.phase.title"]}
          body={dict["tasks.phase.body"]}
          items={dict["tasks.phase.items"]}
        />
      </div>
    </SectionShell>
  );
}