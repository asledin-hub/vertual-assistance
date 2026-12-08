import type { Metadata, Viewport } from "next";
import { Cairo, Poppins } from "next/font/google";
import { ToastProvider } from "@/components/ui/toast";
import { I18nProvider } from "@/i18n/provider";
import { dirFor } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { resolveLocale } from "@/i18n/server";
import "../globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: value } = await params;
  const locale = resolveLocale(value);
  const dict = getDictionary(locale);

  return {
    title: {
      default: `Aria — ${dict["brand.tagline"]}`,
      template: "%s · Aria",
    },
    description: dict["dashboard.meta.description"],
    applicationName: "Aria",
    icons: {
      icon: [
        {
          url:
            "data:image/svg+xml," +
            encodeURIComponent(
              '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="10" fill="#4B71FA"/><path d="M16 7l1.9 5.6L23.5 14l-5.6 1.9L16 21.5l-1.9-5.6L8.5 14l5.6-1.4L16 7z" fill="#fff"/></svg>',
            ),
          type: "image/svg+xml",
        },
      ],
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#f2f2fe",
  colorScheme: "light",
};

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale: value } = await params;
  const locale = resolveLocale(value);
  const dir = dirFor(locale);
  const dict = getDictionary(locale);

  return (
    <html lang={locale} dir={dir} className={`${cairo.variable} ${poppins.variable}`}>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-white focus:px-4 focus:py-2.5 focus:text-[15px] focus:font-semibold focus:text-ink focus:shadow-pop"
        >
          {dict["common.skipToContent"]}
        </a>
        <I18nProvider locale={locale} dir={dir} dict={dict}>
          <ToastProvider>{children}</ToastProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
