"use client";

import { useState } from "react";
import { Check, Plus, Sparkles } from "lucide-react";
import { getTasks } from "@/lib/mock/tasks";
import type { Dictionary } from "@/i18n/en";
import type { Task } from "@/lib/types";
import { cn } from "@/lib/utils";
import { toneStyles, type Tone } from "@/lib/tone";
import { useI18n } from "@/i18n/provider";
import { useToast } from "@/components/ui/toast";

type Group = {
  id: string;
  titleKey: keyof Dictionary;
  hintKey: keyof Dictionary;
  tone: Tone;
  match: (task: Task) => boolean;
};

const groups: Group[] = [
  {
    id: "today",
    titleKey: "tasks.board.today",
    hintKey: "tasks.board.todayHint",
    tone: "rose",
    match: (task) => !task.done && task.dueInDays === 0,
  },
  {
    id: "soon",
    titleKey: "tasks.board.soon",
    hintKey: "tasks.board.soonHint",
    tone: "amber",
    match: (task) => !task.done && task.dueInDays > 0 && task.dueInDays <= 2,
  },
  {
    id: "later",
    titleKey: "tasks.board.later",
    hintKey: "tasks.board.laterHint",
    tone: "blue",
    match: (task) => !task.done && task.dueInDays > 2,
  },
];

const priorityTone = {
  urgent: "rose",
  high: "amber",
  normal: "slate",
} as const;

const priorityLabelKey = {
  urgent: "tasks.priority.urgent",
  high: "tasks.priority.high",
  normal: "tasks.priority.normal",
} as const;

export function TaskBoard() {
  const { locale, t } = useI18n();
  const [items, setItems] = useState<Task[]>(() => getTasks(locale));
  const [showDone, setShowDone] = useState(false);
  const { toast } = useToast();

  const done = items.filter((task) => task.done);

  function toggle(task: Task) {
    const nextDone = !task.done;
    setItems((prev) =>
      prev.map((entry) =>
        entry.id === task.id ? { ...entry, done: nextDone } : entry,
      ),
    );

    toast({
      title: nextDone
        ? t("tasks.board.completedTitle")
        : t("tasks.board.reopenedTitle"),
      description: nextDone
        ? t("tasks.board.completedBody", { title: task.title })
        : t("tasks.board.reopenedBody", { title: task.title }),
      tone: nextDone ? "mint" : "amber",
    });
  }

  return (
    <div className="space-y-3 sm:space-y-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3 sm:gap-4">
        {groups.map((group) => {
          const groupTasks = items.filter(group.match);

          return (
            <section
              key={group.id}
              className="flex flex-col rounded-[24px] border border-white bg-white/85 p-3 shadow-card backdrop-blur-sm sm:p-4"
            >
              <div className="flex items-center justify-between gap-2 pb-2.5">
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "size-2 rounded-full",
                      toneStyles[group.tone].dot,
                    )}
                  />
                  <h2 className="font-display text-[12.5px] font-bold text-ink">
                    {t(group.titleKey)}
                  </h2>
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 text-[10px] font-bold",
                      toneStyles[group.tone].soft,
                    )}
                  >
                    {groupTasks.length}
                  </span>
                </div>
                <span className="text-[9.5px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
                  {t(group.hintKey)}
                </span>
              </div>

              {groupTasks.length === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center gap-1.5 rounded-2xl border border-dashed border-line bg-[#fafbff] px-3 py-8 text-center">
                  <Sparkles className="size-4 text-ink-muted" />
                  <p className="text-[11.5px] font-semibold text-ink-soft">
                    {t("tasks.board.emptyTitle")}
                  </p>
                  <p className="text-[10.5px] text-ink-muted">
                    {t("tasks.board.emptyBody")}
                  </p>
                </div>
              ) : (
                <ul className="space-y-1">
                  {groupTasks.map((task) => (
                    <li key={task.id}>
                      <button
                        type="button"
                        onClick={() => toggle(task)}
                        aria-pressed={task.done}
                        className="group flex w-full items-start gap-2.5 rounded-xl px-2 py-2 text-start transition-colors hover:bg-[#f7f8ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
                      >
                        <span
                          className={cn(
                            "mt-0.5 flex size-[17px] shrink-0 items-center justify-center rounded-[5px] border transition-colors",
                            task.done
                              ? "border-[#2fa873] bg-[#2fa873] text-white"
                              : "border-[#d6d9e8] bg-white group-hover:border-primary/50",
                          )}
                        >
                          {task.done ? (
                            <Check className="size-2.5" strokeWidth={3} />
                          ) : null}
                        </span>

                        <span className="min-w-0 flex-1">
                          <span
                            className={cn(
                              "block text-[12px] font-semibold leading-snug",
                              task.done
                                ? "text-ink-muted line-through"
                                : "text-ink",
                            )}
                          >
                            {task.title}
                          </span>
                          <span className="mt-1 flex flex-wrap items-center gap-1.5">
                            <span className="text-[10px] font-medium text-ink-soft">
                              {task.project}
                            </span>
                            <span className="size-0.5 rounded-full bg-ink-muted" />
                            <span className="text-[10px] font-medium text-ink-muted">
                              {task.dueLabel}
                            </span>
                            <span
                              className={cn(
                                "rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.05em]",
                                toneStyles[priorityTone[task.priority]].soft,
                              )}
                            >
                              {t(priorityLabelKey[task.priority])}
                            </span>
                          </span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>

      <section className="rounded-[24px] border border-white bg-white/85 p-3 shadow-card backdrop-blur-sm sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Check className="size-4 text-[#2fa873]" />
            <h2 className="font-display text-[12.5px] font-bold text-ink">
              {t("tasks.board.doneRecently")}
            </h2>
            <span className="rounded-full bg-[#e8f9f1] px-1.5 py-0.5 text-[10px] font-bold text-[#2fa873]">
              {done.length}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowDone((value) => !value)}
            className="rounded-lg px-2 py-1 text-[11px] font-semibold text-primary transition-colors hover:bg-[#edf1ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
          >
            {showDone
              ? t("tasks.board.hideCompleted")
              : t("tasks.board.showCompleted")}
          </button>
        </div>

        {showDone ? (
          done.length === 0 ? (
            <p className="mt-3 text-[11.5px] text-ink-muted">
              {t("tasks.board.nothingCompleted")}
            </p>
          ) : (
            <ul className="mt-2 grid gap-1 sm:grid-cols-2">
              {done.map((task) => (
                <li key={task.id}>
                  <button
                    type="button"
                    onClick={() => toggle(task)}
                    className="flex w-full items-center gap-2 rounded-xl px-2 py-2 text-start transition-colors hover:bg-[#f7f8ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
                  >
                    <span className="flex size-[17px] shrink-0 items-center justify-center rounded-[5px] border border-[#2fa873] bg-[#2fa873] text-white">
                      <Check className="size-2.5" strokeWidth={3} />
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[11.5px] font-semibold text-ink-muted line-through">
                      {task.title}
                    </span>
                    <span className="shrink-0 text-[10px] font-medium text-ink-muted">
                      {task.dueLabel}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )
        ) : (
          <p className="mt-2 flex items-center gap-1.5 text-[11px] text-ink-muted">
            <Plus className="size-3" />
            {t("tasks.board.tuckedAway", { count: done.length })}
          </p>
        )}
      </section>
    </div>
  );
}