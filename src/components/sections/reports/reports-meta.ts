import type { Dictionary } from "@/i18n/en";
import type { LucideIcon } from "lucide-react";
import { CheckCheck, Clock3, Mail, Target, TrendingUp } from "lucide-react";
import type { ReportCategory } from "@/lib/reports";

export const categoryMeta: Record<
  ReportCategory,
  { labelKey: keyof Dictionary; color: string }
> = {
  email: { labelKey: "reports.breakdown.email", color: "#4b71fa" },
  calendar: { labelKey: "reports.breakdown.calendar", color: "#7250e8" },
  tasks: { labelKey: "reports.breakdown.tasks", color: "#e0a63c" },
  research: { labelKey: "reports.breakdown.research", color: "#2fa873" },
};

export const rangeOptions: { id: "7d" | "30d"; labelKey: keyof Dictionary }[] = [
  { id: "7d", labelKey: "reports.range.week" },
  { id: "30d", labelKey: "reports.range.month" },
];

export const kpiIcons = {
  saved: Clock3,
  triaged: Mail,
  prep: Target,
  streak: TrendingUp,
  check: CheckCheck,
} satisfies Record<string, LucideIcon>;
