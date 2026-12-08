import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { toneStyles, type Tone } from "@/lib/tone";

export function Badge({
  children,
  tone = "blue",
  dot = false,
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  dot?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11.5px] font-semibold",
        toneStyles[tone].soft,
        className,
      )}
    >
      {dot && <span className={cn("size-1.5 rounded-full", toneStyles[tone].dot)} />}
      {children}
    </span>
  );
}
