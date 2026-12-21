import type { Locale } from "@/i18n/config";
import { interpolate } from "@/i18n/interpolate";
import { addDays, formatTime, TODAY_ISO } from "@/lib/calendar";
import { dueShort, priorityWeight } from "@/lib/tasks";
import type { AttentionMetric, Email, FocusItem, Task } from "@/lib/types";
import { getEmails } from "./emails";
import { getEvents } from "./events";
import {
  focusTodayIndex,
  getInsights,
  getInsightSummary,
  getProTip,
  getWeekFocus,
} from "./insights";
import { getNotifications } from "./notifications";
import { getTasks } from "./tasks";
import { getUser } from "./user";

const derivedLabels: Record<
  Locale,
  {
    emailsHandled: string;
    eventsToday: string;
    tasksInFlight: string;
    needReply: string;
    needPrep: string;
    dueWithin: string;
    favouriteEvent: string;
    urgentEmail: string;
    dueSoon: string;
    tasksDueIn48: string;
  }
> = {
  en: {
    emailsHandled: "Emails handled",
    eventsToday: "Events today",
    tasksInFlight: "Tasks in flight",
    needReply: "{count} need a reply today",
    needPrep: "{count} need a quick prep",
    dueWithin: "{count} due within 48 hours",
    favouriteEvent: "Favourite event",
    urgentEmail: "Urgent email",
    dueSoon: "Due soon",
    tasksDueIn48: "{count} tasks due in the next 48 hours",
  },
  ar: {
    emailsHandled: "رسائل تمت معالجتها",
    eventsToday: "أحداث اليوم",
    tasksInFlight: "مهام قيد التنفيذ",
    needReply: "{count} تحتاج ردًّا اليوم",
    needPrep: "{count} تحتاج تحضيرًا سريعًا",
    dueWithin: "{count} مستحقة خلال 48 ساعة",
    favouriteEvent: "حدث مميّز",
    urgentEmail: "بريد عاجل",
    dueSoon: "مستحق قريبًا",
    tasksDueIn48: "{count} مهام مستحقة خلال 48 ساعة القادمة",
  },
  fr: {
    emailsHandled: "E-mails traités",
    eventsToday: "Événements aujourd'hui",
    tasksInFlight: "Tâches en cours",
    needReply: "{count} attendent une réponse aujourd'hui",
    needPrep: "{count} demandent une préparation rapide",
    dueWithin: "{count} dues sous 48 heures",
    favouriteEvent: "Événement favori",
    urgentEmail: "E-mail urgent",
    dueSoon: "Bientôt dû",
    tasksDueIn48: "{count} tâches dues dans les 48 prochaines heures",
  },
};

export function getMockData(locale: Locale) {
  const currentUser = getUser(locale);
  const emails = getEmails(locale);
  const allEvents = getEvents(locale);
  const events = allEvents
    .filter((event) => event.date === TODAY_ISO)
    .sort(
      (a, b) =>
        a.startMinutes - b.startMinutes || a.endMinutes - b.endMinutes,
    );
  const tasks = getTasks(locale);
  const notifications = getNotifications(locale);
  const insights = getInsights(locale);
  const weekFocus = getWeekFocus(locale);
  const insightSummary = getInsightSummary(locale);
  const proTip = getProTip(locale);
  const labels = derivedLabels[locale];

  const totalEmailsHandled = 12;
  const totalEventsToday = events.length;
  const totalTasksActive = tasks.filter((task) => !task.done).length;

  const urgentEmails = emails.filter((email) => email.urgent);
  const unreadCount = emails.filter((email) => email.unread).length;

  const favouriteEvents = events.filter((event) => event.favorite);
  const nextEvent = events[0];

  const dueHorizon = addDays(TODAY_ISO, 2);

  const dueSoonTasks = tasks
    .filter(
      (task) =>
        !task.done && task.dueDate !== "" && task.dueDate <= dueHorizon,
    )
    .sort((a, b) => {
      if (a.dueDate !== b.dueDate) return a.dueDate.localeCompare(b.dueDate);
      const aTime = a.dueTime ?? 24 * 60;
      const bTime = b.dueTime ?? 24 * 60;
      if (aTime !== bTime) return aTime - bTime;
      return priorityWeight[a.priority] - priorityWeight[b.priority];
    });

  const undoneTasks = tasks.filter((task) => !task.done);

  const focusEvent = favouriteEvents[0] ?? nextEvent;
  const focusEmail = urgentEmails.find((item) => item.unread) ?? urgentEmails[0];
  const focusTask = dueSoonTasks[0];

  const attentionMetrics: AttentionMetric[] = [
    {
      id: "email",
      label: labels.emailsHandled,
      icon: "mail",
      value: totalEmailsHandled,
      attention: interpolate(labels.needReply, { count: urgentEmails.length }),
      attentionValue: urgentEmails.length,
      href: focusEmail
        ? `/email?email=${encodeURIComponent(focusEmail.id)}`
        : "/email",
      tone: "blue",
    },
    {
      id: "calendar",
      label: labels.eventsToday,
      icon: "calendar",
      value: totalEventsToday,
      attention: interpolate(labels.needPrep, { count: favouriteEvents.length }),
      attentionValue: favouriteEvents.length,
      href: focusEvent
        ? `/calendar?event=${encodeURIComponent(focusEvent.id)}`
        : "/calendar",
      tone: "violet",
    },
    {
      id: "tasks",
      label: labels.tasksInFlight,
      icon: "tasks",
      value: totalTasksActive,
      attention: interpolate(labels.dueWithin, {
        count: dueSoonTasks.length,
      }),
      attentionValue: dueSoonTasks.length,
      href: focusTask
        ? `/tasks?task=${encodeURIComponent(focusTask.id)}`
        : "/tasks",
      tone: "amber",
    },
  ];

  const focusItems: FocusItem[] = [];

  if (focusEvent) {
    focusItems.push({
      id: `focus-${focusEvent.id}`,
      kind: "event",
      eyebrow: labels.favouriteEvent,
      title: focusEvent.title,
      meta: `${formatTime(focusEvent.startMinutes, locale)} · ${focusEvent.location}`,
      time: formatTime(focusEvent.startMinutes, locale),
      tone: "blue",
      href: `/calendar?event=${encodeURIComponent(focusEvent.id)}`,
    });
  }

  if (focusEmail) {
    focusItems.push({
      id: `focus-${focusEmail.id}`,
      kind: "email",
      eyebrow: labels.urgentEmail,
      title: focusEmail.subject,
      meta: `${focusEmail.sender} · ${focusEmail.time}`,
      time: focusEmail.time,
      tone: "rose",
      href: `/email?email=${encodeURIComponent(focusEmail.id)}`,
    });
  }

  if (focusTask) {
    focusItems.push({
      id: `focus-${focusTask.id}`,
      kind: "task",
      eyebrow: labels.dueSoon,
      title: focusTask.title,
      meta: interpolate(labels.tasksDueIn48, { count: dueSoonTasks.length }),
      time: dueShort(focusTask, locale),
      tone: "amber",
      href: `/tasks?task=${encodeURIComponent(focusTask.id)}`,
    });
  }

  function getPanelEmails(): Email[] {
    return [...emails].sort((a, b) => Number(b.urgent) - Number(a.urgent));
  }

  function getPanelTasks(): Task[] {
    return [...tasks].sort((a, b) => {
      if (a.done !== b.done) return Number(a.done) - Number(b.done);
      const aDue = a.dueDate || "9999-99-99";
      const bDue = b.dueDate || "9999-99-99";
      if (aDue !== bDue) return aDue.localeCompare(bDue);
      return priorityWeight[a.priority] - priorityWeight[b.priority];
    });
  }

  return {
    currentUser,
    emails,
    events,
    allEvents,
    tasks,
    notifications,
    insights,
    weekFocus,
    focusTodayIndex,
    insightSummary,
    proTip,
    totalEmailsHandled,
    totalEventsToday,
    totalTasksActive,
    urgentEmails,
    unreadCount,
    favouriteEvents,
    nextEvent,
    dueSoonTasks,
    undoneTasks,
    attentionMetrics,
    focusItems,
    getPanelEmails,
    getPanelTasks,
  };
}

export type MockData = ReturnType<typeof getMockData>;
