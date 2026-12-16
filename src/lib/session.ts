import { defaultLocale } from "@/i18n/config";
import { getCompany, getUser } from "@/lib/mock/user";
import type { Company, UserProfile } from "@/lib/types";

export type Session = {
  user: UserProfile;
  company: Company;
  expires: string;
};

/**
 * Mock session (no DB). Phase 2 replaces this with Auth.js (`auth()`),
 * keeping the `{ user, company }` shape so server components migrate cleanly.
 */
export async function getSession(): Promise<Session> {
  return {
    user: getUser(defaultLocale),
    company: getCompany(),
    expires: "2027-01-01T00:00:00.000Z",
  };
}
