"use client";

import {
  CalendarClock,
  Columns3,
  ListChecks,
  ListTodo,
  Plus,
  Search,
  TriangleAlert,
  X,
} from "lucide-react";
import type { TaskCounts, TaskSort } from "@/lib/tasks";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";
import { sortOptions } from "./tasks-meta";

export function TaskToolbar({
  title,
  count,
  counts,
  query,
  sort,
  view,
  onQuery,
  onSort,
  onView,
  onNew,
}: {
  title: string;
  count: number;
  counts: TaskCounts;
  query: string;
  sort: TaskSort;
  view: "list" | "board";
  onQuery: (value: string) => void;
  onSort: (sort: TaskSort) => void;
  onView: (view: "list" | "board") => void;
  onNew: () => void;
}) {
  const { t } = useI18n();

  return (
    <div className="shrink-0 border-b border-line bg-white">
      <div className="flex flex-wrap items-center gap-2 px-3 py-2.5 sm:px-4">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#f0ebff] text-[#7250e8]">
          <ListChecks className="size-4" />
        </span>

        <div className="min-w-0">
          <p className="truncate font-display text-[12.5px] font-bold text-ink">
            {title}
          </p>
          <p className="text-[10px] font-medium text-ink-muted">
            {t("tasks.workspace.count", { count })}
          </p>
        </div>

        <div className="ms-auto flex items-center gap-1.5">
          <div className="hidden items-center gap-1 md:flex">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#edf1ff] px-2 py-1 text-[10px] font-bold text-[#3d5ff0]">
              <ListTodo className="size-3" />
              {counts.open}
              <span className="hidden xl:inline">
                {t("tasks.workspace.chipOpen")}
              </span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#fdf4e3] px-2 py-1 text-[10px] font-bold text-[#b77c14]">
              <CalendarClock className="size-3" />
              {counts.today}
              <span className="hidden xl:inline">
                {t("tasks.workspace.chipToday")}
              </span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#feeceb] px-2 py-1 text-[10px] font-bold text-[#e0453a]">
              <TriangleAlert className="size-3" />
              {counts.overdue}
              <span className="hidden xl:inline">
                {t("tasks.workspace.chipOverdue")}
              </span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#e8f9f1] px-2 py-1 text-[10px] font-bold text-[#2fa873]">
              <ListChecks className="size-3" />
              {counts.completed}
              <span className="hidden xl:inline">
                {t("tasks.workspace.chipDone")}
              </span>
            </span>
          </div>

          <button
            type="button"
            onClick={onNew}
            aria-label={t("tasks.workspace.new")}
            className="flex h-9 items-center gap-1.5 rounded-xl bg-primary px-2.5 text-[12px] font-bold text-white shadow-[0_14px_28px_-18px_rgba(61,95,240,0.9)] transition-colors hover:bg-primary-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2"
          >
            <Plus className="size-4" />
            <span className="hidden sm:inline">{t("tasks.workspace.new")}</span>
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-line/70 bg-[#fbfbff] px-3 py-2 sm:px-4">
        <label className="relative flex h-8 min-w-0 flex-1 items-center sm:max-w-[260px]">
          <Search className="pointer-events-none absolute start-2 size-3.5 text-ink-muted" />
          <input
            type="search"
            value={query}
            onChange={(event) => onQuery(event.target.value)}
            placeholder={t("tasks.workspace.search")}
            aria-label={t("tasks.workspace.search")}
            className="h-8 w-full rounded-lg border border-line bg-white ps-7 pe-7 text-[11.5px] font-medium text-ink outline-none transition-colors placeholder:text-ink-muted focus:border-primary/40 focus:ring-2 focus:ring-primary/15"
          />
          {query ? (
            <button
              type="button"
              onClick={() => onQuery("")}
              aria-label={t("tasks.workspace.clearSearch")}
              title={t("tasks.workspace.clearSearch")}
              className="absolute end-1 flex size-6 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-[#f1f3fb] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
            >
              <X className="size-3" />
            </button>
          ) : null}
        </label>

        <label className="flex items-center gap-1.5">
          <span className="hidden text-[9.5px] font-bold uppercase tracking-[0.1em] text-ink-muted sm:inline">
            {t("tasks.workspace.sort")}
          </span>
          <select
            value={sort}
            onChange={(event) => onSort(event.target.value as TaskSort)}
            aria-label={t("tasks.workspace.sort")}
            className="h-8 rounded-lg border border-line bg-white px-2 text-[11px] font-semibold text-ink-soft outline-none transition-colors hover:border-primary/30 focus-visible:border-primary/40 focus-visible:ring-2 focus-visible:ring-primary/15"
          >
            {sortOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {t(option.labelKey)}
              </option>
            ))}
          </select>
        </label>

        <div
          role="group"
          aria-label={t("tasks.workspace.view")}
          className="ms-auto flex rounded-xl bg-[#eef0f9] p-0.5"
        >
          <button
            type="button"
            onClick={() => onView("list")}
            aria-pressed={view === "list"}
            className={cn(
              "flex h-7 items-center gap-1 rounded-[10px] px-2 text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
              view === "list"
                ? "bg-white text-ink shadow-[0_4px_10px_-6px_rgba(8,21,60,0.5)]"
                : "text-ink-muted hover:text-ink",
            )}
          >
            <ListTodo className="size-3.5" />
            <span className="hidden sm:inline">
              {t("tasks.workspace.list")}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onView("board")}
            aria-pressed={view === "board"}
            className={cn(
              "flex h-7 items-center gap-1 rounded-[10px] px-2 text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
              view === "board"
                ? "bg-white text-ink shadow-[0_4px_10px_-6px_rgba(8,21,60,0.5)]"
                : "text-ink-muted hover:text-ink",
            )}
          >
            <Columns3 className="size-3.5" />
            <span className="hidden sm:inline">
              {t("tasks.workspace.board")}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
