import { useEffect, useRef, useState } from "react";
import { work, workIntro } from "../content";
import "./Work.css";

const FIRST = 12;

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" }
    );
    root.querySelectorAll(".reveal:not(.is-in)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
  return ref;
}

export function WorkTile({ w, onOpen, i = 0 }) {
  return (
    <li className="tile reveal" style={{ "--d": `${(i % 4) * 70}ms` }}>
      <button type="button" className="tile__btn" onClick={() => onOpen(w.id)}>
        <span className="tile__media">
          <img src={w.img} alt={`${w.name}: ${w.line}`} loading="lazy" decoding="async" />
          <span className="tile__play" aria-hidden="true">
            {w.video ? "▶" : "↗"}
          </span>
        </span>
        <span className="tile__cap">
          <span className="tile__name">
            {w.name}
            {w.status === "Live" && <i className="tile__dot" title="Live" />}
          </span>
          <span className="mono">{w.cat}</span>
        </span>
      </button>
    </li>
  );
}

export default function Work({ onOpen }) {
  const [all, setAll] = useState(false);
  const ref = useReveal();
  const list = all ? work : work.slice(0, FIRST);

  return (
    <section id="work" className="work" data-theme="blue" ref={ref}>
      <header className="work__head reveal">
        <h2 className="serif">
          {workIntro.heading[0]} {workIntro.heading[1]}
        </h2>
        <button type="button" className="work__more" onClick={() => setAll((v) => !v)} aria-expanded={all}>
          {all ? workIntro.less : `${workIntro.more} (${work.length})`} <span aria-hidden="true">{all ? "↑" : "→"}</span>
        </button>
      </header>
      <ul className="work__grid">
        {list.map((w, i) => (
          <WorkTile key={w.id} w={w} i={i} onOpen={onOpen} />
        ))}
      </ul>
    </section>
  );
}
