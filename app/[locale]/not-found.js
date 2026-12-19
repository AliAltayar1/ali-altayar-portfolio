import Link from "next/link";
import en from "@/messages/en.json";
import ar from "@/messages/ar.json";

export default function NotFound() {
  return (
    <main className="missing">
      <h1>404</h1>
      {[["en", en], ["ar", ar]].map(([locale, { notFound }]) => (
        <div key={locale} lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
          <p>{notFound.title}</p>
          <Link href={`/${locale}`}>{notFound.home}</Link>
        </div>
      ))}
    </main>
  );
}
