import { useEffect, useRef, useState } from "react";

// One requestAnimationFrame loop shared by every animated section.
const subs = new Set();
let raf = 0;
let last = 0;
const loop = (t) => {
  const dt = Math.min(0.05, (t - (last || t)) / 1000);
  last = t;
  subs.forEach((fn) => fn(t / 1000, dt));
  raf = subs.size ? requestAnimationFrame(loop) : 0;
};

export function subscribe(fn) {
  subs.add(fn);
  if (!raf) {
    last = 0;
    raf = requestAnimationFrame(loop);
  }
  return () => subs.delete(fn);
}

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (t) => t * t * (3 - 2 * t);
export const range = (v, a, b) => clamp((v - a) / (b - a));

export const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Progress of a tall "pinned" section: 0 when its top reaches the top of the
// viewport, 1 when its bottom reaches the bottom of the viewport.
export function pinProgress(el) {
  const r = el.getBoundingClientRect();
  const span = r.height - window.innerHeight;
  return span <= 0 ? 0 : clamp(-r.top / span);
}

// Calls fn(time, dt, progress, visible) every frame. `progress` is the pinned
// progress of ref.current. Off-screen sections skip their work.
export function useFrame(ref, fn) {
  const fnRef = useRef(fn);
  fnRef.current = fn;
  useEffect(() => {
    return subscribe((t, dt) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const visible = r.bottom > -200 && r.top < window.innerHeight + 200;
      if (!visible) return;
      fnRef.current(t, dt, pinProgress(el), r);
    });
  }, [ref]);
}

// True on phone-width screens; re-renders when crossing the breakpoint.
export const NARROW = "(max-width: 760px)";
export function useNarrow() {
  const get = () => typeof window !== "undefined" && window.matchMedia(NARROW).matches;
  const [narrow, setNarrow] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia(NARROW);
    const on = () => setNarrow(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return narrow;
}
