"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/components/shell/auth-context";
import type { Locale } from "@/i18n/config";

/** Redirects already signed-in users away from the login page. */
export function RedirectIfSignedIn({ locale }: { locale: Locale }) {
  const { session, loading } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (!loading && session) {
      router.replace(`/${locale}/dashboard`);
    }
  }, [loading, session, locale, router]);

  return null;
}
