import type { Locale } from "@/i18n/config";
import type { Company, UserProfile, AccountRole } from "@/lib/types";

export const company: Company = {
  id: "company_northwind",
  name: "Northwind Studio",
  slug: "northwind",
};

const users: Record<Locale, { admin: UserProfile; member: UserProfile }> = {
  en: {
    admin: {
      id: "user_alex_morgan",
      companyId: company.id,
      accountRole: "admin",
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
    member: {
      id: "user_sam_lee",
      companyId: company.id,
      accountRole: "member",
      name: "Sam Lee",
      firstName: "Sam",
      role: "Operations Manager",
      email: "sam@northwind.studio",
      initials: "SL",
      greeting: "Good morning, Sam",
      headline: "Your day is clear and ready.",
      support: "Your priorities are lined up. Focus on what matters most.",
      dateLabel: "Monday, 7 December",
      lastSync: "8:30 AM",
    },
  },
  ar: {
    admin: {
      id: "user_alex_morgan",
      companyId: company.id,
      accountRole: "admin",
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
    member: {
      id: "user_sam_lee",
      companyId: company.id,
      accountRole: "member",
      name: "سام لي",
      firstName: "سام",
      role: "مدير العمليات",
      email: "sam@northwind.studio",
      initials: "SL",
      greeting: "صباح الخير، سام",
      headline: "يومك واضح وجاهز.",
      support: "أولوياتك مرتبة. ركّز على الأهم.",
      dateLabel: "الاثنين، 7 ديسمبر",
      lastSync: "8:30 ص",
    },
  },
  fr: {
    admin: {
      id: "user_alex_morgan",
      companyId: company.id,
      accountRole: "admin",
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
    member: {
      id: "user_sam_lee",
      companyId: company.id,
      accountRole: "member",
      name: "Sam Lee",
      firstName: "Sam",
      role: "Responsable des opérations",
      email: "sam@northwind.studio",
      initials: "SL",
      greeting: "Bonjour, Sam",
      headline: "Votre journée est claire et prête.",
      support:
        "Vos priorités sont en place. Concentrez-vous sur l'essentiel.",
      dateLabel: "Lundi 7 décembre",
      lastSync: "8h30",
    },
  },
};

/** Current mock session user. Defaults to admin; pass "member" for the demo member user. */
export function getUser(locale: Locale, accountRole: AccountRole = "admin"): UserProfile {
  return users[locale][accountRole as "admin" | "member"];
}

export function getUsers(locale: Locale): UserProfile[] {
  const scoped = users[locale];
  return [scoped.admin, scoped.member];
}

export function getCompany(): Company {
  return company;
}
