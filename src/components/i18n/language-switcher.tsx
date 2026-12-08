"use client";

import { usePathname, useRouter } from "next/navigation";
import { Check, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { Popover } from "@/components/ui/popover";
import { useI18n, stripLocale } from "@/i18n/provider";
import { localeCookie, localeMeta, locales, type Locale } from "@/i18n/config";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, dict } = useI18n();
  const pathname = usePathname();
  const router = useRouter();

  function change(next: Locale) {
    if (next === locale) return;

    document.cookie = `${localeCookie}=${next}; path=/; max-age=31536000; samesite=lax`;

    const rest = stripLocale(pathname || `/${locale}`, locale);
    router.push(`/${next}${rest || "/dashboard"}`);
  }

  return (
    <div className={className}>
      <Popover
        label={dict["language.label"]}
        trigger={({ open, toggle, controls }) => (
          <button
            type="button"
            onClick={toggle}
            aria-expanded={open}
            aria-controls={controls}
            aria-label={dict["language.label"]}
            className="flex h-10 items-center gap-1.5 rounded-full border border-white/70 bg-white/80 px-2.5 text-ink-soft shadow-[0_12px_36px_-30px_rgba(8,21,60,0.65)] backdrop-blur-md transition-colors hover:bg-white hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            <Globe className="size-4" />
            <span className="hidden text-[12px] font-semibold sm:block">
              {localeMeta[locale].native}
            </span>
          </button>
        )}
      >
        {({ close }) => (
          <div className="p-1.5">
            {locales.map((option) => {
              const active = option === locale;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    close();
                    change(option);
                  }}
                  aria-pressed={active}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-start transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
                    active
                      ? "bg-[#edf1ff] text-ink"
                      : "text-ink-soft hover:bg-[#f6f7ff] hover:text-ink",
                  )}
                >
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-white text-[11px] font-bold uppercase text-primary shadow-[0_4px_10px_-6px_rgba(8,21,60,0.4)]">
                    {option}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-semibold">
                      {localeMeta[option].native}
                    </span>
                    <span className="block text-[10.5px] text-ink-muted">
                      {dict[`language.${option}`]}
                    </span>
                  </span>
                  {active ? (
                    <Check className="size-3.5 text-primary" strokeWidth={3} />
                  ) : null}
                </button>
              );
            })}
          </div>
        )}
      </Popover>
    </div>
  );
}
