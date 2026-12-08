"use client";

import type { ReactNode } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";

export function PhaseNote({
  title,
  body,
  items,
  icon,
  className,
}: {
  title: string;
  body: string;
  items?: readonly string[];
  icon?: ReactNode;
  className?: string;
}) {
  const { t } = useI18n();

  return (
    <section
      className={cn(
        "relative overflow-hidden rounded-[24px] border border-white bg-white/80 p-4 shadow-card backdrop-blur-sm sm:p-5",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 size-32 rounded-full bg-[#bac0f3]/25 blur-2xl rtl:-left-12 rtl:right-auto"
      />

      <div className="relative flex items-start gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[linear-gradient(140deg,#eef1ff,#e3e8ff)] text-primary ring-1 ring-white">
          {icon ?? <Sparkles className="size-4" />}
        </span>

        <div className="min-w-0">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#f0ebff] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[#7250e8]">
            {t("common.phase2")}
          </span>
          <h2 className="mt-1.5 font-display text-[14px] font-bold tracking-tight text-ink">
            {title}
          </h2>
          <p className="mt-1 text-[12px] leading-relaxed text-ink-soft">{body}</p>
        </div>
      </div>

      {items?.length ? (
        <ul className="relative mt-3 space-y-1.5 border-t border-line/80 pt-3">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-[11.5px] font-medium text-ink-soft"
            >
              <ArrowUpRight className="mt-0.5 size-3 shrink-0 text-primary" />
              {item}
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}