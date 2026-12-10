import { useState } from "react";
import { contact, contactIntro, person } from "../content";
import "./Contact.css";

export default function Contact() {
  const [f, setF] = useState({ name: "", email: "", brief: "" });
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const subject = `Project brief${f.name ? ` from ${f.name}` : ""}`;
    const body = `${f.brief}\n\n${f.name}${f.email ? `\n${f.email}` : ""}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="contact" data-theme="blue">
      <h2 className="contact__title serif">
        {contactIntro.heading[0]} <i>{contactIntro.heading[1]}</i>
      </h2>
      <p className="contact__intro">{contactIntro.intro}</p>

      <form className="contact__form" onSubmit={submit}>
        <label>
          <span className="mono">{contactIntro.fields.name}</span>
          <input value={f.name} onChange={set("name")} autoComplete="name" required />
        </label>
        <label>
          <span className="mono">{contactIntro.fields.email}</span>
          <input type="email" value={f.email} onChange={set("email")} autoComplete="email" required />
        </label>
        <label>
          <span className="mono">{contactIntro.fields.brief}</span>
          <textarea rows={5} value={f.brief} onChange={set("brief")} required />
        </label>
        <button type="submit" className="contact__send">
          {contactIntro.submit} <span aria-hidden="true">→</span>
        </button>
      </form>

      <ul className="contact__links">
        <li><a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp ↗</a></li>
        <li><a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></li>
        <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
        <li><a href={contact.cv} target="_blank" rel="noreferrer">CV ↓</a></li>
      </ul>

      <footer className="contact__foot mono">
        <span>© {new Date().getFullYear()} {person.name} · {person.city}</span>
        <span>{contactIntro.signoff}</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </section>
  );
}
