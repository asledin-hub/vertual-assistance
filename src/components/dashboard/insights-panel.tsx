"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUp,
  CheckCircle2,
  Sparkles,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import {
  focusTodayIndex,
  getInsightSummary,
  getInsights,
  getProTip,
  getWeekFocus,
} from "@/lib/mock/insights";
import type { Tone } from "@/lib/tone";
import { toneStyles } from "@/lib/tone";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";
import { useToast } from "@/components/ui/toast";

const insightIcons: Record<string, LucideIcon> = {
  mint: CheckCircle2,
  amber: TriangleAlert,
  blue: Sparkles,
};

export function InsightsPanel({ className }: { className?: string }) {
  const [prompt, setPrompt] = useState("");
  const { toast } = useToast();
  const { locale, t } = useI18n();

  const insightSummary = getInsightSummary(locale);
  const insights = getInsights(locale);
  const proTip = getProTip(locale);
  const weekFocus = getWeekFocus(locale);

  const peak = Math.max(...weekFocus.map((point) => point.minutes));

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = prompt.trim();
    if (!value) return;

    setPrompt("");
    toast({
      title: t("panel.insights.onItTitle"),
      description: t("panel.insights.onItBody", { prompt: value }),
      tone: "mint",
    });
  }

  return (
    <section
      className={cn(
        "insight-card scroll-thin relative flex min-h-0 animate-fade-up flex-col overflow-y-auto overflow-x-hidden rounded-[24px] p-4 text-white shadow-[0_36px_80px_-46px_rgba(11,26,71,0.95)] ring-1 ring-white/10 [animation-delay:240ms] sm:p-5 md:col-span-2 xl:col-span-1",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-14 size-40 rounded-full bg-[#7c5cfc]/25 blur-3xl"
      />

      <div className="relative flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-[10px] bg-white/10 text-white ring-1 ring-white/10">
            <Sparkles className="size-4" />
          </span>
          <div>
            <p className="text-[13px] font-semibold leading-tight">
              {t("panel.insights.title")}
            </p>
            <p className="text-[10px] leading-tight text-white/45">
              {t("panel.insights.updated")}
            </p>
          </div>
        </div>

        <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.1em] text-white/70">
          {t("panel.insights.live")}
        </span>
      </div>

      <div className="relative mt-3.5">
        <div className="flex items-end justify-between gap-2">
          <p className="font-display text-[16px] font-bold leading-tight">
            {insightSummary.title}
          </p>
          <span className="shrink-0 rounded-full bg-[#40c080]/15 px-2 py-0.5 text-[10.5px] font-bold text-[#7ee2b8]">
            {insightSummary.metric}
          </span>
        </div>
        <p className="mt-1 text-[11.5px] leading-relaxed text-white/60">
          {insightSummary.body}
        </p>
      </div>

      <ul className="relative mt-2.5 space-y-1.5">
        {insights.map((insight) => {
          const Icon = insightIcons[insight.tone] ?? Sparkles;
          return (
            <li
              key={insight.id}
              className="flex items-start gap-2.5 rounded-xl bg-white/[0.05] p-2 ring-1 ring-white/[0.06]"
            >
              <span
                className={cn(
                  "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-lg",
                  toneStyles[insight.tone as Tone].soft,
                )}
              >
                <Icon className="size-3" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[11.5px] font-semibold text-white/90">
                  {insight.title}
                </p>
                <p className="mt-0.5 line-clamp-2 text-[10.5px] leading-relaxed text-white/50 xl:hidden 2xl:line-clamp-2">
                  {insight.body}
                </p>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="insight-chart relative mt-2.5 rounded-xl bg-white/[0.04] p-2.5 ring-1 ring-white/[0.06] [@media(max-height:760px)]:hidden">
        <div className="flex items-center justify-between">
          <p className="text-[9.5px] font-bold uppercase tracking-[0.1em] text-white/40">
            {t("panel.insights.focusWeek")}
          </p>
          <p className="text-[10px] font-semibold text-white/60">
            {t("panel.insights.focusTotal")}
          </p>
        </div>

        <div className="mt-2 flex h-8 items-end gap-1">
          {weekFocus.map((point, index) => (
            <span key={`${point.day}-${index}`} className="flex h-full flex-1 items-end">
              <span
                className={cn(
                  "w-full rounded-t-[3px] transition-[height] duration-500",
                  index === focusTodayIndex
                    ? "bg-white"
                    : "bg-[#8fa6ff]/35",
                )}
                style={{
                  height: `${Math.max(12, Math.round((point.minutes / peak) * 100))}%`,
                }}
              />
            </span>
          ))}
        </div>

        <div className="mt-1 flex gap-1">
          {weekFocus.map((point, index) => (
            <span
              key={`${point.day}-label-${index}`}
              className={cn(
                "flex-1 text-center text-[8.5px] font-medium",
                index === focusTodayIndex ? "text-white/70" : "text-white/30",
              )}
            >
              {point.day}
            </span>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="relative mt-auto pt-3">
        <label htmlFor="assistant-prompt" className="sr-only">
          {t("panel.insights.askAria")}
        </label>
        <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] py-1 ps-3 pe-1 transition-colors focus-within:border-white/25">
          <Sparkles className="size-3 shrink-0 text-white/40" />
          <input
            id="assistant-prompt"
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            placeholder={t("panel.insights.askPlaceholder")}
            className="min-w-0 flex-1 bg-transparent py-1.5 text-[11.5px] text-white placeholder:text-white/35 focus:outline-none"
          />
          <button
            type="submit"
            aria-label={t("panel.insights.sendAria")}
            className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-white text-[#0b1a47] transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <ArrowUp className="size-3" strokeWidth={2.6} />
          </button>
        </div>

        <p className="mt-2 text-[9.5px] leading-relaxed text-white/35">
          {t("panel.insights.proTip")} · {proTip}
        </p>
      </form>
    </section>
  );
}
