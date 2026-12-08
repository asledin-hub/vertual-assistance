import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { toneStyles, type Tone } from "@/lib/tone";

export function StatTile({
  icon,
  label,
  value,
  hint,
  tone = "blue",
  className,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  hint: string;
  tone?: Tone;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-2xl border border-white bg-white/85 p-3.5 shadow-card backdrop-blur-sm sm:p-4",
        className,
      )}
    >
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-xl",
          toneStyles[tone].soft,
        )}
      >
        {icon}
      </span>

      <div className="min-w-0">
        <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-ink-muted">
          {label}
        </p>
        <p className="mt-0.5 font-display text-[22px] font-extrabold leading-none tracking-[-0.03em] text-ink">
          {value}
        </p>
        <p className="mt-1 truncate text-[10.5px] font-medium text-ink-soft">
          {hint}
        </p>
      </div>
    </div>
  );
}
