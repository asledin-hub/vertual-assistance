import type { Task, TaskPriority } from "./types";
import { addDays, formatDayShort, formatTime, TODAY_ISO } from "./calendar";

/**
 * Date and grouping helpers for the tasks page. Dates are ISO `YYYY-MM-DD`
 * strings in the same demo timezone used by the calendar.
 */

export type TaskSmartList =
  | "all"
  | "myday"
  | "today"
  | "week"
  | "overdue"
  | "important"
  | "open"
  | "completed";

export type TaskSort = "due" | "priority" | "created" | "alpha";

export type TaskBucket = "overdue" | "today" | "tomorrow" | "upcoming" | "none" | "done";

export const priorityWeight: Record<TaskPriority, number> = {
  urgent: 0,
  high: 1,
  normal: 2,
};

export const bucketOrder: TaskBucket[] = [
  "overdue",
  "today",
  "tomorrow",
  "upcoming",
  "none",
  "done",
];

export function isOverdue(task: Task): boolean {
  return !task.done && task.dueDate !== "" && task.dueDate < TODAY_ISO;
}

export function isDueToday(task: Task): boolean {
  return !task.done && task.dueDate === TODAY_ISO;
}

export function isDueThisWeek(task: Task): boolean {
  return (
    !task.done &&
    task.dueDate !== "" &&
    task.dueDate >= TODAY_ISO &&
    task.dueDate <= addDays(TODAY_ISO, 6)
  );
}

export function taskBucket(task: Task): TaskBucket {
  if (task.done) return "done";
  if (task.dueDate === "") return "none";
  if (task.dueDate < TODAY_ISO) return "overdue";
  if (task.dueDate === TODAY_ISO) return "today";
  if (task.dueDate === addDays(TODAY_ISO, 1)) return "tomorrow";
  return "upcoming";
}

/** Localized short due label, e.g. "Dec 9 · 6:30 PM". */
export function dueShort(task: Task, locale: string): string {
  if (task.dueDate === "") return "";
  const date = formatDayShort(task.dueDate, locale);
  const time = task.dueTime === null ? "" : ` · ${formatTime(task.dueTime, locale)}`;
  return `${date}${time}`;
}

export function subtaskProgress(task: Task): { done: number; total: number } {
  return {
    done: task.subtasks.filter((subtask) => subtask.done).length,
    total: task.subtasks.length,
  };
}

export function filterTasks(tasks: Task[], list: TaskSmartList): Task[] {
  switch (list) {
    case "all":
      return tasks;
    case "myday":
      return tasks.filter((task) => !task.done && task.myDay);
    case "today":
      return tasks.filter(isDueToday);
    case "week":
      return tasks.filter(isDueThisWeek);
    case "overdue":
      return tasks.filter(isOverdue);
    case "important":
      return tasks.filter((task) => !task.done && task.important);
    case "completed":
      return tasks.filter((task) => task.done);
    case "open":
    default:
      return tasks.filter((task) => !task.done);
  }
}

function dueSortKey(task: Task): string {
  if (task.dueDate === "") return "9999-99-99";
  const time = task.dueTime === null ? "99:99" : String(task.dueTime).padStart(4, "0");
  return `${task.dueDate}T${time}`;
}

export function sortTasks(tasks: Task[], sort: TaskSort): Task[] {
  const sorted = [...tasks];

  sorted.sort((a, b) => {
    if (a.done !== b.done) return Number(a.done) - Number(b.done);

    if (sort === "priority") {
      const priority = priorityWeight[a.priority] - priorityWeight[b.priority];
      if (priority !== 0) return priority;
      return dueSortKey(a).localeCompare(dueSortKey(b));
    }

    if (sort === "created") {
      return b.createdAt.localeCompare(a.createdAt);
    }

    if (sort === "alpha") {
      return a.title.localeCompare(b.title);
    }

    return dueSortKey(a).localeCompare(dueSortKey(b));
  });

  return sorted;
}

export interface TaskGroups {
  bucket: TaskBucket;
  tasks: Task[];
}

export function groupTasks(tasks: Task[]): TaskGroups[] {
  const groups = new Map<TaskBucket, Task[]>();

  for (const task of tasks) {
    const bucket = taskBucket(task);
    const list = groups.get(bucket) ?? [];
    list.push(task);
    groups.set(bucket, list);
  }

  return bucketOrder
    .filter((bucket) => (groups.get(bucket)?.length ?? 0) > 0)
    .map((bucket) => ({ bucket, tasks: groups.get(bucket) ?? [] }));
}

export interface TaskCounts {
  all: number;
  open: number;
  today: number;
  week: number;
  overdue: number;
  important: number;
  myday: number;
  completed: number;
}

export function taskCounts(tasks: Task[]): TaskCounts {
  return {
    all: tasks.length,
    open: tasks.filter((task) => !task.done).length,
    today: tasks.filter(isDueToday).length,
    week: tasks.filter(isDueThisWeek).length,
    overdue: tasks.filter(isOverdue).length,
    important: tasks.filter((task) => !task.done && task.important).length,
    myday: tasks.filter((task) => !task.done && task.myDay).length,
    completed: tasks.filter((task) => task.done).length,
  };
}

/** Top tasks for Aria's daily plan: overdue first, then urgency, then due time. */
export function planCandidates(tasks: Task[], limit = 3): Task[] {
  return [...tasks]
    .filter((task) => !task.done)
    .sort((a, b) => {
      const overdue = Number(isOverdue(b)) - Number(isOverdue(a));
      if (overdue !== 0) return overdue;
      const priority = priorityWeight[a.priority] - priorityWeight[b.priority];
      if (priority !== 0) return priority;
      return dueSortKey(a).localeCompare(dueSortKey(b));
    })
    .slice(0, limit);
}
