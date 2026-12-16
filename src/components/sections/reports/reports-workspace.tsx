"use client";

import { useState } from "react";
import { CheckCheck, Clock3, Mail, Target, TrendingUp } from "lucide-react";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { getReportSnapshot } from "@/lib/mock/reports";
import {
  bestDay,
  chartBuckets,
  formatMinutes,
  rangeDates,
  sum,
  type ReportCategory,
  type ReportRange,
  type ReportHighlight,
} from "@/lib/reports";
import { useI18n } from "@/i18n/provider";
import { useToast } from "@/components/ui/toast";
import { StatTile } from "@/components/ui/stat-tile";
import { ReportsToolbar } from "./reports-toolbar";
import { FocusChart } from "./focus-chart";
import { CategoryBreakdown } from "./category-breakdown";
import { HighlightsGrid } from "./highlights-grid";
import { AriaCard } from "./aria-card";
import { categoryMeta } from "./reports-meta";

const categoryRoute: Record<ReportCategory, string> = {
  email: "/email",
  calendar: "/calendar",
  tasks: "/tasks",
  research: "/email",
};

export function ReportsWorkspace() {
  const { locale, t } = useI18n();
  const { toast } = useToast();

  const [range, setRange] = useState<ReportRange>("7d");
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<ReportCategory | null>(null);
  const [handledIds, setHandledIds] = useState<string[]>([]);
  const [ariaAppliedKey, setAriaAppliedKey] = useState<string | null>(null);

  const snapshot = getReportSnapshot(locale, range);
  const buckets = chartBuckets(snapshot.history, range, locale);
  const scopedPoints = snapshot.history.slice(range === "7d" ? -7 : -30);

  const focusTotal = sum(scopedPoints, (point) => point.minutes);
  const savedTotal = sum(scopedPoints, (point) => point.savedMinutes);
  const savedMinutes = snapshot.kpis.savedMinutes;
  const topDay = bestDay(scopedPoints);
  const kpis = snapshot.kpis;
  const selectedBucket = buckets.find((point) => point.key === selectedKey) ?? null;
  const dates = rangeDates(range);
  const rangeLabel = range === "7d" ? t("reports.range.week") : t("reports.range.month");
  const filterCount = (range === "7d" ? 0 : 1) + (selectedKey ? 1 : 0) + (activeCategory ? 1 : 0);
  const ariaStateKey = `${range}:${selectedKey ?? ""}:${activeCategory ?? ""}`;

  function categoryLabel(category: ReportCategory): string {
    return t(categoryMeta[category].labelKey);
  }

  function resetFilters() {
    setRange("7d");
    setSelectedKey(null);
    setActiveCategory(null);
    setAriaAppliedKey(null);
  }

  function changeRange(next: ReportRange) {
    setRange(next);
    setSelectedKey(null);
    setAriaAppliedKey(null);
  }

  function applyAria() {
    setAriaAppliedKey(ariaStateKey);
    toast({
      title: t("reports.aria.toastTitle"),
      description: t("reports.aria.toastBody"),
      tone: "violet",
    });
  }

  function runHighlightAria(highlight: ReportHighlight) {
    setHandledIds((prev) => (prev.includes(highlight.id) ? prev : [...prev, highlight.id]));
    toast({
      title: highlight.ariaToastTitle,
      description: highlight.ariaToastBody,
      tone: highlight.tone,
    });
  }

  function ariaSuggestion(): string {
    if (activeCategory) {
      return t("reports.aria.categorySuggestion").replace("{category}", categoryLabel(activeCategory));
    }
    if (selectedBucket) {
      return t("reports.aria.daySuggestion")
        .replace("{day}", selectedBucket.label)
        .replace("{time}", formatMinutes(selectedBucket.minutes));
    }
    if (range === "7d") return t("reports.aria.weekSuggestion");
    return t("reports.aria.monthSuggestion");
  }

  const savedHint = t("reports.kpi.savedDelta")
    .replace("{delta}", `${kpis.savedDeltaMinutes > 0 ? "+" : ""}${formatMinutes(kpis.savedDeltaMinutes)}`)
    .replace("{range}", rangeLabel);

  return (
    <div className="flex flex-col gap-3 sm:gap-4 print:gap-2">
      <div className="hidden items-start justify-between gap-3 border-b border-line pb-2 print:flex">
        <div>
          <p className="font-display text-[16px] font-bold text-ink">{t("reports.title")}</p>
          <p className="mt-0.5 text-[10.5px] text-ink-muted">
            {rangeLabel} · {dates.start} – {dates.end}
          </p>
        </div>
        <p className="text-[10px] font-medium text-ink-muted">Aria</p>
      </div>

      <ReportsToolbar
        range={range}
        onRange={changeRange}
        rangeLabel={`${dates.start} ? ${dates.end}`}
        filterCount={filterCount}
        onReset={resetFilters}
        onPrint={() => window.print()}
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatTile icon={<Clock3 className="size-[18px]" />} label={t("reports.stats.saved")} value={formatMinutes(savedMinutes)} hint={savedHint} tone="mint" />
        <StatTile icon={<Mail className="size-[18px]" />} label={t("reports.stats.triaged")} value={String(kpis.emailsTriaged)} hint={t("reports.kpi.needVoice").replace("{count}", String(kpis.emailsNeedVoice))} tone="blue" />
        <StatTile icon={<Target className="size-[18px]" />} label={t("reports.stats.prep")} value={String(kpis.meetingsPrepped)} hint={t("reports.kpi.prepTotal").replace("{count}", String(kpis.meetingsTotal))} tone="violet" />
        <StatTile icon={<TrendingUp className="size-[18px]" />} label={t("reports.stats.streak")} value={t("reports.kpi.days").replace("{count}", String(kpis.streakDays))} hint={t("reports.kpi.streakBest").replace("{count}", String(kpis.streakBest))} tone="amber" />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:gap-4 xl:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
        <FocusChart
          buckets={buckets}
          title={range === "7d" ? t("reports.chart.title") : t("reports.chart.titleMonth")}
          subtitle={t("reports.chart.subtitle").replace("{focus}", formatMinutes(focusTotal)).replace("{saved}", formatMinutes(savedTotal))}
          recovered={t("reports.chart.recovered").replace("{metric}", `+${formatMinutes(kpis.savedDeltaMinutes)}`)}
          selectedKey={selectedKey}
          onSelect={(key) => { setSelectedKey(key); setAriaAppliedKey(null); }}
          dimmed={activeCategory !== null}
        />

        <CategoryBreakdown
          categories={snapshot.categories}
          rangeLabel={rangeLabel}
          active={activeCategory}
          onSelect={(category) => { setActiveCategory(category); setAriaAppliedKey(null); }}
          hrefFor={(category) => categoryRoute[category]}
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
        <HighlightsGrid highlights={snapshot.highlights} handledIds={handledIds} onAria={runHighlightAria} />

        <aside className="flex flex-col gap-2.5">
          <AriaCard suggestion={ariaSuggestion()} applied={ariaAppliedKey === ariaStateKey} onApply={applyAria} />

          <section className="rounded-2xl border border-line bg-white p-3">
            <p className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-ink-muted">{t("reports.chart.selected")}</p>
            {selectedBucket ? (
              <div className="mt-1.5">
                <p className="font-display text-[13px] font-bold text-ink">{selectedBucket.label}</p>
                <p className="mt-1 text-[10.5px] leading-relaxed text-ink-soft">
                  {formatMinutes(selectedBucket.minutes)} · {formatMinutes(selectedBucket.savedMinutes)} {t("reports.chart.savedSuffix")}
                </p>
              </div>
            ) : topDay ? (
              <p className="mt-1.5 text-[11px] leading-relaxed text-ink-soft">{t("reports.chart.selectHint")}</p>
            ) : (
              <p className="mt-1.5 text-[11px] text-ink-muted">{t("reports.insights.empty")}</p>
            )}
          </section>

          {activeCategory ? (
            <LocalizedLink href={categoryRoute[activeCategory]} className="flex h-9 items-center justify-center gap-1.5 rounded-xl border border-line bg-white px-3 text-[11px] font-bold text-ink-soft transition-colors hover:border-primary/30 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25">
              <CheckCheck className="size-3.5" />
              {t("reports.where.openIn")} {categoryLabel(activeCategory)}
            </LocalizedLink>
          ) : null}
        </aside>
      </div>
    </div>
  );
}
