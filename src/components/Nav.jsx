import { useEffect, useRef, useState } from "react";
import { nav, person } from "../content";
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
      <a href="#contact" className="nav__cta">
        Start a project <span aria-hidden="true">↗</span>
      </a>
    </header>
  );
}
