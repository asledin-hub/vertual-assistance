import { defaultLocale } from "@/i18n/config";
import { getUser } from "@/lib/mock/user";
import type { UserProfile } from "@/lib/types";

export type Session = {
  user: UserProfile;
  expires: string;
};

/**
 * Phase 1 mock session.
 *
 * Phase 2 replaces this single function with Auth.js (`auth()`), keeping the
 * `{ user }` shape so every server component keeps working unchanged.
 */
export async function getSession(): Promise<Session> {
  return {
    user: getUser(defaultLocale),
    expires: "2027-01-01T00:00:00.000Z",
  };
}
