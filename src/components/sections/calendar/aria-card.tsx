"use client";

import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";

export function AriaCard({
  ariaPlanned,
  onPlan,
}: {
  ariaPlanned: boolean;
  onPlan: () => void;
}) {
  const { t } = useI18n();

  return (
    <section className="rounded-2xl border border-[#e6e9ff] bg-[#f4f6ff] p-2.5">
      <div className="flex items-center gap-1.5">
        <Sparkles className="size-3.5 text-[#7250e8]" />
        <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#7250e8]">
          {t("calendar.rail.aria")}
        </p>
      </div>

      <p className="mt-1.5 text-[10.5px] font-medium leading-relaxed text-ink-soft">
        {t("calendar.rail.ariaBody")}
      </p>

      <button
        type="button"
        onClick={onPlan}
        disabled={ariaPlanned}
        className={cn(
          "mt-2 flex h-8 w-full items-center justify-center gap-1.5 rounded-lg text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
          ariaPlanned
            ? "cursor-default bg-[#e8f9f1] text-[#2fa873]"
            : "bg-primary text-white hover:bg-primary-strong",
        )}
      >
        <Sparkles className="size-3.5" />
        {ariaPlanned ? t("calendar.aria.planned") : t("calendar.aria.planCta")}
      </button>
    </section>
  );
}
