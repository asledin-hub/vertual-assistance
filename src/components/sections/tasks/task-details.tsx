"use client";

import { useState } from "react";
import {
  Check,
  ChevronLeft,
  Copy,
  ListChecks,
  Plus,
  Repeat,
  Sparkles,
  Star,
  Trash2,
  X,
} from "lucide-react";
import type { Project, Task } from "@/lib/types";
import { isOverdue } from "@/lib/tasks";
import {
  addDays,
  formatDayShort,
  fromTimeInput,
  TODAY_ISO,
  toTimeInput,
} from "@/lib/calendar";
import { cn } from "@/lib/utils";
import { toneStyles } from "@/lib/tone";
import { useI18n } from "@/i18n/provider";
import {
  estimateText,
  estimateValues,
  priorityLabelKey,
  priorityTone,
  priorities,
  repeatLabelKey,
  repeats,
} from "./tasks-meta";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-ink-muted">
      {children}
    </p>
  );
}

export function TaskDetails({
  task,
  projects,
  mode,
  canBreak,
  onChange,
  onSave,
  onCancel,
  onBack,
  onToggleDone,
  onToggleImportant,
  onDelete,
  onDuplicate,
  onBreak,
}: {
  task: Task;
  projects: Project[];
  mode: "create" | "edit";
  canBreak: boolean;
  onChange: (patch: Partial<Task>) => void;
  onSave: () => void;
  onCancel: () => void;
  onBack: () => void;
  onToggleDone: () => void;
  onToggleImportant: () => void;
  onDelete: () => void;
  onDuplicate: () => void;
  onBreak: () => void;
}) {
  const { locale, t } = useI18n();
  const [confirming, setConfirming] = useState(false);
  const [step, setStep] = useState("");
  const [tag, setTag] = useState("");

  const overdue = isOverdue(task);
  const progress = {
    done: task.subtasks.filter((subtask) => subtask.done).length,
    total: task.subtasks.length,
  };

  function addStep() {
    const trimmed = step.trim();
    if (!trimmed) return;

    onChange({
      subtasks: [
        ...task.subtasks,
        { id: `${task.id}-s${Date.now()}`, title: trimmed, done: false },
      ],
    });
    setStep("");
  }

  function addTag() {
    const trimmed = tag.trim();
    if (!trimmed || task.tags.includes(trimmed)) return;

    onChange({ tags: [...task.tags, trimmed] });
    setTag("");
  }

  function setPreset(offset: number | null) {
    onChange({
      dueDate:
        offset === null
          ? ""
          : offset === 0
            ? TODAY_ISO
            : addDays(TODAY_ISO, offset),
    });
  }

  return (
    <div className="flex h-full min-h-0 flex-col bg-white">
      <div className="flex shrink-0 items-center gap-0.5 border-b border-line px-2 py-1.5 sm:px-3">
        <button
          type="button"
          onClick={onBack}
          aria-label={t("tasks.details.back")}
          title={t("tasks.details.back")}
          className="me-0.5 flex size-8 items-center justify-center rounded-lg text-ink-soft transition-colors hover:bg-[#f1f3fb] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
        >
          <ChevronLeft className="size-4 rtl:rotate-180" />
        </button>

        <span className="truncate text-[10px] font-bold uppercase tracking-[0.1em] text-ink-muted">
          {t("tasks.details.title")}
        </span>

        <div className="ms-auto flex items-center gap-0.5">
          {mode === "edit" ? (
            <>
              <button
                type="button"
                onClick={onToggleImportant}
                aria-pressed={task.important}
                aria-label={
                  task.important
                    ? t("tasks.details.unstar")
                    : t("tasks.details.star")
                }
                title={
                  task.important
                    ? t("tasks.details.unstar")
                    : t("tasks.details.star")
                }
                className={cn(
                  "flex size-8 items-center justify-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
                  task.important
                    ? "text-[#e0a63c] hover:bg-[#fdf4e3]"
                    : "text-ink-soft hover:bg-[#f1f3fb] hover:text-ink",
                )}
              >
                <Star
                  className={cn(
                    "size-4",
                    task.important && "fill-[#e0a63c]",
                  )}
                />
              </button>

              <button
                type="button"
                onClick={onDuplicate}
                aria-label={t("tasks.details.duplicate")}
                title={t("tasks.details.duplicate")}
                className="flex size-8 items-center justify-center rounded-lg text-ink-soft transition-colors hover:bg-[#f1f3fb] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
              >
                <Copy className="size-4" />
              </button>
            </>
          ) : null}
        </div>
      </div>

      <div className="scroll-thin min-h-0 flex-1 overflow-y-auto p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f1f3fb] px-2 py-0.5 text-[10px] font-bold text-ink-soft">
            <span
              className={cn(
                "size-1.5 rounded-full",
                toneStyles[
                  projects.find((project) => project.id === task.projectId)
                    ?.tone ?? "slate"
                ].dot,
              )}
            />
            {projects.find((project) => project.id === task.projectId)?.name ??
              t("tasks.details.noProject")}
          </span>

          {overdue ? (
            <span className="rounded-full bg-[#feeceb] px-2 py-0.5 text-[10px] font-bold text-[#e0453a]">
              {t("tasks.details.overdue")}
            </span>
          ) : null}

          {task.repeat !== "none" ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#edf1ff] px-2 py-0.5 text-[10px] font-bold text-[#3d5ff0]">
              <Repeat className="size-2.5" />
              {t(repeatLabelKey[task.repeat])}
            </span>
          ) : null}

          {task.done ? (
            <span className="rounded-full bg-[#e8f9f1] px-2 py-0.5 text-[10px] font-bold text-[#2fa873]">
              {t("tasks.group.done")}
            </span>
          ) : null}
        </div>

        <div className="mt-3 flex items-start gap-2">
          {mode === "edit" ? (
            <button
              type="button"
              onClick={onToggleDone}
              aria-pressed={task.done}
              aria-label={
                task.done
                  ? t("tasks.details.reopen")
                  : t("tasks.details.complete")
              }
              className={cn(
                "mt-1 flex size-[20px] shrink-0 items-center justify-center rounded-[6px] border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25",
                task.done
                  ? "border-[#2fa873] bg-[#2fa873] text-white"
                  : "border-[#d6d9e8] bg-white hover:border-primary/60",
              )}
            >
              {task.done ? <Check className="size-3" strokeWidth={3} /> : null}
            </button>
          ) : null}

          <input
            value={task.title}
            onChange={(event) => onChange({ title: event.target.value })}
            placeholder={t("tasks.details.titlePlaceholder")}
            aria-label={t("tasks.details.titleLabel")}
            autoFocus={mode === "create"}
            className={cn(
              "min-w-0 flex-1 border-0 bg-transparent font-display text-[18px] font-extrabold leading-tight tracking-[-0.02em] text-ink outline-none placeholder:text-ink-muted/60",
              task.done && "text-ink-muted line-through",
            )}
          />
        </div>

        <div className="mt-3.5 flex flex-col gap-3">
          <div>
            <SectionLabel>{t("tasks.date.label")}</SectionLabel>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              <input
                type="date"
                value={task.dueDate}
                onChange={(event) => onChange({ dueDate: event.target.value })}
                aria-label={t("tasks.date.label")}
                className="h-8 rounded-lg border border-line bg-white px-2 text-[11px] font-semibold text-ink-soft outline-none transition-colors focus:border-primary/40 focus:ring-2 focus:ring-primary/15"
              />
              <input
                type="time"
                value={task.dueTime === null ? "" : toTimeInput(task.dueTime)}
                onChange={(event) =>
                  onChange({ dueTime: fromTimeInput(event.target.value) })
                }
                aria-label={t("tasks.date.time")}
                className="h-8 rounded-lg border border-line bg-white px-2 text-[11px] font-semibold text-ink-soft outline-none transition-colors focus:border-primary/40 focus:ring-2 focus:ring-primary/15"
              />
            </div>

            <div className="mt-1.5 flex flex-wrap gap-1">
              <button
                type="button"
                onClick={() => setPreset(0)}
                className="rounded-md bg-[#f1f3fb] px-1.5 py-0.5 text-[9.5px] font-bold text-ink-soft transition-colors hover:bg-[#e7ebf9] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
              >
                {t("tasks.date.today")}
              </button>
              <button
                type="button"
                onClick={() => setPreset(1)}
                className="rounded-md bg-[#f1f3fb] px-1.5 py-0.5 text-[9.5px] font-bold text-ink-soft transition-colors hover:bg-[#e7ebf9] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
              >
                {t("tasks.date.tomorrow")}
              </button>
              <button
                type="button"
                onClick={() => setPreset(7)}
                className="rounded-md bg-[#f1f3fb] px-1.5 py-0.5 text-[9.5px] font-bold text-ink-soft transition-colors hover:bg-[#e7ebf9] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
              >
                {t("tasks.date.nextWeek")}
              </button>
              <button
                type="button"
                onClick={() => setPreset(null)}
                className="rounded-md bg-[#f1f3fb] px-1.5 py-0.5 text-[9.5px] font-bold text-ink-soft transition-colors hover:bg-[#e7ebf9] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
              >
                {t("tasks.date.clear")}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <label className="flex flex-col gap-1">
              <SectionLabel>{t("tasks.field.project")}</SectionLabel>
              <select
                value={task.projectId}
                onChange={(event) =>
                  onChange({ projectId: event.target.value })
                }
                aria-label={t("tasks.field.project")}
                className="h-8 rounded-lg border border-line bg-white px-1.5 text-[11px] font-semibold text-ink-soft outline-none transition-colors focus:border-primary/40 focus:ring-2 focus:ring-primary/15"
              >
                {projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <SectionLabel>{t("tasks.field.estimate")}</SectionLabel>
              <select
                value={task.estimateMinutes === null ? "" : task.estimateMinutes}
                onChange={(event) =>
                  onChange({
                    estimateMinutes:
                      event.target.value === ""
                        ? null
                        : Number(event.target.value),
                  })
                }
                aria-label={t("tasks.field.estimate")}
                className="h-8 rounded-lg border border-line bg-white px-1.5 text-[11px] font-semibold text-ink-soft outline-none transition-colors focus:border-primary/40 focus:ring-2 focus:ring-primary/15"
              >
                {estimateValues.map((value) => (
                  <option key={value ?? "none"} value={value ?? ""}>
                    {estimateText(value, t)}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div>
            <SectionLabel>{t("tasks.field.priority")}</SectionLabel>
            <div className="mt-1.5 flex gap-1">
              {priorities.map((priority) => (
                <button
                  key={priority}
                  type="button"
                  onClick={() => onChange({ priority })}
                  aria-pressed={task.priority === priority}
                  className={cn(
                    "flex-1 rounded-lg px-1.5 py-1 text-[10px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25",
                    task.priority === priority
                      ? toneStyles[priorityTone[priority]].soft
                      : "bg-[#f6f7fb] text-ink-muted hover:text-ink",
                  )}
                >
                  {t(priorityLabelKey[priority])}
                </button>
              ))}
            </div>
          </div>

          <label className="flex flex-col gap-1">
            <SectionLabel>{t("tasks.field.repeat")}</SectionLabel>
            <select
              value={task.repeat}
              onChange={(event) =>
                onChange({
                  repeat: event.target.value as Task["repeat"],
                })
              }
              aria-label={t("tasks.field.repeat")}
              className="h-8 rounded-lg border border-line bg-white px-1.5 text-[11px] font-semibold text-ink-soft outline-none transition-colors focus:border-primary/40 focus:ring-2 focus:ring-primary/15"
            >
              {repeats.map((repeat) => (
                <option key={repeat} value={repeat}>
                  {t(repeatLabelKey[repeat])}
                </option>
              ))}
            </select>
          </label>

          <div>
            <SectionLabel>{t("tasks.field.tags")}</SectionLabel>
            <div className="mt-1.5 flex flex-wrap items-center gap-1">
              {task.tags.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-0.5 rounded-full bg-[#f1f3fb] px-1.5 py-0.5 text-[9.5px] font-bold text-ink-soft"
                >
                  #{item}
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        tags: task.tags.filter((entry) => entry !== item),
                      })
                    }
                    aria-label={`${t("tasks.field.removeTag")}: ${item}`}
                    className="rounded-full p-0.5 text-ink-muted transition-colors hover:bg-white hover:text-urgent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
                  >
                    <X className="size-2.5" />
                  </button>
                </span>
              ))}

              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  addTag();
                }}
                className="flex min-w-[90px] flex-1 items-center"
              >
                <input
                  value={tag}
                  onChange={(event) => setTag(event.target.value)}
                  placeholder={t("tasks.field.tagsPlaceholder")}
                  aria-label={t("tasks.field.tagsPlaceholder")}
                  className="h-7 w-full rounded-md border border-transparent bg-[#f8f9ff] px-1.5 text-[10px] font-medium text-ink outline-none placeholder:text-ink-muted focus:border-primary/40 focus:bg-white focus:ring-2 focus:ring-primary/15"
                />
              </form>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <SectionLabel>{t("tasks.details.checklist")}</SectionLabel>
              <span className="text-[9.5px] font-bold text-ink-muted">
                {t("tasks.details.checklistProgress", {
                  done: progress.done,
                  total: progress.total,
                })}
              </span>
            </div>

            {progress.total > 0 ? (
              <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-line">
                <div
                  className="h-full rounded-full bg-[linear-gradient(90deg,#4b71fa,#40c080)] transition-[width] duration-300"
                  style={{
                    width: `${Math.round((progress.done / progress.total) * 100)}%`,
                  }}
                />
              </div>
            ) : null}

            {progress.total === 0 ? (
              <p className="mt-1.5 text-[10.5px] leading-relaxed text-ink-muted">
                {t("tasks.details.emptyChecklist")}
              </p>
            ) : (
              <ul className="mt-1.5 flex flex-col gap-0.5">
                {task.subtasks.map((subtask) => (
                  <li
                    key={subtask.id}
                    className="group flex items-center gap-2 rounded-lg px-1 py-1 hover:bg-[#f8f9ff]"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          subtasks: task.subtasks.map((entry) =>
                            entry.id === subtask.id
                              ? { ...entry, done: !entry.done }
                              : entry,
                          ),
                        })
                      }
                      aria-pressed={subtask.done}
                      aria-label={
                        subtask.done
                          ? t("tasks.details.reopen")
                          : t("tasks.details.complete")
                      }
                      className={cn(
                        "flex size-[15px] shrink-0 items-center justify-center rounded-[4px] border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25",
                        subtask.done
                          ? "border-[#2fa873] bg-[#2fa873] text-white"
                          : "border-[#d6d9e8] bg-white hover:border-primary/60",
                      )}
                    >
                      {subtask.done ? (
                        <Check className="size-2.5" strokeWidth={3} />
                      ) : null}
                    </button>

                    <span
                      className={cn(
                        "min-w-0 flex-1 text-[11px] font-medium",
                        subtask.done
                          ? "text-ink-muted line-through"
                          : "text-ink-soft",
                      )}
                    >
                      {subtask.title}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          subtasks: task.subtasks.filter(
                            (entry) => entry.id !== subtask.id,
                          ),
                        })
                      }
                      aria-label={t("tasks.details.removeStep")}
                      title={t("tasks.details.removeStep")}
                      className="flex size-6 shrink-0 items-center justify-center rounded-md text-ink-muted opacity-0 transition-colors hover:bg-[#feeceb] hover:text-urgent focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25 group-hover:opacity-100"
                    >
                      <X className="size-3" />
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <form
              onSubmit={(event) => {
                event.preventDefault();
                addStep();
              }}
              className="mt-1.5 flex items-center gap-1"
            >
              <input
                value={step}
                onChange={(event) => setStep(event.target.value)}
                placeholder={t("tasks.details.stepPlaceholder")}
                aria-label={t("tasks.details.addStep")}
                className="h-7 min-w-0 flex-1 rounded-md border border-transparent bg-[#f8f9ff] px-1.5 text-[10.5px] font-medium text-ink outline-none placeholder:text-ink-muted focus:border-primary/40 focus:bg-white focus:ring-2 focus:ring-primary/15"
              />
              <button
                type="submit"
                disabled={!step.trim()}
                aria-label={t("tasks.details.addStep")}
                title={t("tasks.details.addStep")}
                className="flex size-7 shrink-0 items-center justify-center rounded-md bg-[#f1f3fb] text-ink-soft transition-colors hover:bg-[#e7ebf9] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Plus className="size-3.5" />
              </button>
            </form>
          </div>

          <div>
            <SectionLabel>{t("tasks.details.notes")}</SectionLabel>
            <textarea
              value={task.notes}
              onChange={(event) => onChange({ notes: event.target.value })}
              placeholder={t("tasks.details.notesPlaceholder")}
              aria-label={t("tasks.details.notes")}
              rows={4}
              className="mt-1.5 w-full resize-y rounded-xl border border-line bg-white p-2 text-[11.5px] leading-relaxed text-ink-soft outline-none transition-colors placeholder:text-ink-muted focus:border-primary/40 focus:ring-2 focus:ring-primary/15"
            />
          </div>

          {mode === "edit" ? (
            <div className="rounded-2xl border border-[#e6e9ff] bg-[#f4f6ff] p-3">
              <div className="flex items-center gap-1.5">
                <Sparkles className="size-3.5 text-[#7250e8]" />
                <p className="text-[10px] font-bold uppercase tracking-[0.09em] text-[#7250e8]">
                  {t("tasks.aria.title")}
                </p>
              </div>
              <p className="mt-1.5 text-[11px] font-medium leading-relaxed text-ink-soft">
                {t("tasks.aria.breakBody")}
              </p>
              <button
                type="button"
                onClick={onBreak}
                disabled={!canBreak}
                className={cn(
                  "mt-2.5 flex h-9 w-full items-center justify-center gap-1.5 rounded-xl text-[11.5px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
                  !canBreak
                    ? "cursor-default bg-[#e8f9f1] text-[#2fa873]"
                    : "bg-primary text-white hover:bg-primary-strong",
                )}
              >
                {canBreak ? (
                  <Sparkles className="size-3.5" />
                ) : (
                  <Check className="size-3.5" />
                )}
                {canBreak ? t("tasks.aria.break") : t("tasks.aria.planned")}
              </button>
            </div>
          ) : null}

          <div className="flex flex-col gap-0.5 border-t border-line pt-2.5">
            {mode === "edit" ? (
              <p className="text-[9.5px] font-medium text-ink-muted">
                {t("tasks.details.created", {
                  date: formatDayShort(task.createdAt, locale),
                })}
              </p>
            ) : null}
            {task.completedAt ? (
              <p className="text-[9.5px] font-medium text-[#2fa873]">
                {t("tasks.details.completed", {
                  date: formatDayShort(task.completedAt, locale),
                })}
              </p>
            ) : null}
          </div>
        </div>
      </div>

      <div className="shrink-0 border-t border-line p-3">
        {mode === "create" ? (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onCancel}
              className="h-9 rounded-xl border border-line px-3 text-[11.5px] font-bold text-ink-soft transition-colors hover:bg-[#f6f7ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
            >
              {t("tasks.details.cancel")}
            </button>
            <button
              type="button"
              onClick={onSave}
              disabled={!task.title.trim()}
              className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary text-[11.5px] font-bold text-white transition-colors hover:bg-primary-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:cursor-not-allowed disabled:bg-[#c8cfea]"
            >
              <Plus className="size-3.5" />
              {t("tasks.details.addTask")}
            </button>
          </div>
        ) : confirming ? (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onDelete}
              aria-label={t("tasks.details.confirmDelete")}
              className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-xl bg-urgent text-[11.5px] font-bold text-white transition-colors hover:bg-[#c93a30] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-urgent/40"
            >
              <Trash2 className="size-3.5" />
              {t("tasks.details.confirmDelete")}
            </button>
            <button
              type="button"
              onClick={() => setConfirming(false)}
              className="h-9 rounded-xl border border-line px-3 text-[11.5px] font-bold text-ink-soft transition-colors hover:bg-[#f6f7ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
            >
              {t("tasks.details.cancel")}
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setConfirming(true)}
              aria-label={t("tasks.details.delete")}
              className="flex h-9 items-center justify-center gap-1.5 rounded-xl border border-line px-3 text-[11.5px] font-bold text-ink-soft transition-colors hover:border-urgent/30 hover:bg-[#feeceb] hover:text-urgent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-urgent/25"
            >
              <Trash2 className="size-3.5" />
              <span className="hidden sm:inline">
                {t("tasks.details.delete")}
              </span>
            </button>
            <button
              type="button"
              onClick={onToggleDone}
              className={cn(
                "flex h-9 flex-1 items-center justify-center gap-1.5 rounded-xl text-[11.5px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                task.done
                  ? "border border-[#2fa873]/35 bg-[#e8f9f1] text-[#2fa873] hover:bg-[#dcf6ea]"
                  : "bg-primary text-white hover:bg-primary-strong",
              )}
            >
              {task.done ? (
                <ListChecks className="size-3.5" />
              ) : (
                <Check className="size-3.5" />
              )}
              {task.done
                ? t("tasks.details.reopen")
                : t("tasks.details.complete")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
