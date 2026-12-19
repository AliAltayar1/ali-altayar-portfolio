import { routing } from "@/i18n/routing";

export const origin = "https://alialtayar.dev";
export const languages = Object.fromEntries(
  routing.locales.map((locale) => [locale, `${origin}/${locale}`]),
);
