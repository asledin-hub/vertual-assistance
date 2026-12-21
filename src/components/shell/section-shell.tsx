import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Scrollable page body used by every section route so the shell can stay
 * locked to the viewport on desktop while long pages scroll internally.
 */
export function SectionShell({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "scroll-thin flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto pb-1 pr-0.5 sm:gap-4 xl:pr-1 print:flex-none print:h-auto print:overflow-visible",
        className,
      )}
    >
      {children}
    </div>
  );
}
