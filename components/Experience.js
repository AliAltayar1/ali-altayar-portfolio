function Entry({ title, when, text }) {
  return (
    <div>
      <h3>{title}</h3>
      <p className="when">{when}</p>
      <p>{text}</p>
    </div>
  );
}

export default function Experience({ experience, education, tools }) {
  return (
    <section id="path">
      <span data-stop className="rail" />
      <span data-stop className="rail exit" />
      <div className="wrap">
        <div>
          <h2>{experience.title}</h2>
          <div className="jobs">
            {experience.jobs.map((job) => <Entry key={job.title} {...job} />)}
          </div>
        </div>
        <div>
          <h2>{education.title}</h2>
          <div className="jobs">
            <Entry title={education.degree} when={education.when} text={education.text} />
            <div>
              <h3>{education.languagesTitle}</h3>
              <p>{education.languages}</p>
            </div>
          </div>
        </div>
        <div className="skills">
          <h2>{tools.title}</h2>
          <dl>
            {tools.groups.map(([label, list]) => (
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
