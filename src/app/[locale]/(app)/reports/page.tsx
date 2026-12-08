import type { Metadata } from "next";
import {
  BarChart3,
  Clock3,
  Mail,
  Sparkles,
  Target,
  TrendingUp,
  TriangleAlert,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import { getMockData } from "@/lib/mock";
import { getDictionary } from "@/i18n";
import { resolveLocale, type LocaleParams } from "@/i18n/server";
import { cn } from "@/lib/utils";
import { toneStyles } from "@/lib/tone";
import { PageHeader } from "@/components/shell/page-header";
import { SectionShell } from "@/components/shell/section-shell";
import { HeaderActions } from "@/components/shell/header-actions";
import { PhaseNote } from "@/components/sections/phase-note";
import { StatTile } from "@/components/ui/stat-tile";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(resolveLocale(locale));

  return {
    title: dict["reports.meta.title"],
    description: dict["reports.meta.description"],
  };
}

const insightIcons: Record<string, LucideIcon> = {
  mint: CheckCircle2,
  amber: TriangleAlert,
  blue: Sparkles,
};

const breakdownMeta = [
  { labelKey: "reports.breakdown.email", share: 42, hint: "1h 49m", color: "#4b71fa" },
  { labelKey: "reports.breakdown.calendar", share: 27, hint: "1h 10m", color: "#7250e8" },
  { labelKey: "reports.breakdown.tasks", share: 21, hint: "54m", color: "#e0a63c" },
  { labelKey: "reports.breakdown.research", share: 10, hint: "26m", color: "#2fa873" },
] as const;

export default async function ReportsPage({ params }: LocaleParams) {
  const { locale } = await params;
  const dict = getDictionary(resolveLocale(locale));
  const data = getMockData(resolveLocale(locale));

  const peak = Math.max(...data.weekFocus.map((point) => point.minutes));
  const total = data.weekFocus.reduce((sum, point) => sum + point.minutes, 0);
  const hours = Math.floor(total / 60);
  const minutes = total % 60;

  return (
    <SectionShell>
      <PageHeader
        eyebrow={dict["reports.eyebrow"]}
        title={dict["reports.title"]}
        description={dict["reports.description"]}
        actions={<HeaderActions />}
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatTile
          icon={<Clock3 className="size-[18px]" />}
          label={dict["reports.stats.saved"]}
          value={dict["reports.stats.savedValue"]}
          hint={dict["reports.stats.savedHint"]}
          tone="mint"
        />
        <StatTile
          icon={<Mail className="size-[18px]" />}
          label={dict["reports.stats.triaged"]}
          value={String(data.totalEmailsHandled)}
          hint={dict["reports.stats.triagedHint"]}
          tone="blue"
        />
        <StatTile
          icon={<Target className="size-[18px]" />}
          label={dict["reports.stats.prep"]}
          value={String(data.favouriteEvents.length)}
          hint={dict["reports.stats.prepHint"]}
          tone="violet"
        />
        <StatTile
          icon={<TrendingUp className="size-[18px]" />}
          label={dict["reports.stats.streak"]}
          value={dict["reports.stats.streakValue"]}
          hint={dict["reports.stats.streakHint"]}
          tone="amber"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:gap-4 xl:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
        <section className="rounded-[24px] border border-white bg-white/85 p-4 shadow-card backdrop-blur-sm sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-[#edf1ff] text-[#3d5ff0]">
                <BarChart3 className="size-[17px]" />
              </span>
              <div>
                <h2 className="font-display text-[14px] font-bold tracking-tight text-ink">
                  {dict["reports.chart.title"]}
                </h2>
                <p className="text-[11px] text-ink-muted">
                  {dict["reports.chart.subtitle"]
                    .replace("{h}", String(hours))
                    .replace("{m}", String(minutes))}
                </p>
              </div>
            </div>

            <span className="rounded-full bg-[#e8f9f1] px-2.5 py-1 text-[10.5px] font-bold text-[#2fa873]">
              {dict["reports.chart.recovered"].replace(
                "{metric}",
                data.insightSummary.metric,
              )}
            </span>
          </div>

          <div className="mt-5 flex h-[180px] items-end gap-2 sm:gap-3">
            {data.weekFocus.map((point, index) => {
              const height = Math.max(
                10,
                Math.round((point.minutes / peak) * 100),
              );
              const best = point.minutes === peak;

              return (
                <div
                  key={`${point.day}-${index}`}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                >
                  <span
                    className={cn(
                      "text-[9.5px] font-bold",
                      best ? "text-ink" : "text-ink-muted",
                    )}
                  >
                    {dict["reports.chart.minutesShort"].replace(
                      "{count}",
                      String(point.minutes),
                    )}
                  </span>

                  <div
                    className="flex w-full flex-1 items-end overflow-hidden rounded-t-lg bg-[#f4f5fb]"
                    role="img"
                    aria-label={dict["reports.chart.aria"]
                      .replace("{day}", dict["reports.days"][index])
                      .replace("{minutes}", String(point.minutes))}
                  >
                    <div
                      className={cn(
                        "w-full rounded-t-lg transition-[height]",
                        best
                          ? "bg-[linear-gradient(180deg,#799dfc,#4b71fa)]"
                          : "bg-[linear-gradient(180deg,#dbe2ff,#bac0f3)]",
                      )}
                      style={{ height: `${height}%` }}
                    />
                  </div>

                  <span
                    className={cn(
                      "text-[10px] font-semibold",
                      best ? "text-ink" : "text-ink-muted",
                    )}
                  >
                    {dict["reports.days"][index]}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-[24px] border border-white bg-white/85 p-4 shadow-card backdrop-blur-sm sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-[14px] font-bold tracking-tight text-ink">
              {dict["reports.where.title"]}
            </h2>
            <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
              {dict["reports.where.thisWeek"]}
            </span>
          </div>

          <ul className="mt-4 space-y-3.5">
            {breakdownMeta.map((row) => (
              <li key={row.labelKey}>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-[11.5px] font-semibold text-ink">
                    <span
                      className="size-2 rounded-full"
                      style={{ backgroundColor: row.color }}
                    />
                    {dict[row.labelKey]}
                  </span>
                  <span className="text-[10.5px] font-medium text-ink-muted">
                    {row.share}% · {row.hint}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#f1f2f7]">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${row.share}%`, backgroundColor: row.color }}
                  />
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-4 rounded-xl bg-[#f8f9ff] p-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-ink-muted">
              {dict["reports.where.read"]}
            </p>
            <p className="mt-1 text-[11.5px] leading-relaxed text-ink-soft">
              {dict["reports.where.readBody"]}
            </p>
          </div>
        </section>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
        <section className="rounded-[24px] border border-white bg-white/85 p-4 shadow-card backdrop-blur-sm sm:p-5">
          <h2 className="font-display text-[14px] font-bold tracking-tight text-ink">
            {dict["reports.insights.title"]}
          </h2>

          <ul className="mt-3 grid gap-2 sm:grid-cols-3">
            {data.insights.map((insight) => {
              const Icon = insightIcons[insight.tone] ?? Sparkles;
              return (
                <li
                  key={insight.id}
                  className="rounded-2xl border border-line/80 bg-[#fbfbff] p-3"
                >
                  <span
                    className={cn(
                      "flex size-7 items-center justify-center rounded-lg",
                      toneStyles[insight.tone].soft,
                    )}
                  >
                    <Icon className="size-3.5" />
                  </span>
                  <p className="mt-2 text-[12px] font-semibold text-ink">
                    {insight.title}
                  </p>
                  <p className="mt-1 text-[10.5px] leading-relaxed text-ink-soft">
                    {insight.body}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>

        <PhaseNote
          icon={<BarChart3 className="size-4" />}
          title={dict["reports.phase.title"]}
          body={dict["reports.phase.body"]}
          items={dict["reports.phase.items"]}
        />
      </div>
    </SectionShell>
  );
}