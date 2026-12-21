"use client";

import {
  CalendarDays,
  CalendarRange,
  CheckCircle2,
  CheckCheck,
  Layers,
  ListTodo,
  Sparkles,
  Star,
  Sun,
  TriangleAlert,
} from "lucide-react";
import type { Project } from "@/lib/types";
import type { TaskCounts, TaskSmartList } from "@/lib/tasks";
import { toneStyles } from "@/lib/tone";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";
import { smartLists, type TaskFilter } from "./tasks-meta";

const smartIcons: Record<TaskSmartList, typeof Sun> = {
  all: Layers,
  myday: Sun,
  today: CalendarDays,
  week: CalendarRange,
  overdue: TriangleAlert,
  important: Star,
  open: ListTodo,
  completed: CheckCheck,
};

export function TaskRail({
  active,
  counts,
  projects,
  projectCounts,
  ariaPlanned,
  canOverdue,
  canClear,
  onSelectSmart,
  onSelectProject,
  onPlan,
  onOverdue,
  onClear,
}: {
  active: TaskFilter;
  counts: TaskCounts;
  projects: Project[];
  projectCounts: Record<string, number>;
  ariaPlanned: boolean;
  canOverdue: boolean;
  canClear: boolean;
  onSelectSmart: (list: TaskSmartList) => void;
  onSelectProject: (projectId: string) => void;
  onPlan: () => void;
  onOverdue: () => void;
  onClear: () => void;
}) {
  const { t } = useI18n();

  return (
    <>
      <section className="rounded-2xl border border-line bg-white p-2.5">
        <p className="px-1 text-[9.5px] font-bold uppercase tracking-[0.12em] text-ink-muted">
          {t("tasks.smart.title")}
        </p>

        <div className="mt-1.5 flex flex-col gap-0.5">
          {smartLists.map((item) => {
            const Icon = smartIcons[item.id];
            const selected =
              active.type === "smart" && active.list === item.id;
            const count = counts[item.id];

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSmart(item.id)}
                aria-pressed={selected}
                title={t(item.hintKey)}
                className={cn(
                  "flex h-8 items-center gap-2 rounded-lg px-2 text-[11.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25",
                  selected
                    ? "bg-[#edf1ff] text-primary"
                    : "text-ink-soft hover:bg-[#f6f7ff] hover:text-ink",
                )}
              >
                <Icon
                  className={cn(
                    "size-3.5",
                    selected ? "text-primary" : "text-ink-muted",
                  )}
                />
                <span className="flex-1 text-start">{t(item.labelKey)}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[9.5px] font-bold tabular-nums",
                    selected
                      ? "bg-white text-primary"
                      : "bg-[#f1f3fb] text-ink-muted",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-line bg-white p-2.5">
        <p className="px-1 text-[9.5px] font-bold uppercase tracking-[0.12em] text-ink-muted">
          {t("tasks.projects.title")}
        </p>

        <div className="mt-1.5 flex flex-col gap-0.5">
          {projects.map((project) => {
            const selected =
              active.type === "project" && active.projectId === project.id;

            return (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project.id)}
                aria-pressed={selected}
                className={cn(
                  "flex h-8 items-center gap-2 rounded-lg px-2 text-[11.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25",
                  selected
                    ? "bg-[#f6f7ff] text-ink"
                    : "text-ink-soft hover:bg-[#f6f7ff] hover:text-ink",
                )}
              >
                <span
                  className={cn(
                    "size-2 rounded-full",
                    toneStyles[project.tone].dot,
                  )}
                />
                <span className="flex-1 truncate text-start">
                  {project.name}
                </span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[9.5px] font-bold tabular-nums",
                    selected
                      ? "bg-white text-ink-soft"
                      : "bg-[#f1f3fb] text-ink-muted",
                  )}
                >
                  {projectCounts[project.id] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-[#e6e9ff] bg-[#f4f6ff] p-2.5">
        <div className="flex items-center gap-1.5">
          <Sparkles className="size-3.5 text-[#7250e8]" />
          <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#7250e8]">
            {t("tasks.aria.title")}
          </p>
        </div>

        <p className="mt-1.5 text-[10.5px] font-medium leading-relaxed text-ink-soft">
          {t("tasks.aria.railBody")}
        </p>

        <div className="mt-2 flex flex-col gap-1">
          <button
            type="button"
            onClick={onPlan}
            disabled={ariaPlanned}
            className={cn(
              "flex h-8 w-full items-center justify-center gap-1.5 rounded-lg text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
              ariaPlanned
                ? "cursor-default bg-[#e8f9f1] text-[#2fa873]"
                : "bg-primary text-white hover:bg-primary-strong",
            )}
          >
            {ariaPlanned ? (
              <CheckCircle2 className="size-3.5" />
            ) : (
              <Sun className="size-3.5" />
            )}
            {ariaPlanned ? t("tasks.aria.planned") : t("tasks.aria.plan")}
          </button>

          <button
            type="button"
            onClick={onOverdue}
            disabled={!canOverdue}
            className="flex h-8 w-full items-center justify-center gap-1.5 rounded-lg border border-line bg-white text-[11px] font-bold text-ink-soft transition-colors hover:border-primary/30 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25 disabled:cursor-default disabled:opacity-45 disabled:hover:border-line disabled:hover:text-ink-soft"
          >
            <TriangleAlert className="size-3.5" />
            {t("tasks.aria.overdue")}
          </button>

          <button
            type="button"
            onClick={onClear}
            disabled={!canClear}
            className="flex h-8 w-full items-center justify-center gap-1.5 rounded-lg border border-line bg-white text-[11px] font-bold text-ink-soft transition-colors hover:border-primary/30 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25 disabled:cursor-default disabled:opacity-45 disabled:hover:border-line disabled:hover:text-ink-soft"
          >
            <CheckCheck className="size-3.5" />
            {t("tasks.aria.clear")}
          </button>
        </div>
      </section>
    </>
  );
}
