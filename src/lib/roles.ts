import type { UserProfile } from "./types";

/** Check if the session user has admin access. */
export function isAdmin(session: { user: UserProfile } | null): boolean {
  return session?.user.accountRole === "admin";
}

/** Check if the session user can manage workspace settings. */
export function canEditWorkspace(session: { user: UserProfile } | null): boolean {
  return session?.user.accountRole === "admin";
}

/** Check if the session user can edit team composition/roles. */
export function canEditTeam(session: { user: UserProfile } | null): boolean {
  return session?.user.accountRole === "admin";
}
