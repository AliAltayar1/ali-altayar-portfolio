import Link from "next/link";

export default function Hero({ locale, nav, hero }) {
  const other = locale === "ar" ? "en" : "ar";

  return (
    <section id="top">
      <svg aria-hidden="true" className="horizon" viewBox="0 0 1440 290" preserveAspectRatio="none">
        <path d="M0 170 Q720 -70 1440 170 V290 H0 Z" />
      </svg>
      <svg aria-hidden="true" className="foreground" viewBox="0 0 1440 150" preserveAspectRatio="none">
        <path d="M0 120 Q720 -70 1440 120 V150 H0 Z" />
      </svg>
      <div className="wrap">
        <header>
          <nav aria-label={nav.label}>
            <a href="#work">{nav.work}</a>
            <a href="#more">{nav.more}</a>
            <a href="#path">{nav.path}</a>
            <a href="#contact">{nav.contact}</a>
          </nav>
          <Link className="language" href={`/${other}`} hrefLang={other} lang={other}>
            {nav.switchTo}
          </Link>
        </header>
        <h1>
          <span>{hero.name}<span data-stop /></span>{" "}
          <span lang={other} dir={other === "ar" ? "rtl" : "ltr"}>
            {hero.nameOther}<span data-stop />
          </span>
        </h1>
        <div className="intro">
          <span data-stop />
          <span data-stop />
          <div>
            <p>{hero.intro}</p>
            <p className="about">{hero.about}</p>
            <div className="actions">
              <a className="primary" href="#work">{hero.seeWork}</a>
              <a href="#contact">{hero.writeMe}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
