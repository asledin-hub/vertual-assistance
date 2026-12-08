"use client";

import {
  createContext,
  useContext,
  useMemo,
  type ReactNode,
} from "react";
import type { Locale } from "./config";
import type { Dictionary } from "./en";
import { interpolate } from "./interpolate";

type Dir = "ltr" | "rtl";

export type I18nValue = {
  locale: Locale;
  dir: Dir;
  dict: Dictionary;
  t: (
    key: keyof Dictionary,
    vars?: Record<string, string | number>,
  ) => string;
};

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({
  locale,
  dir,
  dict,
  children,
}: {
  locale: Locale;
  dir: Dir;
  dict: Dictionary;
  children: ReactNode;
}) {
  const value = useMemo<I18nValue>(
    () => ({
      locale,
      dir,
      dict,
      t: (key, vars) => interpolate(String(dict[key]), vars),
    }),
    [locale, dir, dict],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used inside <I18nProvider>");
  }
  return context;
}

/** Removes the leading locale segment from a pathname. */
export function stripLocale(pathname: string, locale: string): string {
  const prefix = `/${locale}`;
  if (pathname === prefix) return "";
  if (pathname.startsWith(`${prefix}/`)) return pathname.slice(prefix.length);
  return pathname;
}
