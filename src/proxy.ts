import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, localeCookie, type Locale } from "@/i18n/config";

function detectLocale(request: NextRequest): Locale {
  const cookie = request.cookies.get(localeCookie)?.value;
  if (isLocale(cookie)) return cookie;

  const accepted = request.headers.get("accept-language") ?? "";
  for (const part of accepted.split(",")) {
    const tag = part.split(";")[0]?.trim().toLowerCase();
    const base = tag?.split("-")[0];
    if (isLocale(base)) return base;
  }

  return defaultLocale;
}

/**
 * Redirects requests that have no (or an unsupported) locale segment to a
 * localized URL, so every page is served under `/en`, `/ar` or `/fr`.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const segments = pathname.split("/").filter(Boolean);
  const first = segments[0];

  if (isLocale(first)) {
    return NextResponse.next();
  }

  const locale = detectLocale(request);
  const rest = pathname === "/" || pathname === "" ? "" : pathname;

  const url = request.nextUrl.clone();
  url.pathname = rest ? `/${locale}${rest}` : `/${locale}/dashboard`;
  url.search = search;

  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
