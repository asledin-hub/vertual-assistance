import { redirect } from "next/navigation";
import { resolveLocale } from "@/i18n/server";

export default async function LocaleRootPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  redirect(`/${resolveLocale(locale)}/dashboard`);
}
