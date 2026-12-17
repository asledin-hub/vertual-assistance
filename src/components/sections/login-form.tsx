"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff, Loader2, LockKeyhole, Mail } from "lucide-react";
import { useI18n } from "@/i18n/provider";
import { useToast } from "@/components/ui/toast";
import { useSession } from "@/components/shell/auth-context";
import { getCompany, getUser } from "@/lib/mock/user";

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const { locale, t } = useI18n();
  const { login } = useSession();
  const [email, setEmail] = useState("alex@northwind.studio");
  const [password, setPassword] = useState("aria-demo");
  const [showPassword, setShowPassword] = useState(false);
  const [pending, setPending] = useState(false);
  const [selectedRole, setSelectedRole] = useState<"admin" | "member">("admin");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    setPending(true);
    toast({
      title: t("login.form.welcomeTitle"),
      description: t("login.form.welcomeBody"),
      tone: "mint",
    });

    const user = getUser(locale, selectedRole);
    const company = getCompany();

    window.setTimeout(() => {
      login(user, company);
    }, 650);
  }

  function handleForgotPassword() {
    toast({
      title: t("login.form.forgotTitle"),
      description: t("login.form.forgotBody"),
      tone: "blue",
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5">
      <div>
        <label
          htmlFor="email"
          className="mb-1.5 block text-[11.5px] font-bold uppercase tracking-[0.08em] text-ink-muted"
        >
          {t("login.form.workEmail")}
        </label>
        <div className="relative">
          <Mail className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted" />
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="h-11 w-full rounded-xl border border-line bg-[#f8f9ff] ps-9 pe-3 text-[13.5px] text-ink placeholder:text-ink-muted transition-colors focus:border-primary/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/15"
            placeholder={t("login.form.emailPlaceholder")}
          />
        </div>
      </div>

      <div className="mb-3 flex items-center gap-2">
        <label
          htmlFor="role-selector"
          className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.08em] text-ink-muted"
        >
          {t("login.form.accountRole")}
        </label>
        <select
          id="role-selector"
          value={selectedRole}
          onChange={(event) => setSelectedRole(event.target.value as "admin" | "member")}
          className="ml-2 rounded-xl border border-line bg-[#f8f9ff] ps-3 pe-8 text-[12px] text-ink focus:border-primary/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/15 appearance-none"
        >
          <option value="admin">{t("common.roleAdmin")}</option>
          <option value="member">{t("common.roleMember")}</option>
        </select>
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label
            htmlFor="password"
            className="block text-[11.5px] font-bold uppercase tracking-[0.08em] text-ink-muted"
          >
            {t("login.form.password")}
          </label>
          <button
            type="button"
            onClick={handleForgotPassword}
            className="text-[11px] font-semibold text-primary transition-colors hover:text-primary-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
          >
            {t("login.form.forgot")}
          </button>
        </div>

        <div className="relative">
          <LockKeyhole className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted" />
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="h-11 w-full rounded-xl border border-line bg-[#f8f9ff] ps-9 pe-10 text-[13.5px] text-ink placeholder:text-ink-muted transition-colors focus:border-primary/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/15"
            placeholder="••••••••"
          />
          <button
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            aria-label={
              showPassword
                ? t("login.form.hidePassword")
                : t("login.form.showPassword")
            }
            className="absolute end-2 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-line/60 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
          >
            {showPassword ? (
              <EyeOff className="size-3.5" />
            ) : (
              <Eye className="size-3.5" />
            )}
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="group flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[linear-gradient(135deg,#4b71fa,#5a43ad)] text-[13.5px] font-bold text-white shadow-[0_18px_36px_-20px_rgba(75,113,250,0.9)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_22px_44px_-20px_rgba(75,113,250,0.95)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 disabled:translate-y-0 disabled:opacity-70"
      >
        {pending ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            {t("login.form.opening")}
          </>
        ) : (
          <>
            {t("login.form.signIn")}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
          </>
        )}
      </button>

    </form>
  );
}
