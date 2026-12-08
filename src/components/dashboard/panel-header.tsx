import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { toneStyles, type Tone } from "@/lib/tone";
import { IconTile } from "@/components/ui/icon-tile";

export function PanelHeader({
  icon,
  tone,
  title,
  subtitle,
  count,
  countLabel,
}: {
  icon: ReactNode;
  tone: Tone;
  title: string;
  subtitle: string;
  count: number;
  countLabel: string;
}) {
  return (
    <div className="flex shrink-0 items-start justify-between gap-3 px-4 pt-4 sm:px-5 sm:pt-5">
      <div className="flex min-w-0 items-center gap-2.5">
        <IconTile tone={tone} size="md">
          {icon}
        </IconTile>
        <div className="min-w-0">
          <h2 className="truncate text-[13px] font-bold tracking-tight text-ink">
            {title}
          </h2>
          <p className="truncate text-[11px] text-ink-muted">{subtitle}</p>
        </div>
      </div>

      <div className="shrink-0 text-end">
        <p
          className={cn(
            "font-display text-[21px] font-extrabold leading-none tracking-[-0.03em]",
            toneStyles[tone].text,
          )}
        >
          {count}
        </p>
        <p className="mt-1 text-[9.5px] font-bold uppercase tracking-[0.09em] text-ink-muted">
          {countLabel}
        </p>
      </div>
    </div>
  );
}