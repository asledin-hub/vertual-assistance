import type { Locale } from "@/i18n/config";
import type { UserProfile } from "@/lib/types";

const users: Record<Locale, UserProfile> = {
  en: {
    name: "Alex Morgan",
    firstName: "Alex",
    role: "Founder, Northwind Studio",
    email: "alex@northwind.studio",
    initials: "AM",
    greeting: "Good morning, Alex",
    headline: "Your assistant has the day under control.",
    support: "Three things need you today. Everything else is already handled.",
    dateLabel: "Monday, 7 December",
    lastSync: "8:30 AM",
  },
  ar: {
    name: "أليكس مورغان",
    firstName: "أليكس",
    role: "مؤسس، Northwind Studio",
    email: "alex@northwind.studio",
    initials: "AM",
    greeting: "صباح الخير، أليكس",
    headline: "مساعدك يمسك بزمام اليوم.",
    support: "ثلاثة أمور تحتاجك اليوم. وكل ما عداها تمت معالجته بالفعل.",
    dateLabel: "الاثنين، 7 ديسمبر",
    lastSync: "8:30 ص",
  },
  fr: {
    name: "Alex Morgan",
    firstName: "Alex",
    role: "Fondateur, Northwind Studio",
    email: "alex@northwind.studio",
    initials: "AM",
    greeting: "Bonjour, Alex",
    headline: "Votre assistant a la journée sous contrôle.",
    support:
      "Trois choses vous attendent aujourd'hui. Tout le reste est déjà géré.",
    dateLabel: "Lundi 7 décembre",
    lastSync: "8h30",
  },
};

export function getUser(locale: Locale): UserProfile {
  return users[locale];
}
