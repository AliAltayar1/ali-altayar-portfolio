import { Icon } from "./Icon";

export default function Contact({ contact }) {
  return (
    <section id="contact">
      <div className="wrap">
        <h2>{contact.title}<span data-stop /></h2>
        <p>{contact.text}</p>
        <div className="direct">
          <a href={`mailto:${contact.email}`} aria-label={`${contact.emailLabel}: ${contact.email}`}>
            <Icon name="mail" /><span dir="ltr">{contact.email}</span>
          </a>
          <a href={`tel:${contact.phone.replaceAll(" ", "")}`} aria-label={`${contact.phoneLabel}: ${contact.phone}`}>
            <Icon name="phone" /><span dir="ltr">{contact.phone}</span>
          </a>
        </div>
        <div className="socials">
          <a className="with-icon" href="https://github.com/AliAltayar1"><Icon name="github" />{contact.github}</a>
          <a className="with-icon" href="https://www.linkedin.com/in/ali-altayar1"><Icon name="linkedin" />{contact.linkedin}</a>
          <span>{contact.place}</span>
        </div>
      </div>
    </section>
  );
}
