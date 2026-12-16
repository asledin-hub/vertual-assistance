"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import type { FocusItem } from "@/lib/types";
import { useI18n } from "@/i18n/provider";
import { Brand } from "./brand";
import { SidebarBody } from "./sidebar-body";

export function MobileNav({
  focusItems,
  counts,
}: {
  focusItems: FocusItem[];
  counts: Record<string, number | undefined>;
}) {
  const [open, setOpen] = useState(false);
  const { t } = useI18n();

  useEffect(() => {
    if (!open) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <>
      <div className="flex items-center justify-between gap-3 lg:hidden print:hidden">
        <Brand variant="dark" />

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={t("nav.openNavigation")}
          aria-expanded={open}
          className="flex size-10 items-center justify-center rounded-xl border border-white/70 bg-white text-ink shadow-[0_10px_30px_-22px_rgba(8,21,60,0.7)] transition-colors hover:bg-lilac focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          <Menu className="size-[18px]" />
        </button>
      </div>

      {open ? (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <button
            type="button"
            aria-label={t("nav.closeNavigation")}
            tabIndex={-1}
            onClick={() => setOpen(false)}
            className="absolute inset-0 h-full w-full cursor-default bg-[#08153c]/45 backdrop-blur-sm animate-fade-in"
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-label={t("nav.navigation")}
            className="absolute inset-y-0 start-0 w-[min(88vw,320px)] p-2"
          >
            <div className="sidebar-glow relative flex h-full flex-col overflow-hidden rounded-[26px] ring-1 ring-white/10 shadow-pop">
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t("nav.closeNavigation")}
                className="absolute end-3 top-3 z-10 flex size-8 items-center justify-center rounded-full bg-white/10 text-white/70 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-soft/70"
              >
                <X className="size-4" />
              </button>

              <SidebarBody
                focusItems={focusItems}
                counts={counts}
                onNavigate={() => setOpen(false)}
                className="pt-6"
              />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
