import { useMemo, useRef, useState } from "react";
import { categories, person, pile, work } from "../content";
import { clamp, lerp, range, reducedMotion, smooth, useFrame } from "../hooks/ticker";
import "./Pile.css";

const ALL = "All";
const cats = [ALL, ...categories];
const countOf = (c) => (c === ALL ? work.length : work.filter((w) => w.cat === c).length);
const pad = (n) => String(n).padStart(3, "0");

const timeFmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: person.timeZone,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

export default function Pile({ onOpen }) {
  const root = useRef(null);
  const cards = useRef([]);
  const words = useRef([]);
  const clock = useRef(null);
  const count = useRef(null);
  const mix = useRef(work.map(() => 0));
  const hover = useRef(null);
  const [active, setActive] = useState(ALL);
  const activeRef = useRef(ALL);
  const lastSec = useRef("");
  const still = reducedMotion();

  const hlIndex = useMemo(() => {
    let k = 0;
    return pile.words.map((w) => (w.hl ? k++ : -1));
  }, []);

  const catsRef = useRef(null);
  const setCat = (c) => {
    if (c === activeRef.current) return;
    activeRef.current = c;
    setActive(c);
    const list = catsRef.current;
    const btn = list?.querySelectorAll("button")[cats.indexOf(c)];
    if (list && btn && list.scrollWidth > list.clientWidth) {
      list.scrollTo({ left: btn.offsetLeft - list.clientWidth / 2 + btn.offsetWidth / 2, behavior: "smooth" });
    }
  };

  useFrame(root, (t, dt, p) => {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const narrow = W < 760;

    // live clock
    const now = timeFmt.format(new Date());
    if (now !== lastSec.current) {
      lastSec.current = now;
      clock.current.textContent = `${now} PKT`;
    }

    // categories advance with scroll unless the pointer is on the list
    if (!hover.current) {
      const k = Math.floor(range(p, 0.22, 0.98) * (cats.length - 0.001));
      setCat(p < 0.22 ? ALL : cats[clamp(k, 0, cats.length - 1)]);
    }
    const cat = activeRef.current;
    count.current.textContent = `Projects shipped ${pad(countOf(cat))}`;

    // words: grey → ink, highlights sweep in
    words.current.forEach((el, i) => {
      if (!el) return;
      const r = range(p, 0.0 + i * 0.012, 0.06 + i * 0.012);
      el.style.color = `rgba(19,19,19,${lerp(0.28, 1, r)})`;
      const k = hlIndex[i];
      if (k >= 0) el.style.backgroundSize = `${range(p, 0.1 + k * 0.05, 0.16 + k * 0.05) * 100}% 100%`;
    });

    // deck
    const cw = narrow ? W * 0.42 : Math.min(W * 0.2, H * 0.34);
    const ch = cw * 0.625;
    const off = (still ? 0.1 : p * 0.35) + 0.02 * Math.sin(t * 0.3);
    const matches = work.map((w) => cat !== ALL && w.cat === cat);
    const nMatch = matches.filter(Boolean).length;
    const cols = narrow ? 2 : Math.min(nMatch, 3);
    const pw = narrow ? W * 0.4 : Math.min(W * 0.135, H * 0.24);
    const ph = pw * 0.625;
    const gap = pw * 0.08;
    const vgap = gap + 30;
    let mk = 0;

    cards.current.forEach((el, i) => {
      if (!el) return;
      const target = matches[i] ? 1 : 0;
      mix.current[i] += (target - mix.current[i]) * (1 - Math.exp(-dt * (still ? 60 : 7)));
      const m = smooth(clamp(mix.current[i]));

      // deck slot along a diagonal, receding to the top-right
      const s = i / (work.length - 1) - off;
      const dx = narrow ? lerp(-0.25, 1.05, s) * W : lerp(-0.06, 0.92, s) * W;
      const dy = narrow ? lerp(1.0, 0.5, s) * H : lerp(1.08, -0.06, s) * H;
      const dz = -s * 180;

      // pulled slot: a flat row in the middle
      let px = 0, py = 0;
      if (matches[i]) {
        const c = mk % cols;
        const r = Math.floor(mk / cols);
        const rows = Math.ceil(nMatch / cols);
        const rowW = cols * pw + (cols - 1) * gap;
        px = (narrow ? W * 0.5 : W * 0.6) - rowW / 2 + c * (pw + gap) + pw / 2;
        py = (narrow ? H * 0.62 : H * 0.5) - (rows * ph + (rows - 1) * vgap) / 2 + r * (ph + vgap) + ph / 2;
        mk++;
      }

      const x = lerp(dx, px, m);
      const y = lerp(dy, py, m);
      const z = lerp(dz, 120, m);
      const ry = lerp(-52, 0, m);
      const rx = lerp(8, 0, m);
      const rz = lerp(-10, 0, m);
      const sc = lerp(1, pw / cw, m);
      el.style.width = `${cw}px`;
      el.style.height = `${ch}px`;
      el.style.zIndex = String(matches[i] ? 2000 + i : 1000 - i);
            el.style.transform = `translate3d(${x - cw / 2}px, ${y - ch / 2}px, ${z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${sc})`;
      el.classList.toggle("is-pulled", m > 0.6);
    });
  });

  return (
    <section id="index" className="pile pin" ref={root} data-theme="light">
      <div className="stick">
        <div className="pile__meta mono">
          <span ref={clock}>--:--:-- PKT</span>
          <span ref={count}>Projects shipped {pad(work.length)}</span>
        </div>
        <div className="pile__label mono">{pile.indexLabel}</div>

        <h2 className="pile__title serif">
          {pile.words.map((w, i) =>
            w.t === "\n" ? (
              <br key={i} />
            ) : (
            <span
              key={i}
              ref={(el) => (words.current[i] = el)}
              className={`${w.hl ? "hl" : ""} ${w.i ? "it" : ""}`}
            >
              {w.t}
            </span>
            )
          )}
        </h2>

        <div className="pile__deck">
          {work.map((w, i) => (
            <button
              type="button"
              className="card pile__card"
              key={w.id}
              ref={(el) => (cards.current[i] = el)}
              onClick={() => onOpen(w.id)}
              aria-label={`Open ${w.name}`}
            >
              <img src={w.img} alt="" loading="lazy" decoding="async" />
              <span className="pile__cap mono">
                {w.name} <em>{w.cat}</em>
              </span>
            </button>
          ))}
        </div>

        <ul
          ref={catsRef}
          className="pile__cats mono"
          onMouseLeave={() => (hover.current = null)}
          aria-label="Filter projects by category"
        >
          {cats.map((c) => (
            <li key={c}>
              <button
                type="button"
                className={active === c ? "is-on" : ""}
                onMouseEnter={() => {
                  hover.current = c;
                  setCat(c);
                }}
                onFocus={() => {
                  hover.current = c;
                  setCat(c);
                }}
                onClick={() => {
                  hover.current = c;
                  setCat(c);
                }}
              >
                {c}
                <sup>{countOf(c)}</sup>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
