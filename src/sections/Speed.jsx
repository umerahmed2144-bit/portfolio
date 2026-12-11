import { useMemo, useRef } from "react";
import { speed, stats, work } from "../content";
import { range, reducedMotion, useFrame, useNarrow } from "../hooks/ticker";
import "./Speed.css";


export default function Speed() {
  const root = useRef(null);
  const cards = useRef([]);
  const words = useRef([]);
  const statsRef = useRef(null);
  const travel = useRef(0);
  const spin = useRef(0);
  const still = reducedMotion();
  const narrow = useNarrow();
  const PER_RING = narrow ? 5 : 7;
  const RINGS = narrow ? 5 : 7;

  const items = useMemo(() => {
    const pool = [...work, ...work.flatMap((w) => (w.gallery || []).map((g) => ({ ...w, id: `${w.id}${g}`, img: g })))];
    return Array.from({ length: PER_RING * RINGS }, (_, k) => pool[(k * 5) % pool.length]);
  }, [PER_RING, RINGS]);

  useFrame(root, (t, dt, p) => {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const U = Math.min(W, H * 1.6);
    const R = 0.5 * U;
    const gapZ = 0.42 * U;
    const depth = gapZ * RINGS;
    const cw = 0.2 * U, ch = cw * 0.625;
    if (!still) {
      travel.current += dt * 0.08 * U;
      spin.current += dt * 0.09;
    }
    const tz = travel.current + p * depth * 1.4;
    const sp = spin.current + p * 1.6;
    root.current.style.setProperty("--persp", `${0.75 * U}px`);

    cards.current.forEach((el, k) => {
      if (!el) return;
      const j = Math.floor(k / PER_RING);
      const s = k % PER_RING;
      let z = ((-j * gapZ + tz) % depth);
      if (z > 0) z -= depth;
      z += gapZ * 0.9; // nearest ring sits just past the camera plane
      const ang = (s / PER_RING) * Math.PI * 2 + j * 0.45 + sp;
      const near = range(z, -depth * 0.95, -depth * 0.55);
      const fadeNear = 1 - range(z, gapZ * 0.2, gapZ * 0.85);
      el.style.width = `${cw}px`;
      el.style.height = `${ch}px`;
      el.style.opacity = String(Math.min(near, fadeNear));
      el.style.zIndex = String(Math.round(5000 + z));
      el.style.transform = `translate3d(${-cw / 2}px, ${-ch / 2}px, ${z}px) rotateZ(${ang}rad) translateY(${-R}px) rotateX(-62deg)`;
    });

    const n = words.current.length;
    words.current.forEach((el, i) => {
      if (!el) return;
      const a = range(p, 0.05 + (i / n) * 0.55, 0.1 + (i / n) * 0.55);
      el.style.opacity = String(0.22 + a * 0.78);
    });
    statsRef.current.style.opacity = String(range(p, 0.1, 0.3));
  });

  return (
    <section className="speed pin" ref={root} data-theme="dark" data-nav="#process">
      <div className="stick">
        <div className="speed__glow" aria-hidden="true" />
        <div className="speed__tunnel" aria-hidden="true">
          <div className="speed__origin">
            {items.map((w, k) => (
              <div className="card" key={k} ref={(el) => (cards.current[k] = el)}>
                <img src={w.img} alt="" loading="lazy" decoding="async" />
              </div>
            ))}
          </div>
        </div>

        <div className="speed__shade" aria-hidden="true" />
        <p className="speed__text">
          {speed.text.map(([w, accent], i) => (
            <span key={i} ref={(el) => (words.current[i] = el)} className={accent ? "acc" : ""}>
              {w}{" "}
            </span>
          ))}
        </p>

        <dl className="speed__stats" ref={statsRef}>
          {stats.map((s) => (
            <div key={s.label}>
              <dt>
                {s.value}
                {s.unit && <small>{s.unit}</small>}
              </dt>
              <dd className="mono caps">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
