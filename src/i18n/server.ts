import { defaultLocale, isLocale, type Locale } from "./config";
import { getDictionary, type Dictionary } from "./index";

/** Narrows an untrusted `[locale]` route param to a supported locale. */
export function resolveLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : defaultLocale;
}

export type LocaleParams = { params: Promise<{ locale: string }> };

/** Resolves the active locale and its dictionary from page/layout params. */
export async function getLocaleContext(
  params: LocaleParams["params"],
): Promise<{ locale: Locale; dict: Dictionary }> {
  const { locale } = await params;
  const resolved = resolveLocale(locale);
  return { locale: resolved, dict: getDictionary(resolved) };
}
