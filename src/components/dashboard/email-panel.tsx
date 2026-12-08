"use client";

import { Mail } from "lucide-react";
import type { Email } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useFitCount } from "@/hooks/use-fit-count";
import { Panel } from "@/components/ui/panel";
import { Avatar } from "@/components/ui/avatar";
import { useToast } from "@/components/ui/toast";
import { useI18n } from "@/i18n/provider";
import { PanelHeader } from "./panel-header";
import { PanelFooter } from "./panel-footer";

const ROW_HEIGHT = 58;

export function EmailPanel({
  items,
  className,
}: {
  items: Email[];
  className?: string;
}) {
  const { ref, fit } = useFitCount(items.length, ROW_HEIGHT);
  const { toast } = useToast();
  const { t } = useI18n();

  const urgentCount = items.filter((email) => email.urgent).length;
  const visible = items.slice(0, fit);

  return (
    <Panel
      className={cn(
        "animate-fade-up overflow-hidden [animation-delay:60ms]",
        className,
      )}
    >
      <PanelHeader
        icon={<Mail className="size-[18px]" />}
        tone="blue"
        title={t("panel.email.title")}
        subtitle={t("panel.email.subtitle", { count: items.length })}
        count={urgentCount}
        countLabel={t("panel.email.countLabel")}
      />

      <p className="px-4 pt-2.5 text-[11.5px] leading-relaxed text-ink-soft sm:px-5">
        {t("panel.email.description")}
      </p>

      <div ref={ref} className="mt-1.5 min-h-0 flex-1 overflow-hidden px-1.5">
        <ul>
          {visible.map((email) => (
            <li key={email.id}>
              <button
                type="button"
                onClick={() =>
                  toast({
                    title: email.subject,
                    description: `${email.sender} · ${email.preview}`,
                    tone: email.urgent ? "rose" : "blue",
                  })
                }
                className="group flex h-[58px] w-full items-center gap-2.5 rounded-xl px-2 text-start transition-colors hover:bg-[#f6f7ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
              >
                <Avatar
                  initials={email.initials}
                  tone={email.tone}
                  size="sm"
                />

                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5">
                    <span
                      className={
                        email.unread
                          ? "truncate text-[12.5px] font-bold text-ink"
                          : "truncate text-[12.5px] font-semibold text-ink/85"
                      }
                    >
                      {email.sender}
                    </span>

                    {email.urgent ? (
                      <span
                        title={t("panel.email.urgent")}
                        className="size-1.5 shrink-0 rounded-full bg-[#e0453a]"
                      />
                    ) : null}

                    <span className="ms-auto shrink-0 text-[10px] font-medium text-ink-muted">
                      {email.time}
                    </span>
                  </span>

                  <span className="mt-0.5 block truncate text-[11.5px] text-ink-soft">
                    {email.subject}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <PanelFooter
        href="/email"
        label={t("panel.email.viewAll")}
        shown={visible.length}
        total={items.length}
      />
    </Panel>
  );
}
