import { useEffect, useMemo, useRef, useState } from "react";
import { brief, contact, work } from "../content";
import { range, reducedMotion, useFrame, useNarrow } from "../hooks/ticker";
import { Logo } from "../components/Nav";
import "./Brief.css";

function useTypewriter(lines, paused) {
  const [text, setText] = useState("");
  useEffect(() => {
    if (paused) return;
    let li = 0, ci = 0, dir = 1, hold = 0;
    const id = setInterval(() => {
      const line = lines[li];
      if (hold > 0) return void hold--;
      ci += dir;
      if (ci >= line.length) { dir = -1; hold = 28; }
      if (ci <= 0) { dir = 1; li = (li + 1) % lines.length; hold = 4; }
      setText(line.slice(0, Math.max(0, ci)));
    }, 55);
    return () => clearInterval(id);
  }, [lines, paused]);
  return text;
}

export default function Brief() {
  const root = useRef(null);
  const cards = useRef([]);
  const h1 = useRef(null);
  const h2 = useRef(null);
  const [value, setValue] = useState("");
  const [focus, setFocus] = useState(false);
  const typed = useTypewriter(brief.prompts, focus || value.length > 0);
  const rot = useRef(0);
  const still = reducedMotion();

  const narrow = useNarrow();
  const ring = useMemo(() => (narrow ? work : [...work, ...work]), [narrow]);

  useFrame(root, (t, dt, p) => {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const U = Math.max(Math.min(W, H * 1.9), 680);
    const R = 0.8 * U, d = 0.02 * U, P = 0.4 * U;
    const cw = 0.15 * U, ch = cw * 0.625;
    if (!still) rot.current += dt * 0.045;
    const base = rot.current + p * 0.9;
    const step = (Math.PI * 2) / ring.length;
    root.current.style.setProperty("--persp", `${P}px`);

    cards.current.forEach((el, i) => {
      if (!el) return;
      let a = ((i * step - base) % (Math.PI * 2) + Math.PI * 3) % (Math.PI * 2) - Math.PI;
      const visible = Math.abs(a) < 1.35;
      if (!visible) {
        el.style.visibility = "hidden";
        return;
      }
      el.style.visibility = "visible";
      const x = R * Math.sin(a);
      const z = -d - R * Math.cos(a);
      el.style.width = `${cw}px`;
      el.style.height = `${ch}px`;
      el.style.zIndex = String(Math.round(3000 + z));
      el.style.transform = `translate3d(${x - cw / 2}px, ${-ch / 2}px, ${z}px) rotateY(${-a}rad)`;
    });

    const r = range(p, 0.02, 0.32);
    h1.current.style.color = `rgba(19,19,19,${0.3 + r * 0.7})`;
    h2.current.style.color = `rgba(19,19,19,${0.3 + range(p, 0.12, 0.42) * 0.7})`;
  });

  const send = (e) => {
    e.preventDefault();
    const msg = value.trim();
    if (!msg) {
      e.currentTarget.querySelector("input")?.focus();
      return;
    }
    const url = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(`Hi Umer, I want to build: ${msg}`)}`;
    window.open(url, "_blank", "noopener");
  };

  return (
    <section id="process" className="brief pin" ref={root} data-theme="light">
      <div className="stick">
        <h2 className="brief__title serif">
          <span ref={h1}>{brief.heading[0]}</span>
          <span ref={h2}>
            <i>{brief.heading[1][0]}</i>
            {brief.heading[1][1]}
          </span>
        </h2>

        <div className="brief__ring" aria-hidden="true">
          <div className="brief__origin">
            {ring.map((w, i) => (
              <div className="card" key={`${w.id}-${i}`} ref={(el) => (cards.current[i] = el)}>
                <img src={w.img} alt="" loading="lazy" decoding="async" />
              </div>
            ))}
          </div>
        </div>

        <div className="brief__foot">
          <p>{brief.body}</p>
          <form className="brief__prompt" onSubmit={send}>
            <span className="brief__mark"><Logo /></span>
            <label className="sr-only" htmlFor="brief-input">Describe what you want built</label>
            <input
              id="brief-input"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onFocus={() => setFocus(true)}
              onBlur={() => setFocus(false)}
              placeholder={focus ? "Describe what you want built…" : typed}
              autoComplete="off"
            />
            <button type="submit" aria-label="Send on WhatsApp">→</button>
          </form>
          <span className="brief__hint mono">{brief.hint}</span>
        </div>
      </div>
    </section>
  );
}
