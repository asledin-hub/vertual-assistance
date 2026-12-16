import type { Company, UserProfile } from "@/lib/types";

export type MockSession = {
  user: UserProfile;
  company: Company;
  expires: string;
};

const SESSION_KEY = "aria_mock_session";

export function readMockSession(): MockSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as MockSession;
  } catch {
    return null;
  }
}

export function writeMockSession(session: MockSession): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearMockSession(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(SESSION_KEY);
}
