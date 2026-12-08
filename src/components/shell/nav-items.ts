import {
  BarChart3,
  CalendarDays,
  LayoutDashboard,
  ListChecks,
  Mail,
  Settings,
  type LucideIcon,
} from "lucide-react";
import type { Dictionary } from "@/i18n/en";

export type NavItem = {
  href: string;
  labelKey: keyof Dictionary;
  icon: LucideIcon;
};

export const navItems: NavItem[] = [
  { href: "/dashboard", labelKey: "nav.dashboard", icon: LayoutDashboard },
  { href: "/email", labelKey: "nav.email", icon: Mail },
  { href: "/calendar", labelKey: "nav.calendar", icon: CalendarDays },
  { href: "/tasks", labelKey: "nav.tasks", icon: ListChecks },
  { href: "/reports", labelKey: "nav.reports", icon: BarChart3 },
  { href: "/settings", labelKey: "nav.settings", icon: Settings },
];
