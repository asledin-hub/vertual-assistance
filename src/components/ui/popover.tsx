"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type PopoverTriggerState = {
  open: boolean;
  toggle: () => void;
  controls: string;
};

export function Popover({
  trigger,
  children,
  label,
  align = "right",
  panelClassName,
}: {
  trigger: (state: PopoverTriggerState) => ReactNode;
  children: (state: { close: () => void }) => ReactNode;
  label: string;
  align?: "left" | "right";
  panelClassName?: string;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;

    const handlePointer = (event: MouseEvent | TouchEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current
          ?.querySelector<HTMLElement>("button, a, [tabindex]")
          ?.focus();
      }
    };

    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("touchstart", handlePointer);
    document.addEventListener("keydown", handleKey);

    const frame = requestAnimationFrame(() => {
      panelRef.current
        ?.querySelector<HTMLElement>(
          "button, a, input, select, textarea, [tabindex]",
        )
        ?.focus();
    });

    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("touchstart", handlePointer);
      document.removeEventListener("keydown", handleKey);
      cancelAnimationFrame(frame);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <div ref={triggerRef}>
        {trigger({ open, toggle: () => setOpen((value) => !value), controls: panelId })}
      </div>

      {open && (
        <div
          ref={panelRef}
          id={panelId}
          role="dialog"
          aria-label={label}
          tabIndex={-1}
          className={cn(
            "absolute z-50 mt-3 w-[min(92vw,360px)] origin-top overflow-hidden rounded-2xl border border-line bg-white shadow-pop outline-none animate-fade-in",
            align === "right" ? "right-0" : "left-0",
            panelClassName,
          )}
        >
          {children({ close })}
        </div>
      )}
    </div>
  );
}
