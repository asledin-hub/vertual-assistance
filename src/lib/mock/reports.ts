import type { Locale } from "@/i18n/config";
import {
  type CategoryTotal,
  type FocusPoint,
  type ReportCategory,
  type ReportHighlight,
  type ReportRange,
  sum,
} from "@/lib/reports";
import { addDays, TODAY_ISO } from "@/lib/calendar";

/**
 * Deterministic localized reports demo. The week ending Dec 9, 2026 (Wednesday
 * inside a demo week) is shared with the calendar/tasks mock data.
 */

export interface ReportSnapshot {
  range: ReportRange;
  /** Focus minutes + saved minutes for the last 30 days, oldest first. */
  history: FocusPoint[];
  /** Focus points for the selected range (7d) or week buckets (30d). */
  categories: CategoryTotal[];
  kpis: {
    savedMinutes: number;
    savedDeltaMinutes: number;
    emailsTriaged: number;
    emailsNeedVoice: number;
    meetingsPrepped: number;
    meetingsTotal: number;
    streakDays: number;
    streakBest: number;
  };
  highlights: ReportHighlight[];
}

const CATEGORIES: ReportCategory[] = ["email", "calendar", "tasks", "research"];

const weekMinutes = [70, 45, 50, 55, 60, 55, 35]; // Dec 3..9, focus minutes
const weekSaved = [40, 32, 38, 36, 42, 34, 38]; // minutes saved per day

function buildHistory(): FocusPoint[] {
  // 30 days, oldest first, ending on TODAY_ISO. The last 7 are the demo week.
  const points: FocusPoint[] = [];

  for (let i = 29; i >= 7; i -= 1) {
    const wobble = (i * 7) % 5;
    points.push({
      date: addDays(TODAY_ISO, -i),
      minutes: 30 + wobble * 4,
      savedMinutes: 8 + (wobble % 3) * 3,
    });
  }

  for (let i = 0; i < 7; i += 1) {
    points.push({
      date: addDays(TODAY_ISO, -(6 - i)),
      minutes: weekMinutes[i],
      savedMinutes: weekSaved[i],
    });
  }

  return points;
}

const history = buildHistory();

function categorySplit(minutesTotal: number, savedTotal: number, counts: number[]): Omit<CategoryTotal, "id">[] {
  // Share of focus time; saved time splits in the same proportions.
  const shares = [0.3, 0.22, 0.28, 0.2];
  const totalShares = shares.reduce((a, b) => a + b, 0);

  return shares.map((share, index) => ({
    minutes: Math.round((minutesTotal * share) / totalShares),
    savedMinutes: Math.round((savedTotal * share) / totalShares),
    count: counts[index],
  }));
}

function scopeSlice(range: ReportRange): FocusPoint[] {
  return range === "7d" ? history.slice(-7) : history.slice(-30);
}

const highlightsByLocale: Record<Locale, ReportHighlight[]> = {
  en: [
    {
      id: "rep-1",
      tone: "mint",
      title: "You're ahead of schedule",
      body: "Focus blocks recovered 42 minutes today — the partnership deck is nearly done.",
      href: "/calendar",
      actionLabel: "Open calendar",
      ariaLabel: "Protect a focus block",
      ariaToastTitle: "Focus block proposed",
      ariaToastBody: "Aria suggested protecting a 30-minute block before your next meeting.",
    },
    {
      id: "rep-2",
      tone: "amber",
      title: "Tight handover at 2:00 PM",
      body: "Partnership review starts 15 minutes after your last call. Prep first?",
      href: "/calendar",
      actionLabel: "Prep event",
      ariaLabel: "Prep me",
      ariaToastTitle: "Prep checklist added",
      ariaToastBody: "Aria prepared a short checklist and notes link for the 2:00 PM review.",
    },
    {
      id: "rep-3",
      tone: "blue",
      title: "3 follow-ups are quiet",
      body: "No reply in 48 hours. Want me to send a friendly nudge?",
      href: "/email",
      actionLabel: "Open email",
      ariaLabel: "Draft follow-ups",
      ariaToastTitle: "Follow-ups drafted",
      ariaToastBody: "Aria drafted 3 friendly nudges. Review them in your inbox.",
    },
    {
      id: "rep-4",
      tone: "violet",
      title: "Overdue tasks are piling up",
      body: "Four tasks slipped past their date. Move them onto today's short list.",
      href: "/tasks",
      actionLabel: "Open tasks",
      ariaLabel: "Reschedule",
      ariaToastTitle: "Reschedule suggestion ready",
      ariaToastBody: "Aria suggested moving 4 overdue tasks to today.",
    },
  ],
  ar: [
    {
      id: "rep-1",
      tone: "mint",
      title: "أنت متقدّم على الجدول",
      body: "استعادت جلسات التركيز 42 دقيقة اليوم — عرض الشراكة أوشك على الاكتمال.",
      href: "/calendar",
      actionLabel: "فتح التقويم",
      ariaLabel: "احمِ جلسة تركيز",
      ariaToastTitle: "اقتُرحت جلسة تركيز",
      ariaToastBody: "اقترحت آريا حماية جلسة 30 دقيقة قبل اجتماعك القادم.",
    },
    {
      id: "rep-2",
      tone: "amber",
      title: "تسليم متقارب الساعة 2:00 م",
      body: "تبدأ مراجعة الشراكة بعد 15 دقيقة من مكالمتك الأخيرة. هل نبدأ بالتحضير؟",
      href: "/calendar",
      actionLabel: "تحضير الحدث",
      ariaLabel: "حضّرني",
      ariaToastTitle: "أُضيفت قائمة تحضير",
      ariaToastBody: "جهّزت آريا قائمة تحضير قصيرة وروابط ملاحظات لمراجعة الساعة 2:00 م.",
    },
    {
      id: "rep-3",
      tone: "blue",
      title: "3 متابعات صامتة",
      body: "لا رد منذ 48 ساعة. هل أرسل تذكيرًا لطيفًا؟",
      href: "/email",
      actionLabel: "فتح البريد",
      ariaLabel: "صياغة المتابعات",
      ariaToastTitle: "صُيغت المتابعات",
      ariaToastBody: "صاغت آريا 3 تذكيرات لطيفة. راجعها في بريدك.",
    },
    {
      id: "rep-4",
      tone: "violet",
      title: "مهام متأخرة تتراكم",
      body: "أربع مهام تجاوزت موعدها. انقلها إلى قائمة اليوم القصيرة.",
      href: "/tasks",
      actionLabel: "فتح المهام",
      ariaLabel: "إعادة الجدولة",
      ariaToastTitle: "اقتُرحت إعادة الجدولة",
      ariaToastBody: "اقترحت آريا نقل 4 مهام متأخرة إلى اليوم.",
    },
  ],
  fr: [
    {
      id: "rep-1",
      tone: "mint",
      title: "Vous êtes en avance",
      body: "Les blocs de concentration ont récupéré 42 minutes aujourd'hui — la présentation de partenariat est presque prête.",
      href: "/calendar",
      actionLabel: "Ouvrir le calendrier",
      ariaLabel: "Protéger un créneau",
      ariaToastTitle: "Créneau proposé",
      ariaToastBody: "Aria suggère de protéger un créneau de 30 minutes avant votre prochaine réunion.",
    },
    {
      id: "rep-2",
      tone: "amber",
      title: "Passage serré à 14h00",
      body: "La revue de partenariat commence 15 minutes après votre dernier appel. On prépare d'abord ?",
      href: "/calendar",
      actionLabel: "Préparer l'événement",
      ariaLabel: "Préparez-moi",
      ariaToastTitle: "Checklist de préparation",
      ariaToastBody: "Aria a préparé une checklist et des liens de notes pour la revue de 14h00.",
    },
    {
      id: "rep-3",
      tone: "blue",
      title: "3 relances sans réponse",
      body: "Aucune réponse depuis 48 heures. Je vous rédige un rappel courtois ?",
      href: "/email",
      actionLabel: "Ouvrir les e-mails",
      ariaLabel: "Rédiger les relances",
      ariaToastTitle: "Relances rédigées",
      ariaToastBody: "Aria a rédigé 3 rappels courtois. Vérifiez-les dans votre boîte.",
    },
    {
      id: "rep-4",
      tone: "violet",
      title: "Des tâches en retard s'accumulent",
      body: "Quatre tâches ont dépassé leur date. Déplacez-les sur la liste courte du jour.",
      href: "/tasks",
      actionLabel: "Ouvrir les tâches",
      ariaLabel: "Replanifier",
      ariaToastTitle: "Replanification proposée",
      ariaToastBody: "Aria suggère de déplacer 4 tâches en retard à aujourd'hui.",
    },
  ],
};

export function getReportSnapshot(
  locale: Locale,
  range: ReportRange,
): ReportSnapshot {
  const scope = scopeSlice(range);

  const focusTotal = sum(scope, (point) => point.minutes);
  const savedTotal = sum(scope, (point) => point.savedMinutes);

  const split = categorySplit(
    focusTotal,
    savedTotal,
    range === "7d" ? [84, 34, 22, 18] : [336, 136, 88, 72],
  );

  const categories: CategoryTotal[] = CATEGORIES.map((id, index) => ({
    id,
    ...split[index],
  }));

  return {
    range,
    history,
    categories,
    kpis: {
      savedMinutes: range === "7d" ? 260 : 1040,
      savedDeltaMinutes: range === "7d" ? 38 : 150,
      emailsTriaged: range === "7d" ? 128 : 512,
      emailsNeedVoice: range === "7d" ? 4 : 16,
      meetingsPrepped: range === "7d" ? 14 : 56,
      meetingsTotal: range === "7d" ? 21 : 84,
      streakDays: 6,
      streakBest: range === "7d" ? 12 : 14,
    },
    highlights: highlightsByLocale[locale].slice(0, range === "7d" ? 3 : 4),
  };
}
