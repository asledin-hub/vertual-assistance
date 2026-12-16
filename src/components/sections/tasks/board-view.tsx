"use client";

import { Check, ListChecks, Star } from "lucide-react";
import type { Dictionary } from "@/i18n/en";
import type { Project, Task } from "@/lib/types";
import { isOverdue, subtaskProgress, taskBucket } from "@/lib/tasks";
import { toneStyles, type Tone } from "@/lib/tone";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";
import { dueText, priorityLabelKey, priorityTone } from "./tasks-meta";

type ColumnId = "today" | "soon" | "later" | "done";

const columns: { id: ColumnId; labelKey: keyof Dictionary; tone: Tone }[] = [
  { id: "today", labelKey: "tasks.board.today", tone: "blue" },
  { id: "soon", labelKey: "tasks.board.soon", tone: "amber" },
  { id: "later", labelKey: "tasks.board.later", tone: "slate" },
  { id: "done", labelKey: "tasks.board.done", tone: "mint" },
];

function columnFor(task: Task): ColumnId {
  const bucket = taskBucket(task);
  if (bucket === "done") return "done";
  if (bucket === "overdue" || bucket === "today") return "today";
  if (bucket === "tomorrow") return "soon";
  return "later";
}

export function BoardView({
  tasks,
  projects,
  onOpen,
  onToggleDone,
  onToggleImportant,
}: {
  tasks: Task[];
  projects: Project[];
  onOpen: (task: Task) => void;
  onToggleDone: (task: Task) => void;
  onToggleImportant: (task: Task) => void;
}) {
  const { locale, t } = useI18n();
  const projectById = new Map(
    projects.map((project) => [project.id, project]),
  );

  return (
    <div className="scroll-thin h-full min-h-0 overflow-auto p-2.5 sm:p-3">
      <div className="flex min-h-full w-max min-w-full items-start gap-2.5">
        {columns.map((column) => {
          const items = tasks.filter((task) => columnFor(task) === column.id);

          return (
            <section
              key={column.id}
              className="flex min-h-[160px] w-[244px] shrink-0 flex-col self-stretch rounded-2xl border border-line bg-[#fbfbff] p-2"
            >
              <div className="flex items-center gap-1.5 px-1 pb-2">
                <span
                  className={cn(
                    "size-1.5 rounded-full",
                    toneStyles[column.tone].dot,
                  )}
                />
                <h3 className="text-[10px] font-bold uppercase tracking-[0.09em] text-ink-soft">
                  {t(column.labelKey)}
                </h3>
                <span className="rounded-full bg-white px-1.5 py-0.5 text-[9px] font-bold text-ink-muted">
                  {items.length}
                </span>
              </div>

              <div className="flex flex-col gap-1.5">
                {items.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-line bg-white/60 px-2 py-4 text-center text-[10px] font-medium text-ink-muted">
                    {t("tasks.board.empty")}
                  </p>
                ) : (
                  items.map((task) => {
                    const project = projectById.get(task.projectId);
                    const progress = subtaskProgress(task);
                    const overdue = isOverdue(task);

                    return (
                      <article
                        key={task.id}
                        className="rounded-xl border border-line bg-white p-2 shadow-[0_8px_20px_-18px_rgba(8,21,60,0.55)]"
                      >
                        <div className="flex items-start gap-1.5">
                          <button
                            type="button"
                            onClick={() => onToggleDone(task)}
                            aria-pressed={task.done}
                            aria-label={
                              task.done
                                ? t("tasks.details.reopen")
                                : t("tasks.details.complete")
                            }
                            className={cn(
                              "mt-0.5 flex size-[16px] shrink-0 items-center justify-center rounded-[5px] border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25",
                              task.done
                                ? "border-[#2fa873] bg-[#2fa873] text-white"
                                : "border-[#d6d9e8] bg-white hover:border-primary/60",
                            )}
                          >
                            {task.done ? (
                              <Check className="size-2.5" strokeWidth={3} />
                            ) : null}
                          </button>

                          <button
                            type="button"
                            onClick={() => onOpen(task)}
                            className="min-w-0 flex-1 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
                          >
                            <span
                              className={cn(
                                "block text-[11.5px] font-semibold leading-snug",
                                task.done
                                  ? "text-ink-muted line-through"
                                  : "text-ink",
                              )}
                            >
                              {task.title}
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
                            className={cn(
                              "flex size-6 shrink-0 items-center justify-center rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25",
                              task.important
                                ? "text-[#e0a63c]"
                                : "text-ink-muted/50 hover:text-[#e0a63c]",
                            )}
                          >
                            <Star
                              className={cn(
                                "size-3",
                                task.important && "fill-[#e0a63c]",
                              )}
                            />
                          </button>
                        </div>

                        <div className="mt-1.5 flex flex-wrap items-center gap-1 ps-[22px]">
                          {project ? (
                            <span className="inline-flex items-center gap-1 text-[9.5px] font-medium text-ink-soft">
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
                            <span
                              className={cn(
                                "text-[9.5px] font-medium",
                                overdue ? "text-[#e0453a]" : "text-ink-muted",
                              )}
                            >
                              {dueText(task, locale, t)}
                            </span>
                          ) : null}

                          {progress.total > 0 ? (
                            <span className="inline-flex items-center gap-0.5 rounded-full bg-[#f1f3fb] px-1 py-0.5 text-[8.5px] font-bold text-ink-soft">
                              <ListChecks className="size-2" />
                              {progress.done}/{progress.total}
                            </span>
                          ) : null}

                          <span
                            className={cn(
                              "ms-auto rounded-full px-1 py-0.5 text-[8px] font-bold uppercase tracking-[0.04em]",
                              toneStyles[priorityTone[task.priority]].soft,
                            )}
                          >
                            {t(priorityLabelKey[task.priority])}
                          </span>
                        </div>
                      </article>
                    );
                  })
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
