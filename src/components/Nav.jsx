import { useEffect, useRef, useState } from "react";
import { contact, nav, person } from "../content";
import { getLenis, scrollToHash } from "../hooks/lenis";
import { subscribe } from "../hooks/ticker";
import "./Nav.css";

export function Logo() {
  return (
    <a href="#top" className="logo" aria-label={`${person.name}, home`}>
      <svg viewBox="0 0 20 16" width="20" height="16" aria-hidden="true">
        <path d="M3 12.5 C 6 3, 13 1.5, 18.5 2 L 17 7 C 12 6.5, 8 9, 6 14.5 Z" fill="currentColor" />
      </svg>
      <span>{person.brand}</span>
    </a>
  );
}

export default function Nav() {
  const [theme, setTheme] = useState("light");
  const [active, setActive] = useState("");
  const [menu, setMenu] = useState(false);
  const menuBtn = useRef(null);

  useEffect(() => {
    if (!menu) return;
    const lenis = getLenis();
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      menuBtn.current?.focus({ preventScroll: true });
    };
  }, [menu]);

  const go = (e, href) => {
    e.preventDefault();
    e.stopPropagation();
    setMenu(false);
    setTimeout(() => scrollToHash(href), 60);
  };
  const state = useRef({ theme: "light", active: "" });

  useEffect(() => {
    return subscribe(() => {
      const y = 34;
      let t = "light";
      document.querySelectorAll("[data-theme]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= y && r.bottom > y) t = el.dataset.theme;
      });
      let a = "";
      const mid = window.innerHeight * 0.45;
      nav.forEach((n) => {
        document.querySelectorAll(`${n.href}, [data-nav="${n.href}"]`).forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top <= mid && r.bottom > mid) a = n.href;
        });
      });
      if (t !== state.current.theme) {
        state.current.theme = t;
        setTheme(t);
      }
      if (a !== state.current.active) {
        state.current.active = a;
        setActive(a);
      }
    });
  }, []);

  return (
    <header className={`nav nav--${theme}`}>
      <Logo />
      <nav className="nav__pills" aria-label="Sections">
        {nav.map((n) => (
          <a key={n.href} href={n.href} className={active === n.href ? "is-active" : ""}>
            {n.label}
          </a>
        ))}
      </nav>
      <div className="nav__right">
        <a href="#contact" className="nav__cta">
          <span className="nav__cta-long">Start a project</span>
          <span className="nav__cta-short">Hire me</span> <span aria-hidden="true">↗</span>
        </a>
        <button
          type="button"
          ref={menuBtn}
          className="nav__burger"
          aria-expanded={menu}
          aria-controls="phone-menu"
          aria-label="Open menu"
          onClick={() => setMenu(true)}
        >
          <span />
          <span />
        </button>
      </div>

      <div id="phone-menu" className={`menu ${menu ? "is-open" : ""}`} aria-hidden={!menu} inert={!menu}>
        <div className="menu__top">
          <Logo />
          <button type="button" className="menu__close" aria-label="Close menu" onClick={() => setMenu(false)}>
            ×
          </button>
        </div>
        <nav className="menu__links" aria-label="Sections">
          {nav.map((n, i) => (
            <a key={n.href} href={n.href} onClick={(e) => go(e, n.href)} style={{ "--i": i }} className="serif">
              <span className="mono">0{i + 1}</span>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="menu__quick">
          <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp ↗</a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href={`mailto:${contact.email}`}>Email ↗</a>
          <a href={contact.cv} target="_blank" rel="noreferrer">CV ↓</a>
        </div>
        <p className="menu__foot mono">{person.city}</p>
      </div>
    </header>
  );
}
