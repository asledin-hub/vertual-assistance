import type { Locale } from "@/i18n/config";
import type { NotificationItem } from "@/lib/types";

const notificationsByLocale: Record<Locale, NotificationItem[]> = {
  en: [
    {
      id: "nt-1",
      title: "Marcus needs an approval",
      body: "Invoice #2043 expires today at 2:00 PM.",
      time: "5 min ago",
      kind: "email",
      unread: true,
    },
    {
      id: "nt-2",
      title: "Prep reminder",
      body: "Client onboarding starts in 40 minutes. Notes and agenda are ready.",
      time: "25 min ago",
      kind: "event",
      unread: true,
    },
    {
      id: "nt-3",
      title: "3 tasks due in 48 hours",
      body: "I've ordered them by impact so the first one is the easy win.",
      time: "1 hour ago",
      kind: "task",
      unread: true,
    },
    {
      id: "nt-4",
      title: "Your weekly recap is ready",
      body: "You saved 4h 20m this week. See where it went.",
      time: "3 hours ago",
      kind: "insight",
      unread: false,
    },
  ],
  ar: [
    {
      id: "nt-1",
      title: "Marcus يحتاج موافقة",
      body: "تنتهي الفاتورة #2043 اليوم الساعة 2:00 م.",
      time: "قبل 5 دقائق",
      kind: "email",
      unread: true,
    },
    {
      id: "nt-2",
      title: "تذكير بالتحضير",
      body: "يبدأ تعريف العميل خلال 40 دقيقة. الملاحظات والأجندة جاهزة.",
      time: "قبل 25 دقيقة",
      kind: "event",
      unread: true,
    },
    {
      id: "nt-3",
      title: "3 مهام مستحقة خلال 48 ساعة",
      body: "رتّبتها حسب الأثر لتكون الأولى مكسبًا سهلًا.",
      time: "قبل ساعة",
      kind: "task",
      unread: true,
    },
    {
      id: "nt-4",
      title: "ملخّصك الأسبوعي جاهز",
      body: "وفّرت 4 س 20 د هذا الأسبوع. تعرّف على أين ذهبت.",
      time: "قبل 3 ساعات",
      kind: "insight",
      unread: false,
    },
  ],
  fr: [
    {
      id: "nt-1",
      title: "Marcus attend une validation",
      body: "La facture n°2043 expire aujourd'hui à 14h00.",
      time: "il y a 5 min",
      kind: "email",
      unread: true,
    },
    {
      id: "nt-2",
      title: "Rappel de préparation",
      body: "L'onboarding client commence dans 40 minutes. Notes et ordre du jour sont prêts.",
      time: "il y a 25 min",
      kind: "event",
      unread: true,
    },
    {
      id: "nt-3",
      title: "3 tâches dues sous 48 h",
      body: "Je les ai classées par impact pour que la première soit un gain facile.",
      time: "il y a 1 h",
      kind: "task",
      unread: true,
    },
    {
      id: "nt-4",
      title: "Votre récap hebdomadaire est prêt",
      body: "Vous avez gagné 4 h 20 cette semaine. Voyez où cela est allé.",
      time: "il y a 3 h",
      kind: "insight",
      unread: false,
    },
  ],
};

export function getNotifications(locale: Locale): NotificationItem[] {
  return notificationsByLocale[locale];
}
