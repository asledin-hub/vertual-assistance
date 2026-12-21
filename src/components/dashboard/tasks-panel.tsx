"use client";

import { useState } from "react";
import { Check, ListChecks } from "lucide-react";
import type { Task } from "@/lib/types";
import { addDays, TODAY_ISO } from "@/lib/calendar";
import { dueShort } from "@/lib/tasks";
import { getProjects } from "@/lib/mock/tasks";
import { cn } from "@/lib/utils";
import { useFitCount } from "@/hooks/use-fit-count";
import { Panel } from "@/components/ui/panel";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { useToast } from "@/components/ui/toast";
import { useI18n } from "@/i18n/provider";
import { PanelHeader } from "./panel-header";
import { PanelFooter } from "./panel-footer";

const ROW_HEIGHT = 52;

export function TasksPanel({
  items,
  className,
}: {
  items: Task[];
  className?: string;
}) {
  const [tasks, setTasks] = useState<Task[]>(items);
  const { ref, fit } = useFitCount(tasks.length, ROW_HEIGHT);
  const { toast } = useToast();
  const { locale, t } = useI18n();

  const projectNames = new Map(
    getProjects(locale).map((project) => [project.id, project.name]),
  );
  const dueHorizon = addDays(TODAY_ISO, 2);

  const visible = tasks.slice(0, fit);
  const doneCount = tasks.filter((task) => task.done).length;
  const openCount = tasks.length - doneCount;
  const dueSoon = tasks.filter(
    (task) =>
      !task.done && task.dueDate !== "" && task.dueDate <= dueHorizon,
  ).length;
  const progress = Math.round((doneCount / tasks.length) * 100);

  function toggleTask(task: Task) {
    const nextDone = !task.done;
    setTasks((prev) =>
      prev.map((entry) =>
        entry.id === task.id ? { ...entry, done: nextDone } : entry,
      ),
    );

    toast({
      title: nextDone
        ? t("panel.tasks.completedTitle")
        : t("panel.tasks.reopenedTitle"),
      description: nextDone
        ? t("panel.tasks.completedBody", { title: task.title })
        : t("panel.tasks.reopenedBody", { title: task.title }),
      tone: nextDone ? "mint" : "amber",
    });
  }

  return (
    <Panel
      className={cn(
        "animate-fade-up overflow-hidden [animation-delay:180ms]",
        className,
      )}
    >
      <PanelHeader
        icon={<ListChecks className="size-[18px]" />}
        tone="amber"
        title={t("panel.tasks.title")}
        subtitle={t("panel.tasks.subtitle", {
          open: openCount,
          done: doneCount,
        })}
        count={dueSoon}
        countLabel={t("panel.tasks.countLabel")}
      />

      <div className="px-4 pt-2.5 sm:px-5">
        <p className="text-[11.5px] leading-relaxed text-ink-soft">
          {t("panel.tasks.description")}
        </p>

        <div
          className="mt-2 h-1 overflow-hidden rounded-full bg-line"
          role="progressbar"
          aria-label={t("panel.tasks.progressAria")}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
        >
          <div
            className="h-full rounded-full bg-[linear-gradient(90deg,#4b71fa,#40c080)] transition-[width] duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div ref={ref} className="mt-1.5 min-h-0 flex-1 overflow-hidden px-1.5">
        <ul>
          {visible.map((task) => (
            <li
              key={task.id}
              className="group flex h-[52px] items-center gap-2 rounded-xl px-2 transition-colors hover:bg-[#f6f7ff]"
            >
              <button
                type="button"
                onClick={() => toggleTask(task)}
                aria-pressed={task.done}
                aria-label={
                  task.done
                    ? t("tasks.details.reopen")
                    : t("tasks.details.complete")
                }
                title={
                  task.done
                    ? t("tasks.details.reopen")
                    : t("tasks.details.complete")
                }
                className="flex size-[18px] shrink-0 items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
              >
                <span
                  className={cn(
                    "flex size-full items-center justify-center rounded-[6px] border transition-colors",
                    task.done
                      ? "border-[#2fa873] bg-[#2fa873] text-white"
                      : "border-[#d6d9e8] bg-white group-hover:border-primary/50",
                  )}
                >
                  {task.done ? (
                    <Check className="size-3" strokeWidth={3} />
                  ) : null}
                </span>
              </button>

              <LocalizedLink
                href={`/tasks?task=${encodeURIComponent(task.id)}`}
                className="flex h-full min-w-0 flex-1 items-center gap-2.5 rounded-xl px-1 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
              >
                <span className="min-w-0 flex-1">
                  <span
                    className={cn(
                      "block truncate text-[12px] font-semibold",
                      task.done ? "text-ink-muted line-through" : "text-ink",
                    )}
                  >
                    {task.title}
                  </span>
                  <span className="mt-0.5 block truncate text-[10.5px] text-ink-soft">
                    {projectNames.get(task.projectId) ?? ""}
                    {task.dueDate ? ` · ${dueShort(task, locale)}` : ""}
                  </span>
                </span>

                {task.priority === "urgent" && !task.done ? (
                  <span
                    title={t("panel.tasks.urgent")}
                    className="size-1.5 shrink-0 rounded-full bg-[#e0453a]"
                  />
                ) : null}

                {task.priority === "high" && !task.done ? (
                  <span
                    title={t("panel.tasks.highPriority")}
                    className="size-1.5 shrink-0 rounded-full bg-[#e0a63c]"
                  />
                ) : null}
              </LocalizedLink>
            </li>
          ))}
        </ul>
      </div>

      <PanelFooter
        href="/tasks"
        label={t("panel.tasks.viewAll")}
        shown={visible.length}
        total={tasks.length}
      />
    </Panel>
  );
}
