export default function Experience({ experience, tools }) {
  return (
    <section id="path">
      <span data-stop className="rail" />
      <span data-stop className="rail exit" />
      <div className="wrap">
        <div>
          <h2>{experience.title}</h2>
          <div className="jobs">
            {[experience.freelance, experience.mad].map(({ title, when, text }) => (
              <div key={title}>
                <h3>{title}</h3>
                <p className="when">{when}</p>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2>{tools.title}</h2>
          <dl>
            {[tools.interfaces, tools.services, tools.hosting].map(({ label, list }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd lang="en" dir="ltr">{list}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
