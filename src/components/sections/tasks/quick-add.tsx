"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { Project } from "@/lib/types";
import { addDays, TODAY_ISO } from "@/lib/calendar";
import { useI18n } from "@/i18n/provider";

type DueKey = "today" | "tomorrow" | "week" | "none";

const dueOptions: { id: DueKey; labelKey: "tasks.date.today" | "tasks.date.tomorrow" | "tasks.date.nextWeek" | "tasks.date.none" }[] = [
  { id: "today", labelKey: "tasks.date.today" },
  { id: "tomorrow", labelKey: "tasks.date.tomorrow" },
  { id: "week", labelKey: "tasks.date.nextWeek" },
  { id: "none", labelKey: "tasks.date.none" },
];

function dueForKey(key: DueKey): string {
  if (key === "today") return TODAY_ISO;
  if (key === "tomorrow") return addDays(TODAY_ISO, 1);
  if (key === "week") return addDays(TODAY_ISO, 7);
  return "";
}

export function QuickAdd({
  projects,
  defaultProjectId,
  onAdd,
}: {
  projects: Project[];
  defaultProjectId: string;
  onAdd: (input: {
    title: string;
    projectId: string;
    dueDate: string;
  }) => void;
}) {
  const { t } = useI18n();
  const [title, setTitle] = useState("");
  const [projectId, setProjectId] = useState(defaultProjectId);
  const [due, setDue] = useState<DueKey>("today");

  function submit() {
    const trimmed = title.trim();
    if (!trimmed) return;

    onAdd({
      title: trimmed,
      projectId,
      dueDate: dueForKey(due),
    });
    setTitle("");
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
      className="flex shrink-0 flex-wrap items-center gap-1.5 border-b border-line bg-white px-2 py-2 sm:px-3"
    >
      <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#f1f3fb] text-primary">
        <Plus className="size-3.5" />
      </span>

      <input
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder={t("tasks.workspace.quickAdd")}
        aria-label={t("tasks.workspace.quickAdd")}
        className="h-8 min-w-[140px] flex-1 rounded-lg border border-transparent bg-[#f8f9ff] px-2.5 text-[11.5px] font-medium text-ink outline-none transition-colors placeholder:text-ink-muted hover:border-line focus:border-primary/40 focus:bg-white focus:ring-2 focus:ring-primary/15"
      />

      <select
        value={projectId}
        onChange={(event) => setProjectId(event.target.value)}
        aria-label={t("tasks.field.project")}
        className="hidden h-8 rounded-lg border border-line bg-white px-1.5 text-[10.5px] font-semibold text-ink-soft outline-none transition-colors hover:border-primary/30 focus-visible:border-primary/40 focus-visible:ring-2 focus-visible:ring-primary/15 sm:block"
      >
        {projects.map((project) => (
          <option key={project.id} value={project.id}>
            {project.name}
          </option>
        ))}
      </select>

      <select
        value={due}
        onChange={(event) => setDue(event.target.value as DueKey)}
        aria-label={t("tasks.date.label")}
        className="h-8 rounded-lg border border-line bg-white px-1.5 text-[10.5px] font-semibold text-ink-soft outline-none transition-colors hover:border-primary/30 focus-visible:border-primary/40 focus-visible:ring-2 focus-visible:ring-primary/15"
      >
        {dueOptions.map((option) => (
          <option key={option.id} value={option.id}>
            {t(option.labelKey)}
          </option>
        ))}
      </select>

      <button
        type="submit"
        disabled={!title.trim()}
        className="flex h-8 items-center gap-1 rounded-lg bg-primary px-2.5 text-[11px] font-bold text-white transition-colors hover:bg-primary-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:cursor-not-allowed disabled:bg-[#c8cfea]"
      >
        <Plus className="size-3.5" />
        {t("tasks.workspace.quickAddAction")}
      </button>
    </form>
  );
}
