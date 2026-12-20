import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { languages, origin } from "@/lib/site";
import FlightLine from "@/components/FlightLine";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import ProjectRows from "@/components/ProjectRows";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

async function getLocale(params) {
  const { locale } = await params;
  if (!routing.locales.includes(locale)) notFound();
  return locale;
}

export async function generateMetadata({ params }) {
  const locale = await getLocale(params);
  const { hero, meta } = await getMessages({ locale });
  const title = `${hero.name} | ${meta.role}`;
  const description = meta.description;
  const canonical = languages[locale];
  const images = [{ url: "/share.png", width: 1200, height: 630, alt: title }];

  return {
    metadataBase: new URL(origin),
    title,
    description,
    alternates: { canonical, languages },
    openGraph: { title, description, type: "website", url: canonical, locale, images },
    twitter: { title, description, card: "summary_large_image", images },
  };
}

export default async function Home({ params }) {
  const locale = await getLocale(params);
  setRequestLocale(locale);
  const copy = await getMessages({ locale });

  return (
    <main className="portfolio">
      <FlightLine key={locale} />
      <Hero locale={locale} nav={copy.nav} hero={copy.hero} />
      <Work flagship={copy.asas} selected={copy.selected} />
      <section id="more">
        <div className="wrap">
          <h2>{copy.more.title}</h2>
          <ProjectRows projects={copy.more.projects} link={copy.more.link} builtWith={copy.more.stack} />
        </div>
        <span data-stop className="rail" />
        <span data-stop className="rail exit" />
      </section>
      <Experience experience={copy.experience} education={copy.education} tools={copy.tools} />
      <Contact contact={copy.contact} />
    </main>
  );
}
