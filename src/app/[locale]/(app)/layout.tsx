import type { ReactNode } from "react";
import { getMockData } from "@/lib/mock";
import { resolveLocale } from "@/i18n/server";
import { Sidebar } from "@/components/shell/sidebar";
import { MobileNav } from "@/components/shell/mobile-nav";
import { AuthProvider, AuthGate } from "@/components/shell/auth-context";

export default async function AppLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale = resolveLocale(locale);
  const data = getMockData(resolvedLocale);

  const counts: Record<string, number | undefined> = {
    "/email": data.unreadCount,
    "/calendar": data.favouriteEvents.length,
    "/tasks": data.dueSoonTasks.length,
  };

  return (
    <AuthProvider locale={resolvedLocale}>
      <AuthGate locale={resolvedLocale}>
        <div className="app-surface min-h-dvh lg:h-dvh lg:overflow-hidden print:h-auto print:min-h-0 print:bg-white">
          <div className="mx-auto flex w-full max-w-[1880px] items-stretch gap-4 p-3 sm:p-4 lg:h-full lg:gap-5 print:block print:h-auto print:max-w-none print:p-0">
            <Sidebar focusItems={data.focusItems} counts={counts} />

            <div className="flex min-w-0 flex-1 flex-col gap-3 sm:gap-4 lg:min-h-0 print:block print:min-h-0">
              <MobileNav focusItems={data.focusItems} counts={counts} />

              <main
                id="main-content"
                className="flex min-h-0 flex-1 flex-col gap-3 sm:gap-4 print:block print:min-h-0"
              >
                {children}
              </main>
            </div>
          </div>
        </div>
      </AuthGate>
    </AuthProvider>
  );
}
