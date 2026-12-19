import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { fonts } from "../fonts";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }) {
  const { locale: requested } = await params;
  // Keep the document valid for the not-found boundary on unknown locales.
  const locale = routing.locales.includes(requested) ? requested : routing.defaultLocale;
  setRequestLocale(locale);

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className={fonts}>
      <body>{children}</body>
    </html>
  );
}
