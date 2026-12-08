import { cn } from "@/lib/utils";
import { avatarStyles, type Tone } from "@/lib/tone";

const sizes = {
  xs: "size-7 text-[11px]",
  sm: "size-8 text-[11.5px]",
  md: "size-9 text-[12.5px]",
  lg: "size-11 text-[14px]",
} as const;

export function Avatar({
  initials,
  tone = "blue",
  size = "md",
  className,
  ring = false,
}: {
  initials: string;
  tone?: Tone;
  size?: keyof typeof sizes;
  className?: string;
  ring?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-semibold uppercase tracking-[0.02em]",
        sizes[size],
        avatarStyles[tone],
        ring && "ring-2 ring-white",
        className,
      )}
    >
      {initials}
    </span>
  );
}
