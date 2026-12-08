"use client";

import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";
import { LocalizedLink } from "@/components/i18n/localized-link";

export function Brand({
  variant = "light",
  className,
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const light = variant === "light";
  const { t } = useI18n();

  return (
    <LocalizedLink
      href="/dashboard"
      className={cn(
        "group flex items-center gap-3 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-soft/70",
        className,
      )}
    >
      <span className="relative flex size-10 items-center justify-center rounded-[14px] bg-[linear-gradient(140deg,#8aa4ff,#4b71fa_58%,#7c5cfc)] text-white shadow-[0_12px_26px_-12px_rgba(75,113,250,0.95)]">
        <Sparkles className="size-[18px]" strokeWidth={2.2} />
        <span
          className={cn(
            "absolute -right-0.5 -top-0.5 size-2.5 rounded-full bg-[#40c080] ring-[2.5px] rtl:-left-0.5 rtl:right-auto",
            light ? "ring-[#0b1847]" : "ring-canvas",
          )}
        />
      </span>

      <span className="min-w-0">
        <span
          className={cn(
            "block font-display text-[16px] font-extrabold leading-tight tracking-tight",
            light ? "text-white" : "text-ink",
          )}
        >
          Aria<span className={light ? "text-primary-soft" : "text-primary"}>.</span>
        </span>
        <span
          className={cn(
            "block truncate text-[11.5px] leading-tight",
            light ? "text-white/45" : "text-ink-muted",
          )}
        >
          {t("brand.tagline")}
        </span>
      </span>
    </LocalizedLink>
  );
}
