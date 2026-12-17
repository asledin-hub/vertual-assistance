import type { Locale } from "@/i18n/config";
import type { Company, UserProfile, AccountRole } from "@/lib/types";

export const company: Company = {
  id: "company_northwind",
  name: "Northwind Studio",
  slug: "northwind",
};

// Admin emails that get admin access role (case-insensitive)
const ADMIN_EMAILS = ["alex@northwind.studio"];

// Generate user with version for optimistic locking
function createUser(
  base: Omit<UserProfile, "version">,
  version = 1,
): UserProfile {
  return { ...base, version };
}

const baseUsers: Record<Locale, { admin: Omit<UserProfile, "version">; member: Omit<UserProfile, "version"> }> = {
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

const users: Record<Locale, { admin: UserProfile; member: UserProfile }> = {
  en: {
    admin: createUser(baseUsers.en.admin, 1),
    member: createUser(baseUsers.en.member, 1),
  },
  ar: {
    admin: createUser(baseUsers.ar.admin, 1),
    member: createUser(baseUsers.ar.member, 1),
  },
  fr: {
    admin: createUser(baseUsers.fr.admin, 1),
    member: createUser(baseUsers.fr.member, 1),
  },
};

/** Current mock session user. Defaults to admin; pass "member" for the demo member user. */
export function getUser(locale: Locale, accountRole: AccountRole = "admin"): UserProfile {
  return users[locale][accountRole as "admin" | "member"];
}

/** Get user by email (for login flow - role determined by email) */
export function getUserByEmail(locale: Locale, email: string): UserProfile | null {
  const normalizedEmail = email.toLowerCase().trim();
  const scoped = users[locale];
  const allUsers = [scoped.admin, scoped.member];
  return allUsers.find((u) => u.email.toLowerCase() === normalizedEmail) ?? null;
}

/** Determine account role from email (for login flow) */
export function getAccountRoleFromEmail(email: string): AccountRole {
  const normalizedEmail = email.toLowerCase().trim();
  return ADMIN_EMAILS.includes(normalizedEmail) ? "admin" : "member";
}

export function getUsers(locale: Locale): UserProfile[] {
  const scoped = users[locale];
  return [scoped.admin, scoped.member];
}

export function getCompany(): Company {
  return company;
}

/** Add a new team member (admin only) - returns new user with incremented version */
export function addTeamMember(
  locale: Locale,
  input: { name: string; email: string; role: string; accountRole: AccountRole },
): UserProfile {
  const id = `user_${input.email.split("@")[0].toLowerCase().replace(/[^a-z0-9]/g, "_")}_${Date.now()}`;
  const initials = input.name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w.charAt(0))
    .join("")
    .toUpperCase();

  const newUser: UserProfile = {
    id,
    companyId: company.id,
    accountRole: input.accountRole,
    name: input.name,
    firstName: input.name.trim().split(/\s+/)[0],
    role: input.role,
    email: input.email.toLowerCase(),
    initials,
    greeting: `Good morning, ${input.name.trim().split(/\s+/)[0]}`,
    headline: "Welcome to the team!",
    support: "Your priorities are lined up. Focus on what matters most.",
    dateLabel: new Date().toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    }),
    lastSync: new Date().toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    }),
    version: 1,
  };

  // Add to mock store for this locale
  users[locale][input.accountRole as "admin" | "member"] = newUser;
  return newUser;
}

/** Remove a team member by ID (admin only) */
export function removeTeamMember(locale: Locale, userId: string): boolean {
  const scoped = users[locale];
  const adminKey = scoped.admin.id === userId ? "admin" : null;
  const memberKey = scoped.member.id === userId ? "member" : null;

  if (adminKey) {
    // Can't remove the last admin
    return false;
  }
  if (memberKey) {
    // Reset to base member (or remove entirely - here we reset to base)
    users[locale].member = createUser(baseUsers[locale].member, scoped.member.version + 1);
    return true;
  }
  return false;
}

/** Update team member (admin only) - returns updated user or null if conflict */
export function updateTeamMember(
  locale: Locale,
  userId: string,
  updates: Partial<Pick<UserProfile, "name" | "role" | "accountRole">>,
  expectedVersion: number,
): UserProfile | null {
  const scoped = users[locale];
  const allUsers = [scoped.admin, scoped.member];
  const index = allUsers.findIndex((u) => u.id === userId);
  if (index === -1) return null;

  const user = allUsers[index];
  if (user.version !== expectedVersion) return null; // Conflict!

  const updated = { ...user, ...updates, version: user.version + 1 };

  if (user.accountRole === "admin") {
    users[locale].admin = updated;
  } else {
    users[locale].member = updated;
  }
  return updated;
}
