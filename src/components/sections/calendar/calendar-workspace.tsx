"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Star } from "lucide-react";
import type { CalendarEvent, EventKind } from "@/lib/types";
import { getEvents } from "@/lib/mock/events";
import {
  addDays,
  addMonths,
  eventsOn,
  findFreeSlot,
  findSlotBefore,
  focusMinutes,
  formatDayLong,
  formatDayShort,
  formatMonth,
  formatTime,
  formatTimeRange,
  formatWeekRange,
  isSameMonth,
  startOfWeek,
  TODAY_ISO,
  weekDates,
} from "@/lib/calendar";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";
import { useToast } from "@/components/ui/toast";
import { CalendarToolbar } from "./calendar-toolbar";
import { MiniMonth } from "./mini-month";
import { CalendarFilters } from "./calendar-filters";
import { AriaCard } from "./aria-card";
import { MonthView } from "./month-view";
import { TimeGrid } from "./time-grid";
import { MobileDay } from "./mobile-day";
import { DaySummary } from "./day-summary";
import { EventDetails } from "./event-details";
import {
  EventEditor,
  draftFromEvent,
  emptyEventDraft,
  type EventDraft,
} from "./event-editor";
import {
  eventKinds,
  kindDotClass,
  kindLabelKey,
  type CalendarView,
} from "./calendar-meta";

type Pane =
  | { type: "day" }
  | { type: "details"; id: string }
  | {
      type: "editor";
      mode: "create" | "edit";
      draft: EventDraft;
      token: number;
    };

export function CalendarWorkspace({
  initialEventId,
}: {
  initialEventId?: string;
}) {
  const { locale, t } = useI18n();
  const { toast } = useToast();

  const initialEvent = useMemo(
    () =>
      initialEventId
        ? getEvents(locale).find((event) => event.id === initialEventId)
        : undefined,
    [initialEventId, locale],
  );

  const [events, setEvents] = useState<CalendarEvent[]>(() => getEvents(locale));
  const [view, setView] = useState<CalendarView>("week");
  const [anchor, setAnchor] = useState(initialEvent?.date ?? TODAY_ISO);
  const [selected, setSelected] = useState(initialEvent?.date ?? TODAY_ISO);
  const [visible, setVisible] = useState<Record<EventKind, boolean>>({
    meeting: true,
    focus: true,
    personal: true,
  });
  const [starredOnly, setStarredOnly] = useState(false);
  const [pane, setPane] = useState<Pane>(() =>
    initialEvent
      ? { type: "details", id: initialEvent.id }
      : { type: "day" },
  );
  const [mobileOpen, setMobileOpen] = useState(Boolean(initialEvent));

  const filtered = useMemo(
    () =>
      events.filter(
        (event) => visible[event.kind] && (!starredOnly || event.favorite),
      ),
    [events, visible, starredOnly],
  );

  const dayEvents = useMemo(
    () => eventsOn(filtered, selected),
    [filtered, selected],
  );

  const periodEvents = useMemo(() => {
    if (view === "month") {
      return filtered.filter((event) => isSameMonth(event.date, anchor));
    }

    if (view === "week") {
      const days = new Set(weekDates(anchor));
      return filtered.filter((event) => days.has(event.date));
    }

    return filtered.filter((event) => event.date === anchor);
  }, [filtered, view, anchor]);

  const todayEvents = useMemo(
    () => events.filter((event) => event.date === TODAY_ISO),
    [events],
  );

  const ariaPlanned = useMemo(
    () =>
      events.some(
        (event) =>
          event.date === selected &&
          event.createdBy === "aria" &&
          event.kind === "focus" &&
          !event.prepFor,
      ),
    [events, selected],
  );

  const periodLabel =
    view === "month"
      ? formatMonth(anchor, locale)
      : view === "week"
        ? formatWeekRange(anchor, locale)
        : formatDayLong(anchor, locale);

  function revealDate(date: string) {
    setSelected(date);
    setAnchor(date);
  }

  function selectDate(date: string) {
    revealDate(date);
    setPane({ type: "day" });
    setMobileOpen(true);
  }

  function openDay(date: string) {
    setView("day");
    revealDate(date);
    setPane({ type: "day" });
    setMobileOpen(false);
  }

  function selectEvent(event: CalendarEvent) {
    revealDate(event.date);
    setPane({ type: "details", id: event.id });
    setMobileOpen(true);
  }

  function navigate(direction: -1 | 1) {
    let nextAnchor = anchor;

    if (view === "month") nextAnchor = addMonths(anchor, direction);
    else if (view === "week") nextAnchor = addDays(anchor, direction * 7);
    else nextAnchor = addDays(anchor, direction);

    setAnchor(nextAnchor);

    if (view === "month") {
      setSelected(
        isSameMonth(selected, nextAnchor) ? selected : nextAnchor,
      );
    } else if (view === "week") {
      setSelected(
        weekDates(nextAnchor).includes(selected)
          ? selected
          : startOfWeek(nextAnchor),
      );
    } else {
      setSelected(nextAnchor);
    }

    setPane({ type: "day" });
    setMobileOpen(false);
  }

  function shiftWeekMobile(direction: -1 | 1) {
    const next = addDays(selected, direction * 7);
    revealDate(next);
    setPane({ type: "day" });
    setMobileOpen(false);
  }

  function shiftMonthMini(direction: -1 | 1) {
    const next = addMonths(anchor, direction);
    setAnchor(next);
    setSelected(isSameMonth(selected, next) ? selected : next);
    setPane({ type: "day" });
    setMobileOpen(false);
  }

  function goToday() {
    setAnchor(TODAY_ISO);
    setSelected(TODAY_ISO);
    setPane({ type: "day" });
    setMobileOpen(false);
  }

  function changeView(next: CalendarView) {
    setView(next);
    setAnchor(selected);
    setPane({ type: "day" });
    setMobileOpen(false);
  }

  function toggleKind(kind: EventKind) {
    setVisible((prev) => ({ ...prev, [kind]: !prev[kind] }));
  }

  function toggleStarred() {
    setStarredOnly((prev) => !prev);
  }

  function openCreate(date: string, startMinutes: number) {
    revealDate(date);
    setPane({
      type: "editor",
      mode: "create",
      draft: emptyEventDraft(date, startMinutes),
      token: Date.now(),
    });
    setMobileOpen(true);
  }

  function startNewEvent() {
    openCreate(view === "day" ? anchor : selected, 9 * 60);
  }

  function openEdit(event: CalendarEvent) {
    revealDate(event.date);
    setPane({
      type: "editor",
      mode: "edit",
      draft: draftFromEvent(event),
      token: Date.now(),
    });
    setMobileOpen(true);
  }

  function saveDraft(draft: EventDraft) {
    const existing = events.find((event) => event.id === draft.id);
    const saved: CalendarEvent = {
      id: existing?.id ?? `ev-${Date.now()}`,
      title: draft.title,
      date: draft.date,
      startMinutes: draft.startMinutes,
      endMinutes: draft.endMinutes,
      kind: draft.kind,
      location: draft.location.trim(),
      videoLink: draft.videoLink.trim() || undefined,
      attendees: draft.attendees
        .split(",")
        .map((name) => name.trim())
        .filter(Boolean),
      notes: draft.notes.trim(),
      reminder: draft.reminder,
      favorite: draft.favorite,
      createdBy: existing?.createdBy,
      prepFor: existing?.prepFor,
    };

    let next = existing
      ? events.map((event) => (event.id === saved.id ? saved : event))
      : [...events, saved];

    if (existing) {
      const prep = next.find((event) => event.prepFor === existing.id);

      if (prep) {
        const others = next.filter(
          (event) => event.id !== prep.id && event.date === saved.date,
        );
        const slot = findSlotBefore(others, saved.startMinutes, 30, {
          earliest: 8 * 60,
        });
        const start = slot ?? Math.max(8 * 60, saved.startMinutes - 45);

        next = next.map((event) =>
          event.id === prep.id
            ? {
                ...event,
                title: t("calendar.aria.prepTitle", { title: saved.title }),
                notes: t("calendar.aria.prepNotes", { title: saved.title }),
                date: saved.date,
                startMinutes: start,
                endMinutes: start + 30,
              }
            : event,
        );
      }
    }

    setEvents(next);
    revealDate(saved.date);
    setPane({ type: "details", id: saved.id });
    setMobileOpen(true);

    toast({
      title: existing
        ? t("calendar.toast.updatedTitle")
        : t("calendar.toast.createdTitle"),
      description: t(
        existing
          ? "calendar.toast.updatedBody"
          : "calendar.toast.createdBody",
        {
          title: saved.title,
          time: formatTimeRange(
            saved.startMinutes,
            saved.endMinutes,
            locale,
          ),
        },
      ),
      tone: existing ? "blue" : "mint",
    });
  }

  function deleteEvent(event: CalendarEvent) {
    setEvents((prev) =>
      prev.filter(
        (entry) => entry.id !== event.id && entry.prepFor !== event.id,
      ),
    );
    setSelected(event.date);
    setAnchor(event.date);
    setPane({ type: "day" });
    setMobileOpen(false);

    toast({
      title: t("calendar.toast.deletedTitle"),
      description: t("calendar.toast.deletedBody", { title: event.title }),
      tone: "rose",
    });
  }

  function toggleFavorite(event: CalendarEvent) {
    setEvents((prev) =>
      prev.map((entry) =>
        entry.id === event.id
          ? { ...entry, favorite: !entry.favorite }
          : entry,
      ),
    );

    toast({
      title: event.favorite
        ? t("calendar.toast.unstarredTitle")
        : t("calendar.toast.starredTitle"),
      description: t(
        event.favorite
          ? "calendar.toast.unstarredBody"
          : "calendar.toast.starredBody",
        { title: event.title },
      ),
      tone: event.favorite ? "slate" : "amber",
    });
  }

  function duplicateEvent(event: CalendarEvent) {
    const date = addDays(event.date, 1);
    const copy: CalendarEvent = {
      ...event,
      id: `ev-${Date.now()}`,
      title: `${event.title} (${t("calendar.editor.copySuffix")})`,
      date,
      createdBy: undefined,
      prepFor: undefined,
    };

    setEvents((prev) => [...prev, copy]);
    revealDate(date);
    setPane({ type: "details", id: copy.id });
    setMobileOpen(true);

    toast({
      title: t("calendar.toast.duplicatedTitle"),
      description: t("calendar.toast.duplicatedBody", {
        title: event.title,
        date: formatDayShort(date, locale),
      }),
      tone: "violet",
    });
  }

  async function copyLink(event: CalendarEvent) {
    if (!event.videoLink) return;

    try {
      await navigator.clipboard.writeText(event.videoLink);
    } catch {
      // Clipboard access can be blocked; the toast still confirms the action.
    }

    toast({
      title: t("calendar.toast.linkTitle"),
      description: t("calendar.toast.linkBody"),
      tone: "mint",
    });
  }

  function planDay() {
    const day = events.filter((event) => event.date === selected);
    const slot = findFreeSlot(day, 45, { from: 9 * 60, to: 18 * 60 });

    if (slot === null) {
      toast({
        title: t("calendar.aria.noRoomTitle"),
        description: t("calendar.aria.noRoomBody"),
        tone: "amber",
      });
      return;
    }

    const focus: CalendarEvent = {
      id: `ev-aria-${Date.now()}`,
      title: t("calendar.aria.focusTitle"),
      date: selected,
      startMinutes: slot,
      endMinutes: slot + 45,
      kind: "focus",
      location: "",
      attendees: [],
      notes: t("calendar.aria.focusNotes"),
      reminder: "none",
      favorite: false,
      createdBy: "aria",
    };

    setEvents((prev) => [...prev, focus]);

    toast({
      title: t("calendar.toast.ariaTitle"),
      description: t("calendar.toast.ariaBody", {
        time: formatTime(slot, locale),
      }),
      tone: "violet",
    });
  }

  function addPrep(event: CalendarEvent) {
    if (events.some((entry) => entry.prepFor === event.id)) return;

    const day = events.filter((entry) => entry.date === event.date);
    const slot = findSlotBefore(day, event.startMinutes, 30, {
      earliest: 8 * 60,
    });

    if (slot === null) {
      toast({
        title: t("calendar.aria.noPrepRoomTitle"),
        description: t("calendar.aria.noPrepRoomBody"),
        tone: "amber",
      });
      return;
    }

    const prep: CalendarEvent = {
      id: `ev-prep-${Date.now()}`,
      title: t("calendar.aria.prepTitle", { title: event.title }),
      date: event.date,
      startMinutes: slot,
      endMinutes: slot + 30,
      kind: "focus",
      location: "",
      attendees: [],
      notes: t("calendar.aria.prepNotes", { title: event.title }),
      reminder: "none",
      favorite: false,
      createdBy: "aria",
      prepFor: event.id,
    };

    setEvents((prev) => [...prev, prep]);

    toast({
      title: t("calendar.toast.prepTitle"),
      description: t("calendar.toast.prepBody", { title: event.title }),
      tone: "mint",
    });
  }

  function renderPane(): ReactNode {
    if (pane.type === "editor") {
      return (
        <EventEditor
          key={`${pane.mode}-${pane.token}`}
          mode={pane.mode}
          initial={pane.draft}
          onSave={saveDraft}
          onCancel={() => {
            if (pane.mode === "edit" && pane.draft.id) {
              setPane({ type: "details", id: pane.draft.id });
            } else {
              setPane({ type: "day" });
            }
          }}
          onDelete={
            pane.mode === "edit" && pane.draft.id
              ? () => {
                  const target = events.find(
                    (event) => event.id === pane.draft.id,
                  );
                  if (target) deleteEvent(target);
                }
              : undefined
          }
          onBack={() => setMobileOpen(false)}
        />
      );
    }

    if (pane.type === "details") {
      const event = events.find((entry) => entry.id === pane.id);

      if (event) {
        return (
          <EventDetails
            event={event}
            hasPrep={events.some((entry) => entry.prepFor === event.id)}
            onBack={() => {
              setPane({ type: "day" });
              setMobileOpen(false);
            }}
            onEdit={openEdit}
            onDuplicate={duplicateEvent}
            onDelete={deleteEvent}
            onToggleFavorite={toggleFavorite}
            onCopyLink={(target) => void copyLink(target)}
            onAddPrep={addPrep}
          />
        );
      }
    }

    return (
      <DaySummary
        date={selected}
        events={dayEvents}
        ariaPlanned={ariaPlanned}
        onBack={() => setMobileOpen(false)}
        onSelectEvent={selectEvent}
        onCreate={() => openCreate(selected, 9 * 60)}
        onPlan={planDay}
      />
    );
  }

  return (
    <section className="panel flex min-h-[640px] flex-col overflow-hidden lg:min-h-0 lg:flex-1">
      <CalendarToolbar
        view={view}
        periodLabel={periodLabel}
        count={periodEvents.length}
        todayEvents={todayEvents.length}
        focusMinutes={focusMinutes(todayEvents)}
        prepCount={todayEvents.filter((event) => event.favorite).length}
        onView={changeView}
        onToday={goToday}
        onPrev={() => navigate(-1)}
        onNext={() => navigate(1)}
        onNew={startNewEvent}
      />

      <div className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden lg:grid-cols-[188px_minmax(0,1fr)_320px]">
        <aside className="scroll-thin hidden min-h-0 flex-col gap-2.5 overflow-y-auto border-e border-line bg-[#fbfbff] p-2.5 lg:flex">
          <MiniMonth
            month={anchor}
            selected={selected}
            events={filtered}
            onPrev={() => shiftMonthMini(-1)}
            onNext={() => shiftMonthMini(1)}
            onSelect={selectDate}
          />

          <CalendarFilters
            visible={visible}
            starredOnly={starredOnly}
            onToggleKind={toggleKind}
            onToggleStarred={toggleStarred}
          />

          <AriaCard ariaPlanned={ariaPlanned} onPlan={planDay} />
        </aside>

        <div
          className={cn(
            "flex min-h-0 min-w-0 flex-col overflow-hidden",
            mobileOpen && "hidden lg:flex",
          )}
        >
          <div className="no-scrollbar flex shrink-0 items-center gap-1 overflow-x-auto border-b border-line bg-white px-2 py-1.5 lg:hidden">
            {eventKinds.map((kind) => {
              const active = visible[kind];

              return (
                <button
                  key={kind}
                  type="button"
                  onClick={() => toggleKind(kind)}
                  aria-pressed={active}
                  className={cn(
                    "flex h-7 shrink-0 items-center gap-1 rounded-lg px-2 text-[10.5px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25",
                    active
                      ? "bg-[#f1f3fb] text-ink"
                      : "text-ink-muted line-through opacity-70",
                  )}
                >
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      active ? kindDotClass[kind] : "bg-[#d7d9e6]",
                    )}
                  />
                  {t(kindLabelKey[kind])}
                </button>
              );
            })}

            <button
              type="button"
              onClick={toggleStarred}
              aria-pressed={starredOnly}
              className={cn(
                "ms-auto flex h-7 shrink-0 items-center gap-1 rounded-lg px-2 text-[10.5px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25",
                starredOnly
                  ? "bg-[#fdf4e3] text-[#b77c14]"
                  : "text-ink-soft",
              )}
            >
              <Star
                className={cn(
                  "size-3",
                  starredOnly && "fill-[#e0a63c] text-[#e0a63c]",
                )}
              />
              {t("calendar.rail.starred")}
            </button>
          </div>

          {view === "month" ? (
            <MonthView
              anchor={anchor}
              selected={selected}
              events={filtered}
              onSelectDate={selectDate}
              onOpenDay={openDay}
              onCreate={(date) => openCreate(date, 9 * 60)}
              onSelectEvent={selectEvent}
            />
          ) : (
            <>
              <div className="flex min-h-0 flex-1 flex-col lg:hidden">
                <MobileDay
                  date={selected}
                  events={filtered}
                  ariaPlanned={ariaPlanned}
                  onSelectDate={(date) => {
                    revealDate(date);
                    setPane({ type: "day" });
                    setMobileOpen(false);
                  }}
                  onShiftWeek={shiftWeekMobile}
                  onSelectEvent={selectEvent}
                  onCreate={() => openCreate(selected, 9 * 60)}
                  onPlan={planDay}
                />
              </div>

              <div className="hidden min-h-0 flex-1 flex-col lg:flex">
                <TimeGrid
                  days={view === "day" ? [anchor] : weekDates(anchor)}
                  events={filtered}
                  selected={selected}
                  onSelectDate={(date) => {
                    revealDate(date);
                    setPane({ type: "day" });
                  }}
                  onSelectEvent={selectEvent}
                  onSlot={(date, minutes) => openCreate(date, minutes)}
                />
              </div>
            </>
          )}
        </div>

        <div
          className={cn(
            "min-h-0 min-w-0 overflow-hidden border-line lg:border-s",
            !mobileOpen && "hidden lg:block",
          )}
        >
          {renderPane()}
        </div>
      </div>
    </section>
  );
}
