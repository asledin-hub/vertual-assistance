import type { Metadata } from "next";
import { CalendarClock, Clock3, Sparkles, Star } from "lucide-react";
import { getMockData } from "@/lib/mock";
import { getDictionary } from "@/i18n";
import { resolveLocale, type LocaleParams } from "@/i18n/server";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/shell/page-header";
import { SectionShell } from "@/components/shell/section-shell";
import { HeaderActions } from "@/components/shell/header-actions";
import { PhaseNote } from "@/components/sections/phase-note";
import { CalendarAgenda } from "@/components/sections/calendar-agenda";
import { StatTile } from "@/components/ui/stat-tile";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(resolveLocale(locale));

  return {
    title: dict["calendar.meta.title"],
    description: dict["calendar.meta.description"],
  };
}

const weekDates = [
  { date: "7", count: 6, today: true },
  { date: "8", count: 4 },
  { date: "9", count: 5 },
  { date: "10", count: 3 },
  { date: "11", count: 4 },
  { date: "12", count: 1 },
  { date: "13", count: 0 },
];

export default async function CalendarPage({ params }: LocaleParams) {
  const { locale } = await params;
  const dict = getDictionary(resolveLocale(locale));
  const data = getMockData(resolveLocale(locale));

  return (
    <SectionShell>
      <PageHeader
        eyebrow={dict["calendar.eyebrow"]}
        title={dict["calendar.title"]}
        description={dict["calendar.description"]}
        actions={<HeaderActions />}
      />

      <section className="rounded-[24px] border border-white bg-white/85 p-3 shadow-card backdrop-blur-sm sm:p-4">
        <div className="flex items-center justify-between gap-2 pb-2.5">
          <div className="flex items-center gap-2">
            <CalendarClock className="size-4 text-primary" />
            <p className="text-[12px] font-bold text-ink">
              {dict["calendar.month"]}
            </p>
            <span className="rounded-full bg-[#e8f9f1] px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#2fa873]">
              {dict["calendar.thisWeek"]}
            </span>
          </div>
          <p className="hidden text-[10.5px] font-medium text-ink-muted sm:block">
            {dict["calendar.scheduled"].replace("{count}", "23")}
          </p>
        </div>

        <ol className="grid grid-cols-7 gap-1 sm:gap-2">
          {weekDates.map((entry, index) => (
            <li key={entry.date}>
              <div
                aria-current={entry.today ? "date" : undefined}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-2xl border px-1 py-2 text-center transition-colors sm:px-2",
                  entry.today
                    ? "border-transparent bg-ink text-white shadow-[0_14px_30px_-20px_rgba(8,21,60,0.9)]"
                    : "border-transparent bg-[#f7f8ff] text-ink-soft hover:bg-[#eef1fb]",
                )}
              >
                <span
                  className={cn(
                    "text-[10px] font-bold uppercase tracking-[0.08em]",
                    entry.today ? "text-white/60" : "text-ink-muted",
                  )}
                >
                  {dict["calendar.weekDays"][index]}
                </span>
                <span className="font-display text-[16px] font-extrabold leading-none tracking-[-0.02em] sm:text-[18px]">
                  {entry.date}
                </span>
                <span
                  className={cn(
                    "mt-0.5 flex h-1 items-center gap-0.5",
                    entry.count === 0 && "opacity-0",
                  )}
                  aria-hidden="true"
                >
                  {Array.from({ length: Math.min(3, entry.count) }).map(
                    (_, dot) => (
                      <span
                        key={dot}
                        className={cn(
                          "size-1 rounded-full",
                          entry.today ? "bg-white/70" : "bg-primary/45",
                        )}
                      />
                    ),
                  )}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <StatTile
          icon={<CalendarClock className="size-[18px]" />}
          label={dict["calendar.stats.events"]}
          value={String(data.events.length)}
          hint={dict["calendar.stats.eventsHint"]}
          tone="violet"
        />
        <StatTile
          icon={<Clock3 className="size-[18px]" />}
          label={dict["calendar.stats.focus"]}
          value={dict["calendar.stats.focusValue"]}
          hint={dict["calendar.stats.focusHint"]}
          tone="mint"
        />
        <StatTile
          icon={<Star className="size-[18px]" />}
          label={dict["calendar.stats.prep"]}
          value={String(data.favouriteEvents.length)}
          hint={dict["calendar.stats.prepHint"]}
          tone="amber"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:gap-4 xl:grid-cols-[minmax(0,1fr)_320px] xl:items-start">
        <div className="h-[520px] sm:h-[560px]">
          <CalendarAgenda />
        </div>

        <div className="space-y-3 sm:space-y-4">
          <PhaseNote
            icon={<CalendarClock className="size-4" />}
            title={dict["calendar.phase.title"]}
            body={dict["calendar.phase.body"]}
            items={dict["calendar.phase.items"]}
          />

          <section className="rounded-[24px] border border-white bg-white/85 p-4 shadow-card backdrop-blur-sm sm:p-5">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-[#7250e8]" />
              <h2 className="font-display text-[13.5px] font-bold text-ink">
                {dict["calendar.notes.title"]}
              </h2>
            </div>

            <ul className="mt-3 space-y-2.5">
              {dict["calendar.notes.items"].map((note) => (
                <li key={note} className="flex items-start gap-2.5">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary/60" />
                  <p className="text-[11.5px] leading-relaxed text-ink-soft">
                    {note}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </SectionShell>
  );
}