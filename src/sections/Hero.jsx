import { useMemo, useRef } from "react";
import { hero, work } from "../content";
import { clamp, lerp, range, reducedMotion, smooth, useFrame, useNarrow } from "../hooks/ticker";
import "./Hero.css";

// Ribbon shapes as cubic Bézier control points [x, y, z].
// x is in viewport widths, y in viewport heights, z in "S" units (card scale).
const K = [
  // 0 · rest: arc rising from bottom-left through the headline
  [[-0.34, 0.72, 0.25], [-0.2, 0.12, 0.05], [0.02, 0.02, -0.25], [0.42, -0.04, -1.3]],
  // 1 · sweeping across the middle
  [[-0.38, 0.66, 0.2], [-0.16, 0.02, 0.05], [0.24, 0.0, 0.0], [0.78, -0.34, -0.3]],
  // 2 · close-up, cards pass right in front of the camera
  [[-1.2, 0.08, 0.4], [-0.38, -0.01, 0.62], [0.38, -0.01, 0.62], [1.2, 0.05, 0.4]],
  // 3 · retreats into a diagonal band over the top
  [[-0.72, -0.06, 0.0], [-0.3, -0.22, 0.0], [0.2, -0.36, 0.0], [0.72, -0.5, -0.2]],
  // 4 · band drifts up and away as the headline leaves
  [[-0.3, -0.24, -0.25], [0.0, -0.32, -0.2], [0.32, -0.44, -0.2], [0.78, -0.58, -0.35]],
];
const STOPS = [0, 0.14, 0.36, 0.6, 1];

function shapeAt(p) {
  let i = 0;
  while (i < STOPS.length - 2 && p > STOPS[i + 1]) i++;
  const t = smooth(range(p, STOPS[i], STOPS[i + 1]));
  return K[i].map((pt, j) => pt.map((v, k) => lerp(v, K[i + 1][j][k], t)));
}

function bez(c, u) {
  const v = 1 - u;
  const a = v * v * v, b = 3 * v * v * u, cc = 3 * v * u * u, d = u * u * u;
  const da = -3 * v * v, db = 3 * v * v - 6 * u * v, dc = 6 * u * v - 3 * u * u, dd = 3 * u * u;
  const pos = [0, 1, 2].map((k) => a * c[0][k] + b * c[1][k] + cc * c[2][k] + d * c[3][k]);
  const tan = [0, 1, 2].map((k) => da * c[0][k] + db * c[1][k] + dc * c[2][k] + dd * c[3][k]);
  return [pos, tan];
}

export default function Hero() {
  const root = useRef(null);
  const cards = useRef([]);
  const l1 = useRef(null);
  const l2 = useRef(null);
  const sub = useRef(null);
  const cue = useRef(null);
  const stage = useRef(null);
  const flow = useRef(0);
  const lastP = useRef(0);
  const still = reducedMotion();
  const narrow = useNarrow();

  const items = useMemo(() => {
    const extra = work.flatMap((w) => (w.gallery || []).map((g) => ({ id: `${w.id}-g-${g}`, img: g, name: w.name })));
    const all = [...work, ...extra.slice(0, 1)];
    return narrow ? all.slice(0, 12) : all;
  }, [narrow]);

  useFrame(root, (t, dt, p) => {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const S = Math.min(W, H * 1.7);
    const cw = Math.max(96, S * 0.118);
    const ch = cw * 0.625;
    const persp = S * 0.95;
    stage.current.style.perspective = `${persp}px`;

    const dp = p - lastP.current;
    lastP.current = p;
    if (!still) flow.current += dt * 0.018 + dp * 0.55;

    const shape = shapeAt(p);
    const n = items.length;
    cards.current.forEach((el, i) => {
      if (!el) return;
      let u = (i / n + flow.current) % 1;
      if (u < 0) u += 1;
      const [pos, tan] = bez(shape, u);
      const x = pos[0] * W;
      const y = pos[1] * H;
      const z = pos[2] * S;
      const tx = tan[0] * W, ty = tan[1] * H, tz = tan[2] * S;
      const yaw = Math.atan2(-tz, tx);
      const roll = Math.atan2(ty, Math.hypot(tx, tz));
      const edge = Math.min(u, 1 - u);
      const o = clamp(edge / 0.06);
      el.style.width = `${cw}px`;
      el.style.height = `${ch}px`;
      el.style.opacity = o;
      el.style.zIndex = String(1000 + Math.round(z));
      el.style.transform = `translate3d(${x - cw / 2}px, ${y - ch / 2}px, ${z}px) rotateY(${yaw}rad) rotateZ(${roll}rad)`;
    });

    // headline: drifts slightly, then streaks apart with motion blur
    const out = smooth(range(p, 0.66, 0.95));
    const blur = Math.sin(out * Math.PI) * 18 + out * 6;
    l1.current.style.transform = `translate3d(${out * W * 0.45}px, ${-p * 10}px, 0)`;
    l1.current.style.filter = blur > 0.2 ? `blur(${blur}px)` : "none";
    l1.current.style.opacity = 1 - range(out, 0.6, 1);
    l2.current.style.transform = `translate3d(${-out * W * 0.45}px, ${p * 10}px, 0)`;
    l2.current.style.filter = blur > 0.2 ? `blur(${blur}px)` : "none";
    l2.current.style.opacity = 1 - range(out, 0.6, 1);
    sub.current.style.opacity = 1 - range(p, 0.86, 1);
    cue.current.style.opacity = 1 - range(p, 0.02, 0.1);
  });

  return (
    <section id="top" className="hero pin" ref={root} data-theme="light">
      <div className="stick">
        <h1 className="hero__title serif">
          <span className="hero__l1" ref={l1}>
            {hero.line1[0]} <i>{hero.line1[1]}</i>
          </span>
          <span className="hero__sub" ref={sub}>
            {hero.sub[0]}
            <br />
            {hero.sub[1]}
          </span>
          <span className="hero__l2" ref={l2}>
            {hero.line2}
          </span>
        </h1>

        <div className="hero__stage" ref={stage} aria-hidden="true">
          <div className="hero__origin">
            {items.map((w, i) => (
              <div className="card" key={w.id} ref={(el) => (cards.current[i] = el)}>
                <img src={w.img} alt="" loading={i < 12 ? "eager" : "lazy"} decoding="async" />
              </div>
            ))}
          </div>
        </div>

        <div className="hero__cue" ref={cue}>
          <span className="mono caps">{hero.scrollCue}</span>
          <span className="hero__mouse" />
        </div>
      </div>
    </section>
  );
}
