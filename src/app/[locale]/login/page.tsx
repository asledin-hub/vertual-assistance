import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { readMockSession } from "@/lib/auth-session";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  ListChecks,
  Mail,
  Sparkles,
} from "lucide-react";
import { getDictionary } from "@/i18n";
import { resolveLocale, type LocaleParams } from "@/i18n/server";
import { Brand } from "@/components/shell/brand";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { LoginForm } from "@/components/sections/login-form";
import { AuthProvider } from "@/components/shell/auth-context";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(resolveLocale(locale));

  return {
    title: dict["login.meta.title"],
    description: dict["login.meta.description"],
  };
}

const highlightIcons = [Mail, CalendarDays, ListChecks];
const tagKeys = ["login.tagMail", "login.tagCalendar", "login.tagTasks"] as const;

export default async function LoginPage({ params }: LocaleParams) {
  const { locale } = await params;
  const resolvedLocale = resolveLocale(locale);
  const dict = getDictionary(resolvedLocale);
  const session = readMockSession();

  if (session) {
    redirect(`/${resolvedLocale}/dashboard`);
  }

  return (
    <AuthProvider locale={resolvedLocale}>
      <div
        id="main-content"
        className="app-surface relative flex min-h-dvh flex-col overflow-hidden px-3 py-4 sm:px-6 sm:py-6"
      >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 size-72 rounded-full bg-[#bac0f3]/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-[#799dfc]/20 blur-3xl"
      />

      <header className="relative flex items-center justify-between gap-4">
        <Brand variant="dark" />
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <LocalizedLink
            href="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/75 px-3 py-1.5 text-[11.5px] font-semibold text-ink-soft shadow-[0_12px_30px_-26px_rgba(8,21,60,0.7)] backdrop-blur-sm transition-colors hover:bg-white hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            <ArrowLeft className="size-3 rtl:rotate-180" />
            {dict["login.previewDashboard"]}
          </LocalizedLink>
        </div>
      </header>

      <div className="relative flex flex-1 items-center justify-center py-6 sm:py-8">
        <div className="grid w-full max-w-[980px] overflow-hidden rounded-[28px] border border-white/80 bg-white shadow-[0_50px_120px_-60px_rgba(8,21,60,0.55)] md:grid-cols-[1.02fr_1fr]">
          <section className="sidebar-glow relative hidden flex-col justify-between overflow-hidden p-7 text-white md:flex lg:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full bg-[#7c5cfc]/30 blur-3xl rtl:-left-16 rtl:right-auto"
            />

            <div className="relative">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[10.5px] font-semibold text-white/70 ring-1 ring-white/10">
                <Sparkles className="size-3 text-primary-soft" />
                {dict["login.badge"]}
              </span>

              <h1 className="mt-5 font-display text-[30px] font-extrabold leading-[1.08] tracking-[-0.03em] lg:text-[34px]">
                {dict["login.headline1"]}
                <br />
                <span className="text-[#9fb4ff]">{dict["login.headline2"]}</span>
              </h1>

              <p className="mt-3 max-w-[300px] text-[12.5px] leading-relaxed text-white/55">
                {dict["login.description"]}
              </p>

              <ul className="mt-6 space-y-2.5">
                {dict["login.highlights"].map((label, index) => {
                  const Icon = highlightIcons[index] ?? Mail;
                  return (
                    <li
                      key={label}
                      className="flex items-center gap-2.5 text-[12px] font-medium text-white/75"
                    >
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-white/[0.08] text-primary-soft ring-1 ring-white/10">
                        <Icon className="size-3.5" />
                      </span>
                      {label}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="relative mt-8 rounded-2xl border border-white/10 bg-white/[0.05] p-3.5 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-white/40">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-2 animate-pulse-soft rounded-full bg-[#40c080]" />
                  <span className="relative inline-flex size-2 rounded-full bg-[#40c080]" />
                </span>
                {dict["login.allSystems"]}
              </div>

              <p className="mt-2 text-[13px] font-semibold text-white/90">
                {dict["login.threeThings"]}
              </p>
              <p className="mt-0.5 text-[11px] text-white/45">
                {dict["login.everythingHandled"]}
              </p>

              <div className="mt-3 flex items-center gap-1.5">
                {tagKeys.map((key) => (
                  <span
                    key={key}
                    className="flex items-center gap-1 rounded-full bg-white/[0.07] px-2 py-1 text-[9.5px] font-semibold text-white/60"
                  >
                    <Check className="size-2.5 text-[#7ee2b8]" strokeWidth={3} />
                    {dict[key]}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section className="p-5 sm:p-7 lg:p-9">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-muted">
              {dict["login.welcomeBack"]}
            </p>
            <h2 className="mt-1.5 font-display text-[24px] font-extrabold leading-tight tracking-[-0.025em] text-ink">
              {dict["login.signInTitle"]}
            </h2>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-soft">
              {dict["login.signInSubtitle"]}
            </p>

            <div className="mt-5">
              <LoginForm />
            </div>

            <div className="mt-5 flex items-center gap-3">
              <span className="h-px flex-1 bg-line" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                {dict["login.demoCredentials"]}
              </span>
              <span className="h-px flex-1 bg-line" />
            </div>

            <div className="mt-4 flex items-start gap-2 rounded-xl bg-[#f8f9ff] p-3">
              <Sparkles className="mt-0.5 size-3.5 shrink-0 text-[#7250e8]" />
              <p className="text-[10.5px] leading-relaxed text-ink-soft">
                {dict["login.previewNote"]}
              </p>
            </div>
          </section>
        </div>
      </div>

      <footer className="relative flex flex-wrap items-center justify-center gap-x-3 gap-y-1 pb-1 text-center text-[10.5px] font-medium text-ink-muted">
        <span>{dict["login.copyright"]}</span>
        <span className="size-0.5 rounded-full bg-ink-muted" />
        <span>{dict["login.calmByDesign"]}</span>
        <span className="size-0.5 rounded-full bg-ink-muted" />
        <span>{dict["login.mockData"]}</span>
      </footer>
      </div>
    </AuthProvider>
  );
}
