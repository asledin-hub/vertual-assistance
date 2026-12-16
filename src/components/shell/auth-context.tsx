"use client";

import React, { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";
import { writeMockSession, clearMockSession, readMockSession } from "@/lib/auth-session";
import { getCompany, getUser } from "@/lib/mock/user";
import type { Company, UserProfile } from "@/lib/types";
import { stripLocale } from "@/i18n/provider";
import type { Locale } from "@/i18n/config";

type SessionShape = {
  user: UserProfile;
  company: Company;
  expires: string;
};

type AuthContextValue = {
  session: SessionShape | null;
  loading: boolean;
  login: (user: UserProfile, company: Company) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children, locale }: { children: ReactNode; locale: Locale }) {
  const [session, setSession] = useState<SessionShape | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const stored = readMockSession();
    setSession(stored);
    setLoading(false);
  }, []);

  const doLogin = useCallback(
    (user: UserProfile, company: Company) => {
      const next: SessionShape = {
        user,
        company,
        expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      };
      writeMockSession(next);
      setSession(next);
      router.push(`/${locale}/dashboard`);
    },
    [locale, router],
  );

  const doLogout = useCallback(() => {
    clearMockSession();
    setSession(null);
    router.push(`/${locale}/login`);
  }, [locale, router]);

  // Keep session in sync across tabs (e.g. sign out in another tab)
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== "aria_mock_session") return;
      if (event.newValue === null) {
        setSession(null);
      } else {
        try {
          setSession(JSON.parse(event.newValue));
        } catch {
          setSession(null);
        }
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // Strip locale from pathname for redirect target comparisons (not strictly needed here)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const activePath = stripLocale(pathname ?? "", locale);

  if (loading) {
    return null;
  }

  return (
    <AuthContext.Provider value={{ session, loading: false, login: doLogin, logout: doLogout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useSession() {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error("useSession must be used inside <AuthProvider>");
  }
  return context;
}

export function AuthGate({ children, locale }: { children: ReactNode; locale: Locale }) {
  const { session, loading } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!session) {
      router.replace(`/${locale}/login`);
    }
  }, [session, loading, locale, router]);

  if (loading || !session) return null;

  return <>{children}</>;
}
