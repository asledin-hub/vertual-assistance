"use client";

import { useEffect } from "react";
import { ArrowLeft, Compass } from "lucide-react";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { useI18n } from "@/i18n/provider";

export default function NotFound() {
  const { locale, dir, dict } = useI18n();

  // Not-found renders in Next's error shell; keep <html> in sync.
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  return (
    <div
      id="main-content"
      dir={dir}
      lang={locale}
      className="app-surface flex min-h-dvh flex-col items-center justify-center gap-4 p-6 text-center"
    >
      <span className="flex size-14 items-center justify-center rounded-2xl bg-white text-primary shadow-card">
        <Compass className="size-7" />
      </span>

      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink-muted">
          {dict["notFound.eyebrow"]}
        </p>
        <h1 className="mt-1.5 font-display text-[26px] font-extrabold tracking-[-0.03em] text-ink">
          {dict["notFound.title"]}
        </h1>
        <p className="mt-1.5 max-w-sm text-[13px] leading-relaxed text-ink-soft">
          {dict["notFound.body"]}
        </p>
      </div>

      <LocalizedLink
        href="/dashboard"
        className="inline-flex items-center gap-1.5 rounded-xl bg-ink px-4 py-2.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-navy-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
      >
        <ArrowLeft className="size-3.5 rtl:rotate-180" />
        {dict["notFound.back"]}
      </LocalizedLink>
    </div>
  );
}
