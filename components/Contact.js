export default function Contact({ contact }) {
  return (
    <section id="contact">
      <div className="wrap">
        <h2>{contact.title}<span data-stop /></h2>
        <p>{contact.text}</p>
        <a className="email" href={`mailto:${contact.email}`} dir="ltr">{contact.email}</a>
        <div className="socials">
          <a href="https://github.com/AliAltayar1">{contact.github}</a>
          <a href="https://www.linkedin.com/in/ali-altayar1">{contact.linkedin}</a>
        </div>
      </div>
    </section>
  );
}
