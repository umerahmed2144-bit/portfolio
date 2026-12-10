import { useRef } from "react";
import { pocket, work } from "../content";
import { lerp, range, reducedMotion, smooth, useFrame } from "../hooks/ticker";
import "./Pocket.css";

const rowA = work.slice(0, 12);
const rowB = work.slice(11);

export default function Pocket() {
  const root = useRef(null);
  const head = useRef(null);
  const phone = useRef(null);
  const screen = useRef(null);
  const rows = useRef([]);
  const cap = useRef(null);
  const drift = useRef(0);
  const still = reducedMotion();

  useFrame(root, (t, dt, p) => {
    const H = window.innerHeight;
    if (!still) drift.current += dt * 18;

    const rise = smooth(range(p, 0.08, 0.55));
    head.current.style.transform = `translateY(${-rise * H * 0.32}px)`;
    head.current.style.opacity = String(1 - range(p, 0.35, 0.55));
    phone.current.style.transform = `translate(-50%, ${lerp(H * 0.62, 0, rise)}px)`;

    const img = screen.current;
    if (img.naturalHeight) {
      const shown = img.clientWidth * (img.naturalHeight / img.naturalWidth);
      const frame = img.parentElement.clientHeight;
      img.style.transform = `translateY(${-range(p, 0.45, 1) * Math.max(0, shown - frame)}px)`;
    }

    const o = range(p, 0.3, 0.55);
    rows.current.forEach((el, i) => {
      if (!el) return;
      const dir = i ? 1 : -1;
      const half = el.scrollWidth / 2;
      let x = (drift.current + p * 900) % half;
      el.style.transform = `translateX(${dir < 0 ? -x : x - half}px)`;
      el.style.opacity = String(o);
    });
    cap.current.style.opacity = String(range(p, 0.55, 0.75));
  });

  return (
    <section className="pocket pin" ref={root} data-theme="blue">
      <div className="stick">
        <h2 className="pocket__title serif" ref={head}>
          {pocket.heading[0]} <i>{pocket.heading[1]}</i>
        </h2>

        <div className="pocket__rows" aria-hidden="true">
          {[rowA, rowB].map((row, i) => (
            <div className="pocket__row" key={i} ref={(el) => (rows.current[i] = el)}>
              {[...row, ...row].map((w, k) => (
                <div className="pocket__card" key={k}>
                  <img src={w.img} alt="" loading="lazy" decoding="async" />
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="pocket__phone" ref={phone}>
          <div className="pocket__notch" />
          <div className="pocket__screen">
            <img ref={screen} src={pocket.screen} alt={pocket.screenAlt} />
          </div>
        </div>

        <p className="pocket__cap" ref={cap}>
          {pocket.caption}
        </p>
      </div>
    </section>
  );
}
