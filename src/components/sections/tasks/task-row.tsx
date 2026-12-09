"use client";

import { Check, ListChecks, Star } from "lucide-react";
import type { Project, Task } from "@/lib/types";
import { isOverdue, subtaskProgress } from "@/lib/tasks";
import { toneStyles } from "@/lib/tone";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";
import {
  dueText,
  priorityLabelKey,
  priorityTone,
} from "./tasks-meta";

export function TaskRow({
  task,
  project,
  onOpen,
  onToggleDone,
  onToggleImportant,
}: {
  task: Task;
  project?: Project;
  onOpen: (task: Task) => void;
  onToggleDone: (task: Task) => void;
  onToggleImportant: (task: Task) => void;
}) {
  const { locale, t } = useI18n();
  const progress = subtaskProgress(task);
  const overdue = isOverdue(task);

  return (
    <div className="group flex items-start gap-2 rounded-xl px-1.5 py-1.5 transition-colors hover:bg-[#f7f8ff] sm:px-2">
      <button
        type="button"
        onClick={() => onToggleDone(task)}
        aria-pressed={task.done}
        aria-label={
          task.done
            ? t("tasks.details.reopen")
            : t("tasks.details.complete")
        }
        title={
          task.done ? t("tasks.details.reopen") : t("tasks.details.complete")
        }
        className={cn(
          "mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded-[6px] border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25",
          task.done
            ? "border-[#2fa873] bg-[#2fa873] text-white"
            : "border-[#d6d9e8] bg-white hover:border-primary/60",
        )}
      >
        {task.done ? <Check className="size-3" strokeWidth={3} /> : null}
      </button>

      <button
        type="button"
        onClick={() => onOpen(task)}
        className="min-w-0 flex-1 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
      >
        <span
          className={cn(
            "block truncate text-[12px] font-semibold leading-snug",
            task.done ? "text-ink-muted line-through" : "text-ink",
          )}
        >
          {task.title}
        </span>

        <span className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-1">
          {project ? (
            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-ink-soft">
              <span
                className={cn(
                  "size-1.5 rounded-full",
                  toneStyles[project.tone].dot,
                )}
              />
              {project.name}
            </span>
          ) : null}

          {task.dueDate ? (
            <>
              <span className="size-0.5 rounded-full bg-ink-muted" />
              <span
                className={cn(
                  "text-[10px] font-medium",
                  overdue ? "text-[#e0453a]" : "text-ink-muted",
                )}
              >
                {overdue
                  ? `${t("tasks.date.overdue")} · ${dueText(task, locale, t)}`
                  : dueText(task, locale, t)}
              </span>
            </>
          ) : null}

          {progress.total > 0 ? (
            <span className="inline-flex items-center gap-0.5 rounded-full bg-[#f1f3fb] px-1.5 py-0.5 text-[9px] font-bold text-ink-soft">
              <ListChecks className="size-2.5" />
              {progress.done}/{progress.total}
            </span>
          ) : null}

          <span
            className={cn(
              "rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.04em]",
              toneStyles[priorityTone[task.priority]].soft,
            )}
          >
            {t(priorityLabelKey[task.priority])}
          </span>
        </span>
      </button>

      <button
        type="button"
        onClick={() => onToggleImportant(task)}
        aria-pressed={task.important}
        aria-label={
          task.important
            ? t("tasks.details.unstar")
            : t("tasks.details.star")
        }
        title={
          task.important ? t("tasks.details.unstar") : t("tasks.details.star")
        }
        className={cn(
          "mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25",
          task.important
            ? "text-[#e0a63c] hover:bg-[#fdf4e3]"
            : "text-ink-muted/50 hover:bg-[#fdf4e3] hover:text-[#e0a63c] sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100",
        )}
      >
        <Star
          className={cn("size-3.5", task.important && "fill-[#e0a63c]")}
        />
      </button>
    </div>
  );
}
