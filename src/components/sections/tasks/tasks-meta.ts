import type { Dictionary } from "@/i18n/en";
import type { Tone } from "@/lib/tone";
import type { Task, TaskPriority, TaskRepeat } from "@/lib/types";
import type { TaskBucket, TaskSmartList, TaskSort } from "@/lib/tasks";
import { addDays, formatDayShort, formatTime, TODAY_ISO } from "@/lib/calendar";

export type TaskFilter =
  | { type: "smart"; list: TaskSmartList }
  | { type: "project"; projectId: string };

export const smartLists: {
  id: TaskSmartList;
  labelKey: keyof Dictionary;
  hintKey: keyof Dictionary;
  tone: Tone;
}[] = [
  {
    id: "all",
    labelKey: "tasks.smart.all",
    hintKey: "tasks.smart.allHint",
    tone: "blue",
  },
  {
    id: "myday",
    labelKey: "tasks.smart.myday",
    hintKey: "tasks.smart.mydayHint",
    tone: "violet",
  },
  {
    id: "today",
    labelKey: "tasks.smart.today",
    hintKey: "tasks.smart.todayHint",
    tone: "blue",
  },
  {
    id: "overdue",
    labelKey: "tasks.smart.overdue",
    hintKey: "tasks.smart.overdueHint",
    tone: "rose",
  },
  {
    id: "week",
    labelKey: "tasks.smart.week",
    hintKey: "tasks.smart.weekHint",
    tone: "amber",
  },
  {
    id: "important",
    labelKey: "tasks.smart.important",
    hintKey: "tasks.smart.importantHint",
    tone: "amber",
  },
  {
    id: "open",
    labelKey: "tasks.smart.open",
    hintKey: "tasks.smart.openHint",
    tone: "slate",
  },
  {
    id: "completed",
    labelKey: "tasks.smart.completed",
    hintKey: "tasks.smart.completedHint",
    tone: "mint",
  },
];

export const sortOptions: { id: TaskSort; labelKey: keyof Dictionary }[] = [
  { id: "due", labelKey: "tasks.sort.due" },
  { id: "priority", labelKey: "tasks.sort.priority" },
  { id: "created", labelKey: "tasks.sort.created" },
  { id: "alpha", labelKey: "tasks.sort.alpha" },
];

export const priorityTone: Record<TaskPriority, Tone> = {
  urgent: "rose",
  high: "amber",
  normal: "slate",
};

export const priorityLabelKey: Record<TaskPriority, keyof Dictionary> = {
  urgent: "tasks.priority.urgent",
  high: "tasks.priority.high",
  normal: "tasks.priority.normal",
};

export const priorities: TaskPriority[] = ["urgent", "high", "normal"];

export const repeatLabelKey: Record<TaskRepeat, keyof Dictionary> = {
  none: "tasks.repeat.none",
  daily: "tasks.repeat.daily",
  weekly: "tasks.repeat.weekly",
  monthly: "tasks.repeat.monthly",
};

export const repeats: TaskRepeat[] = ["none", "daily", "weekly", "monthly"];

export const estimateValues: (number | null)[] = [
  null,
  15,
  30,
  45,
  60,
  90,
  120,
  180,
];

export const groupLabelKey: Record<TaskBucket, keyof Dictionary> = {
  overdue: "tasks.group.overdue",
  today: "tasks.group.today",
  tomorrow: "tasks.group.tomorrow",
  upcoming: "tasks.group.upcoming",
  none: "tasks.group.none",
  done: "tasks.group.done",
};

export function dueText(
  task: Task,
  locale: string,
  t: (key: keyof Dictionary) => string,
): string {
  if (task.dueDate === "") return t("tasks.date.none");

  const base =
    task.dueDate === TODAY_ISO
      ? t("tasks.date.today")
      : task.dueDate === addDays(TODAY_ISO, 1)
        ? t("tasks.date.tomorrow")
        : formatDayShort(task.dueDate, locale);

  const time =
    task.dueTime === null ? "" : ` · ${formatTime(task.dueTime, locale)}`;

  return `${base}${time}`;
}

export function estimateText(
  minutes: number | null,
  t: (key: keyof Dictionary, vars?: Record<string, string | number>) => string,
): string {
  if (minutes === null || minutes <= 0) return t("tasks.estimate.none");
  if (minutes < 60) return t("tasks.estimate.minutes", { count: minutes });

  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;

  if (rest === 0) return t("tasks.estimate.hours", { count: hours });

  return t("tasks.estimate.hoursMinutes", { hours, minutes: rest });
}
