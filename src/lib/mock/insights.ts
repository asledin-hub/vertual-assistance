import type { Locale } from "@/i18n/config";
import type { Insight, WeekFocusPoint } from "@/lib/types";

const insightsByLocale: Record<Locale, Insight[]> = {
  en: [
    {
      id: "in-1",
      tone: "mint",
      title: "You're ahead of schedule",
      body: "Focus blocks recovered 42 minutes today — the deck is nearly done.",
    },
    {
      id: "in-2",
      tone: "amber",
      title: "Tight handover at 2:00 PM",
      body: "Partnership review starts 15 minutes after your last call. Prep first?",
    },
    {
      id: "in-3",
      tone: "blue",
      title: "3 follow-ups are quiet",
      body: "No reply in 48 hours. Want me to send a friendly nudge?",
    },
  ],
  ar: [
    {
      id: "in-1",
      tone: "mint",
      title: "أنت متقدّم على الجدول",
      body: "استعادت جلسات التركيز 42 دقيقة اليوم — العرض أوشك على الاكتمال.",
    },
    {
      id: "in-2",
      tone: "amber",
      title: "تسليم متقارب الساعة 2:00 م",
      body: "تبدأ مراجعة الشراكة بعد 15 دقيقة من مكالمتك الأخيرة. هل نبدأ بالتحضير؟",
    },
    {
      id: "in-3",
      tone: "blue",
      title: "3 متابعات صامتة",
      body: "لا رد منذ 48 ساعة. هل أرسل تذكيرًا لطيفًا؟",
    },
  ],
  fr: [
    {
      id: "in-1",
      tone: "mint",
      title: "Vous êtes en avance",
      body: "Les blocs de concentration ont récupéré 42 minutes aujourd'hui — la présentation est presque prête.",
    },
    {
      id: "in-2",
      tone: "amber",
      title: "Passage serré à 14h00",
      body: "La revue de partenariat commence 15 minutes après votre dernier appel. On prépare d'abord ?",
    },
    {
      id: "in-3",
      tone: "blue",
      title: "3 relances sans réponse",
      body: "Aucune réponse depuis 48 heures. Je vous rédige un rappel courtois ?",
    },
  ],
};

const weekFocusDays: Record<Locale, string[]> = {
  en: ["M", "T", "W", "T", "F", "S", "S"],
  ar: ["ن", "ث", "ر", "خ", "ج", "س", "ح"],
  fr: ["L", "M", "M", "J", "V", "S", "D"],
};

const insightSummaryByLocale: Record<
  Locale,
  { title: string; body: string; metric: string; metricLabel: string }
> = {
  en: {
    title: "You're ahead of schedule.",
    body: "Focus blocks bought you 42 extra minutes today.",
    metric: "+42 min",
    metricLabel: "recovered this week",
  },
  ar: {
    title: "أنت متقدّم على الجدول.",
    body: "منحتك جلسات التركيز 42 دقيقة إضافية اليوم.",
    metric: "+42 د",
    metricLabel: "مستعادة هذا الأسبوع",
  },
  fr: {
    title: "Vous êtes en avance.",
    body: "Les blocs de concentration vous ont offert 42 minutes de plus aujourd'hui.",
    metric: "+42 min",
    metricLabel: "récupérées cette semaine",
  },
};

const proTips: Record<Locale, string> = {
  en: "Try “move my 4:30 to Friday” — I'll handle the invites and the follow-ups.",
  ar: "جرّب «انقل موعد 4:30 إلى الجمعة» — سأتولّى الدعوات والمتابعات.",
  fr: "Essayez « déplace mon 16h30 à vendredi » — je gère les invitations et les relances.",
};

const focusMinutes = [70, 45, 50, 55, 60, 55, 35];

export function getInsights(locale: Locale): Insight[] {
  return insightsByLocale[locale];
}

export function getWeekFocus(locale: Locale): WeekFocusPoint[] {
  return weekFocusDays[locale].map((day, index) => ({
    day,
    minutes: focusMinutes[index],
  }));
}

export function getInsightSummary(locale: Locale) {
  return insightSummaryByLocale[locale];
}

export function getProTip(locale: Locale): string {
  return proTips[locale];
}

export const focusTodayIndex = 0;
