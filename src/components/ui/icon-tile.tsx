import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { toneStyles, type Tone } from "@/lib/tone";

const sizes = {
  sm: "size-8 rounded-[10px]",
  md: "size-10 rounded-xl",
  lg: "size-[52px] rounded-2xl",
} as const;

export function IconTile({
  children,
  tone = "blue",
  size = "md",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  size?: keyof typeof sizes;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center",
        sizes[size],
        toneStyles[tone].soft,
        className,
      )}
    >
      {children}
    </span>
  );
}
