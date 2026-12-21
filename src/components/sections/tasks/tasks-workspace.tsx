"use client";

import { useMemo, useState, type ReactNode } from "react";
import { ListChecks, Plus } from "lucide-react";
import type { Task } from "@/lib/types";
import { getProjects, getTasks } from "@/lib/mock/tasks";
import {
  filterTasks,
  isOverdue,
  planCandidates,
  sortTasks,
  taskCounts,
  type TaskSort,
} from "@/lib/tasks";
import { TODAY_ISO } from "@/lib/calendar";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";
import { useToast } from "@/components/ui/toast";
import { TaskToolbar } from "./task-toolbar";
import { TaskRail } from "./task-rail";
import { QuickAdd } from "./quick-add";
import { TaskList } from "./task-list";
import { BoardView } from "./board-view";
import { TaskDetails } from "./task-details";
import {
  smartLists,
  type TaskFilter,
} from "./tasks-meta";

function emptyTask(input: {
  projectId: string;
  dueDate: string;
  title?: string;
}): Task {
  return {
    id: `tk-${Date.now()}`,
    title: input.title ?? "",
    notes: "",
    projectId: input.projectId,
    dueDate: input.dueDate,
    dueTime: null,
    priority: "normal",
    done: false,
    important: false,
    subtasks: [],
    tags: [],
    estimateMinutes: null,
    repeat: "none",
    myDay: false,
    createdAt: TODAY_ISO,
  };
}

export function TasksWorkspace({
  initialTaskId,
}: {
  initialTaskId?: string;
}) {
  const { locale, t, dict } = useI18n();
  const { toast } = useToast();

  const projects = useMemo(() => getProjects(locale), [locale]);
  const [tasks, setTasks] = useState<Task[]>(() => getTasks(locale));
  const [filter, setFilter] = useState<TaskFilter>(() => {
    if (initialTaskId) {
      const seed = getTasks(locale);
      const target = seed.find((task) => task.id === initialTaskId);
      if (target) {
        const inMyDay = filterTasks(seed, "myday").some(
          (task) => task.id === target.id,
        );
        if (!inMyDay) {
          return { type: "project", projectId: target.projectId };
        }
      }
    }
    return { type: "smart", list: "myday" };
  });
  const [sort, setSort] = useState<TaskSort>("due");
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"list" | "board">("list");
  const [selectedId, setSelectedId] = useState<string | null>(() => {
    const seed = getTasks(locale);
    if (initialTaskId && seed.some((task) => task.id === initialTaskId)) {
      return initialTaskId;
    }
    const sorted = sortTasks(filterTasks(seed, "myday"), "due");
    return sorted[0]?.id ?? null;
  });
  const [draft, setDraft] = useState<Task | null>(null);
  const [mobileOpen, setMobileOpen] = useState(() =>
    Boolean(
      initialTaskId &&
        getTasks(locale).some((task) => task.id === initialTaskId),
    ),
  );

  const projectName = useMemo(() => {
    const map = new Map(projects.map((project) => [project.id, project.name]));
    return (id: string) => map.get(id) ?? "";
  }, [projects]);

  const counts = useMemo(() => taskCounts(tasks), [tasks]);

  const projectCounts = useMemo(() => {
    const result: Record<string, number> = {};
    for (const project of projects) result[project.id] = 0;
    for (const task of tasks) {
      if (!task.done) result[task.projectId] = (result[task.projectId] ?? 0) + 1;
    }
    return result;
  }, [tasks, projects]);

  const scoped = useMemo(() => {
    if (filter.type === "smart") return filterTasks(tasks, filter.list);
    return tasks.filter((task) => task.projectId === filter.projectId);
  }, [tasks, filter]);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();

    const searched = needle
      ? scoped.filter((task) => {
          const haystack = `${task.title} ${task.notes} ${task.tags.join(" ")} ${projectName(task.projectId)}`.toLowerCase();
          return haystack.includes(needle);
        })
      : scoped;

    return sortTasks(searched, sort);
  }, [scoped, query, sort, projectName]);

  const selected = useMemo(
    () => (draft ? null : (tasks.find((task) => task.id === selectedId) ?? null)),
    [tasks, selectedId, draft],
  );

  const title =
    filter.type === "smart"
      ? t(
          smartLists.find((item) => item.id === filter.list)?.labelKey ??
            "tasks.smart.myday",
        )
      : projectName(filter.projectId);

  const queryActive = query.trim() !== "";
  const emptyKind: "default" | "search" | "completed" = queryActive
    ? "search"
    : filter.type === "smart" && filter.list === "completed"
      ? "completed"
      : "default";

  const ariaSteps = dict["tasks.aria.steps"];
  const missingSteps = selected
    ? ariaSteps.filter(
        (step) => !selected.subtasks.some((subtask) => subtask.title === step),
      )
    : [];
  const candidates = planCandidates(tasks, 3);
  const planDisabled =
    candidates.length === 0 || candidates.every((task) => task.myDay);

  function patchTask(id: string, patch: Partial<Task>) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...patch } : task)),
    );
  }

  function applyFilter(next: TaskFilter) {
    setFilter(next);
    setQuery("");
    setDraft(null);
    setMobileOpen(false);

    const nextItems = sortTasks(
      next.type === "smart"
        ? filterTasks(tasks, next.list)
        : tasks.filter((task) => task.projectId === next.projectId),
      sort,
    );
    setSelectedId(nextItems[0]?.id ?? null);
  }

  function selectTask(task: Task) {
    setDraft(null);
    setSelectedId(task.id);
    setMobileOpen(true);
  }

  function toggleDone(task: Task) {
    const nextDone = !task.done;

    patchTask(task.id, {
      done: nextDone,
      completedAt: nextDone ? TODAY_ISO : undefined,
      subtasks: nextDone
        ? task.subtasks.map((subtask) => ({ ...subtask, done: true }))
        : task.subtasks,
    });

    toast({
      title: nextDone
        ? t("tasks.toast.completedTitle")
        : t("tasks.toast.reopenedTitle"),
      description: t(
        nextDone
          ? "tasks.toast.completedBody"
          : "tasks.toast.reopenedBody",
        { title: task.title },
      ),
      tone: nextDone ? "mint" : "amber",
    });
  }

  function toggleImportant(task: Task) {
    patchTask(task.id, { important: !task.important });

    toast({
      title: task.important
        ? t("tasks.toast.unstarredTitle")
        : t("tasks.toast.starredTitle"),
      description: t(
        task.important
          ? "tasks.toast.unstarredBody"
          : "tasks.toast.starredBody",
        { title: task.title },
      ),
      tone: task.important ? "slate" : "amber",
    });
  }

  function createTask(task: Task) {
    setTasks((prev) => [...prev, task]);
    setSelectedId(task.id);
    setDraft(null);
    setMobileOpen(true);

    toast({
      title: t("tasks.toast.createdTitle"),
      description: t("tasks.toast.addedBody", {
        title: task.title,
        project: projectName(task.projectId),
      }),
      tone: "mint",
    });
  }

  function startNewTask() {
    const projectId =
      filter.type === "project" ? filter.projectId : projects[0].id;

    setDraft(
      emptyTask({
        projectId,
        dueDate: TODAY_ISO,
      }),
    );
    setSelectedId(null);
    setMobileOpen(true);
  }

  function quickAdd(input: {
    title: string;
    projectId: string;
    dueDate: string;
  }) {
    const task = {
      ...emptyTask({
        projectId: input.projectId,
        dueDate: input.dueDate,
        title: input.title,
      }),
      myDay: input.dueDate === TODAY_ISO,
    };

    createTask(task);
  }

  function saveDraft() {
    if (!draft || !draft.title.trim()) return;
    createTask({ ...draft, title: draft.title.trim() });
  }

  function deleteTask(task: Task) {
    const remaining = visible.filter((entry) => entry.id !== task.id);

    setTasks((prev) => prev.filter((entry) => entry.id !== task.id));
    setSelectedId(remaining[0]?.id ?? null);
    setDraft(null);
    setMobileOpen(false);

    toast({
      title: t("tasks.toast.deletedTitle"),
      description: t("tasks.toast.deletedBody", { title: task.title }),
      tone: "rose",
    });
  }

  function duplicateTask(task: Task) {
    const id = `tk-${Date.now()}`;
    const copy: Task = {
      ...task,
      id,
      title: `${task.title} (${t("tasks.details.copySuffix")})`,
      done: false,
      completedAt: undefined,
      myDay: false,
      createdAt: TODAY_ISO,
      subtasks: task.subtasks.map((subtask, index) => ({
        ...subtask,
        id: `${id}-s${index + 1}`,
        done: false,
      })),
    };

    setTasks((prev) => [...prev, copy]);
    setSelectedId(copy.id);
    setDraft(null);
    setMobileOpen(true);

    toast({
      title: t("tasks.toast.duplicatedTitle"),
      description: t("tasks.toast.duplicatedBody", { title: task.title }),
      tone: "violet",
    });
  }

  function planDay() {
    const ids = new Set(candidates.map((task) => task.id));

    setTasks((prev) =>
      prev.map((task) =>
        task.done ? task : { ...task, myDay: ids.has(task.id) },
      ),
    );

    toast({
      title: t("tasks.toast.planTitle"),
      description: t("tasks.toast.planBody", { count: ids.size }),
      tone: "violet",
    });
  }

  function clearOverdue() {
    const overdue = tasks.filter(isOverdue);

    setTasks((prev) =>
      prev.map((task) =>
        isOverdue(task) ? { ...task, dueDate: TODAY_ISO, myDay: true } : task,
      ),
    );

    toast({
      title: t("tasks.toast.overdueTitle"),
      description: t("tasks.toast.overdueBody", { count: overdue.length }),
      tone: "amber",
    });
  }

  function clearCompleted() {
    const done = tasks.filter((task) => task.done);

    setTasks((prev) => prev.filter((task) => !task.done));

    if (selectedId && done.some((task) => task.id === selectedId)) {
      const remaining = visible.filter((task) => !task.done);
      setSelectedId(remaining[0]?.id ?? null);
    }

    toast({
      title: t("tasks.toast.clearTitle"),
      description: t("tasks.toast.clearBody", { count: done.length }),
      tone: "mint",
    });
  }

  function breakIntoSteps() {
    if (!selected || missingSteps.length === 0) return;

    const additions = missingSteps.map((title, index) => ({
      id: `${selected.id}-aria-${Date.now()}-${index}`,
      title,
      done: false,
    }));

    patchTask(selected.id, {
      subtasks: [...selected.subtasks, ...additions],
    });

    toast({
      title: t("tasks.toast.breakTitle"),
      description: t("tasks.toast.breakBody", {
        count: additions.length,
        title: selected.title,
      }),
      tone: "violet",
    });
  }

  function renderPane(): ReactNode {
    if (draft) {
      return (
        <TaskDetails
          mode="create"
          task={draft}
          projects={projects}
          canBreak={false}
          onChange={(patch) =>
            setDraft((prev) => (prev ? { ...prev, ...patch } : prev))
          }
          onSave={saveDraft}
          onCancel={() => {
            setDraft(null);
            setSelectedId(null);
          }}
          onBack={() => {
            setDraft(null);
            setSelectedId(null);
            setMobileOpen(false);
          }}
          onToggleDone={() => undefined}
          onToggleImportant={() => undefined}
          onDelete={() => undefined}
          onDuplicate={() => undefined}
          onBreak={() => undefined}
        />
      );
    }

    if (selected) {
      return (
        <TaskDetails
          key={selected.id}
          mode="edit"
          task={selected}
          projects={projects}
          canBreak={missingSteps.length > 0}
          onChange={(patch) => patchTask(selected.id, patch)}
          onSave={() => undefined}
          onCancel={() => setMobileOpen(false)}
          onBack={() => setMobileOpen(false)}
          onToggleDone={() => toggleDone(selected)}
          onToggleImportant={() => toggleImportant(selected)}
          onDelete={() => deleteTask(selected)}
          onDuplicate={() => duplicateTask(selected)}
          onBreak={breakIntoSteps}
        />
      );
    }

    return (
      <div className="flex h-full flex-col items-center justify-center gap-2 bg-white px-6 py-12 text-center">
        <span className="flex size-11 items-center justify-center rounded-2xl bg-[#f1f3fb] text-ink-muted">
          <ListChecks className="size-5" />
        </span>
        <p className="font-display text-[13px] font-bold text-ink">
          {t("tasks.details.emptyTitle")}
        </p>
        <p className="max-w-[250px] text-[11.5px] leading-relaxed text-ink-muted">
          {t("tasks.details.emptyBody")}
        </p>
        <button
          type="button"
          onClick={startNewTask}
          className="mt-1 flex h-8 items-center gap-1.5 rounded-lg bg-primary px-3 text-[11px] font-bold text-white transition-colors hover:bg-primary-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          <Plus className="size-3.5" />
          {t("tasks.workspace.new")}
        </button>
      </div>
    );
  }

  return (
    <section className="panel flex min-h-[640px] flex-col overflow-hidden lg:min-h-0 lg:flex-1">
      <TaskToolbar
        title={title}
        count={visible.length}
        counts={counts}
        query={query}
        sort={sort}
        view={view}
        onQuery={setQuery}
        onSort={setSort}
        onView={setView}
        onNew={startNewTask}
      />

      <div className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden lg:grid-cols-[188px_minmax(0,1fr)_340px]">
        <aside className="scroll-thin hidden min-h-0 flex-col gap-2.5 overflow-y-auto border-e border-line bg-[#fbfbff] p-2.5 lg:flex">
          <TaskRail
            active={filter}
            counts={counts}
            projects={projects}
            projectCounts={projectCounts}
            ariaPlanned={planDisabled}
            canOverdue={counts.overdue > 0}
            canClear={counts.completed > 0}
            onSelectSmart={(list) => applyFilter({ type: "smart", list })}
            onSelectProject={(projectId) =>
              applyFilter({ type: "project", projectId })
            }
            onPlan={planDay}
            onOverdue={clearOverdue}
            onClear={clearCompleted}
          />
        </aside>

        <div
          className={cn(
            "flex min-h-0 min-w-0 flex-col overflow-hidden",
            mobileOpen && "hidden lg:flex",
          )}
        >
          <div className="no-scrollbar flex shrink-0 items-center gap-1 overflow-x-auto border-b border-line bg-white px-2 py-1.5 lg:hidden">
            {smartLists.map((item) => {
              const active =
                filter.type === "smart" && filter.list === item.id;
              const count = counts[item.id];

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => applyFilter({ type: "smart", list: item.id })}
                  aria-pressed={active}
                  className={cn(
                    "flex h-7 shrink-0 items-center gap-1 rounded-lg px-2 text-[10.5px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25",
                    active
                      ? "bg-[#edf1ff] text-primary"
                      : "text-ink-soft hover:bg-[#f6f7ff]",
                  )}
                >
                  {t(item.labelKey)}
                  <span
                    className={cn(
                      "rounded-full px-1 text-[9px] tabular-nums",
                      active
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

          <div className="flex shrink-0 items-center gap-1.5 border-b border-line bg-[#fbfbff] px-2 py-1.5 lg:hidden">
            <span className="text-[9px] font-bold uppercase tracking-[0.1em] text-ink-muted">
              {t("tasks.projects.title")}
            </span>
            <select
              value={filter.type === "project" ? filter.projectId : ""}
              onChange={(event) => {
                if (event.target.value === "") {
                  applyFilter({ type: "smart", list: "myday" });
                } else {
                  applyFilter({
                    type: "project",
                    projectId: event.target.value,
                  });
                }
              }}
              aria-label={t("tasks.projects.title")}
              className="h-7 min-w-0 flex-1 rounded-lg border border-line bg-white px-1.5 text-[10.5px] font-semibold text-ink-soft outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/15"
            >
              <option value="">{t("tasks.smart.myday")}</option>
              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name} ({projectCounts[project.id] ?? 0})
                </option>
              ))}
            </select>
          </div>

          <QuickAdd
            projects={projects}
            defaultProjectId={
              filter.type === "project" ? filter.projectId : projects[0].id
            }
            onAdd={quickAdd}
          />

          {view === "list" ? (
            <div className="scroll-thin min-h-0 flex-1 overflow-y-auto">
              <TaskList
                tasks={visible}
                projects={projects}
                empty={emptyKind}
                onOpen={selectTask}
                onToggleDone={toggleDone}
                onToggleImportant={toggleImportant}
                onNew={startNewTask}
                onClearSearch={() => setQuery("")}
              />
            </div>
          ) : (
            <div className="min-h-0 flex-1 overflow-hidden">
              <BoardView
                tasks={visible}
                projects={projects}
                onOpen={selectTask}
                onToggleDone={toggleDone}
                onToggleImportant={toggleImportant}
              />
            </div>
          )}
        </div>

        <div
          className={cn(
            "min-h-0 min-w-0 overflow-hidden border-line lg:border-s",
            !mobileOpen && "hidden lg:block",
          )}
        >
          {renderPane()}
        </div>
      </div>
    </section>
  );
}
