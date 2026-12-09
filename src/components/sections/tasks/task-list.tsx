"use client";

import { Inbox, Plus, SearchX } from "lucide-react";
import type { Project, Task } from "@/lib/types";
import { groupTasks, type TaskBucket } from "@/lib/tasks";
import { toneStyles, type Tone } from "@/lib/tone";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";
import { TaskRow } from "./task-row";
import { groupLabelKey } from "./tasks-meta";

const bucketTone: Record<TaskBucket, Tone> = {
  overdue: "rose",
  today: "blue",
  tomorrow: "amber",
  upcoming: "slate",
  none: "slate",
  done: "mint",
};

export type TaskEmptyKind = "default" | "search" | "completed";

export function TaskList({
  tasks,
  projects,
  empty,
  onOpen,
  onToggleDone,
  onToggleImportant,
  onNew,
  onClearSearch,
}: {
  tasks: Task[];
  projects: Project[];
  empty: TaskEmptyKind;
  onOpen: (task: Task) => void;
  onToggleDone: (task: Task) => void;
  onToggleImportant: (task: Task) => void;
  onNew: () => void;
  onClearSearch: () => void;
}) {
  const { t } = useI18n();
  const groups = groupTasks(tasks);
  const projectById = new Map(
    projects.map((project) => [project.id, project]),
  );

  if (tasks.length === 0) {
    const Icon =
      empty === "search" ? SearchX : empty === "completed" ? Inbox : Inbox;

    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-2 px-6 py-12 text-center">
        <span className="flex size-11 items-center justify-center rounded-2xl bg-[#f1f3fb] text-ink-muted">
          <Icon className="size-5" />
        </span>
        <p className="font-display text-[13px] font-bold text-ink">
          {t(
            empty === "search"
              ? "tasks.empty.searchTitle"
              : empty === "completed"
                ? "tasks.empty.completedTitle"
                : "tasks.empty.title",
          )}
        </p>
        <p className="max-w-[260px] text-[11.5px] leading-relaxed text-ink-muted">
          {t(
            empty === "search"
              ? "tasks.empty.searchBody"
              : empty === "completed"
                ? "tasks.empty.completedBody"
                : "tasks.empty.body",
          )}
        </p>

        {empty === "search" ? (
          <button
            type="button"
            onClick={onClearSearch}
            className="mt-1 h-8 rounded-lg border border-line bg-white px-3 text-[11px] font-bold text-ink-soft transition-colors hover:border-primary/30 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
          >
            {t("tasks.empty.searchAction")}
          </button>
        ) : empty === "default" ? (
          <button
            type="button"
            onClick={onNew}
            className="mt-1 flex h-8 items-center gap-1.5 rounded-lg bg-primary px-3 text-[11px] font-bold text-white transition-colors hover:bg-primary-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            <Plus className="size-3.5" />
            {t("tasks.empty.action")}
          </button>
        ) : null}
      </div>
    );
  }

  return (
    <div className="space-y-3 px-1.5 py-2.5 sm:px-2.5">
      {groups.map((group) => (
        <section key={group.bucket}>
          <div className="flex items-center gap-1.5 px-1.5 pb-1">
            <span
              className={cn(
                "size-1.5 rounded-full",
                toneStyles[bucketTone[group.bucket]].dot,
              )}
            />
            <h3 className="text-[10px] font-bold uppercase tracking-[0.1em] text-ink-muted">
              {t(groupLabelKey[group.bucket])}
            </h3>
            <span className="rounded-full bg-[#f1f3fb] px-1.5 py-0.5 text-[9px] font-bold text-ink-soft">
              {group.tasks.length}
            </span>
            <span className="ms-1 h-px flex-1 bg-line" />
          </div>

          <div className="space-y-0.5">
            {group.tasks.map((task) => (
              <TaskRow
                key={task.id}
                task={task}
                project={projectById.get(task.projectId)}
                onOpen={onOpen}
                onToggleDone={onToggleDone}
                onToggleImportant={onToggleImportant}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
