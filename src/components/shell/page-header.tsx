import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <header className="flex shrink-0 flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
      <div className="min-w-0">
        {eyebrow ? (
          <p className="mb-1.5 text-[11.5px] font-bold uppercase tracking-[0.16em] text-ink-muted">
            {eyebrow}
          </p>
        ) : null}

        <h1 className="font-display text-[24px] font-extrabold leading-[1.1] tracking-[-0.025em] text-ink sm:text-[28px] xl:text-[30px]">
          {title}
        </h1>

        <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-ink-soft sm:text-[14px]">
          {description}
        </p>
      </div>

      {actions ? (
        <div className="flex items-center justify-end gap-2 sm:shrink-0 print:hidden">
          {actions}
        </div>
      ) : null}
    </header>
  );
}
