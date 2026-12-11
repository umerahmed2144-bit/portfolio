import { useState } from "react";
import { contact, contactIntro, person } from "../content";
import "./Contact.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(f) {
  const e = {};
  if (f.name.trim().length < 2) e.name = "Add your name";
  if (!EMAIL_RE.test(f.email.trim())) e.email = "Add an email I can reply to";
  if (f.brief.trim().length < 10) e.brief = "Tell me a little more (at least a sentence)";
  return e;
}

export default function Contact() {
  const [f, setF] = useState({ name: "", email: "", brief: "", company: "" });
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle"); // idle | sending | sent | error

  const set = (k) => (e) => {
    setF((s) => ({ ...s, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
    if (state === "error") setState("idle");
  };

  const waText = encodeURIComponent(`Hi Umer, I'm ${f.name || "…"}. ${f.brief}`.trim());

  const submit = async (e) => {
    e.preventDefault();
    if (state === "sending") return;
    const errs = validate(f);
    setErrors(errs);
    if (Object.keys(errs).length) {
      e.currentTarget.querySelector(`[name="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }
    if (f.company) {
      setState("sent"); // honeypot filled: quietly drop bots
      return;
    }
    setState("sending");
    try {
      const res = await fetch(contact.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: f.name.trim(),
          email: f.email.trim(),
          message: f.brief.trim(),
          _subject: `New project brief from ${f.name.trim()} (portfolio)`,
          _replyto: f.email.trim(),
          _template: "table",
          _captcha: "false",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === "false" || data.success === false) throw new Error(data.message || "failed");
      setState("sent");
      setF({ name: "", email: "", brief: "", company: "" });
    } catch {
      setState("error");
    }
  };

  return (
    <section id="contact" className="contact" data-theme="blue">
      <h2 className="contact__title serif">
        {contactIntro.heading[0]} <i>{contactIntro.heading[1]}</i>
      </h2>
      <p className="contact__intro">{contactIntro.intro}</p>

      {state === "sent" ? (
        <div className="contact__done" role="status">
          <span className="contact__tick" aria-hidden="true">✓</span>
          <p>{contactIntro.sent}</p>
          <button type="button" className="contact__again" onClick={() => setState("idle")}>
            Send another
          </button>
        </div>
      ) : (
        <form className="contact__form" onSubmit={submit} noValidate>
          <label className={errors.name ? "has-error" : ""}>
            <span className="mono">{contactIntro.fields.name}</span>
            <input
              name="name"
              value={f.name}
              onChange={set("name")}
              autoComplete="name"
              placeholder="Ali Raza"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "err-name" : undefined}
            />
            {errors.name && <em id="err-name">{errors.name}</em>}
          </label>
          <label className={errors.email ? "has-error" : ""}>
            <span className="mono">{contactIntro.fields.email}</span>
            <input
              name="email"
              type="email"
              inputMode="email"
              value={f.email}
              onChange={set("email")}
              autoComplete="email"
              placeholder="you@company.com"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "err-email" : undefined}
            />
            {errors.email && <em id="err-email">{errors.email}</em>}
          </label>
          <label className={errors.brief ? "has-error" : ""}>
            <span className="mono">{contactIntro.fields.brief}</span>
            <textarea
              name="brief"
              rows={5}
              value={f.brief}
              onChange={set("brief")}
              placeholder="A WhatsApp bot for my agency, live in 3 weeks"
              aria-invalid={!!errors.brief}
              aria-describedby={errors.brief ? "err-brief" : undefined}
            />
            {errors.brief && <em id="err-brief">{errors.brief}</em>}
          </label>
          <label className="contact__hp" aria-hidden="true">
            Company
            <input name="company" tabIndex={-1} autoComplete="off" value={f.company} onChange={set("company")} />
          </label>

          <div className="contact__row">
            <button type="submit" className="contact__send" disabled={state === "sending"}>
              {state === "sending" ? contactIntro.sending : contactIntro.submit}
              {state !== "sending" && <span aria-hidden="true"> →</span>}
            </button>
            <span className="contact__or mono">or</span>
            <a
              className="contact__wa"
              href={`https://wa.me/${contact.whatsapp}${f.brief ? `?text=${waText}` : ""}`}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp me
            </a>
          </div>
          {state === "error" && (
            <p className="contact__err" role="alert">
              {contactIntro.failed}
            </p>
          )}
        </form>
      )}

      <ul className="contact__links">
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
