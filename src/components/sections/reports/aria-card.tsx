"use client";

import { CheckCheck, Sparkles, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";

export function AriaCard({
  suggestion,
  applied,
  onApply,
  disabled = false,
}: {
  suggestion: string;
  applied: boolean;
  onApply: () => void;
  disabled?: boolean;
}) {
  const { t } = useI18n();

  return (
    <section className="rounded-2xl border border-[#e6e9ff] bg-[#f4f6ff] p-2.5">
      <div className="flex items-center gap-1.5">
        <Sparkles className="size-3.5 text-[#7250e8]" />
        <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#7250e8]">
          {t("reports.aria.title")}
        </p>
      </div>

      <p className="mt-1.5 text-[10.5px] font-medium leading-relaxed text-ink-soft">
        {t("reports.aria.body")}
      </p>

      <p className="mt-2 rounded-lg bg-white px-2 py-1.5 text-[10.5px] font-semibold leading-relaxed text-ink-soft">
        {suggestion}
      </p>

      <button
        type="button"
        onClick={onApply}
        disabled={applied || disabled}
        className={cn(
          "mt-2 flex h-8 w-full items-center justify-center gap-1.5 rounded-lg text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
          applied || disabled
            ? "cursor-default bg-[#e8f9f1] text-[#2fa873]"
            : "bg-primary text-white hover:bg-primary-strong",
        )}
      >
        {applied || disabled ? (
          <CheckCheck className="size-3.5" />
        ) : (
          <Sun className="size-3.5" />
        )}
        {applied || disabled
          ? t("reports.aria.applied")
          : t("reports.aria.apply")}
      </button>
    </section>
  );
}
