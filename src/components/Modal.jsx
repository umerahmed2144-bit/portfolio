import { useCallback, useEffect, useRef, useState } from "react";
import { work } from "../content";
import { getLenis, scrollToHash } from "../hooks/lenis";
import "./Modal.css";

export const projectLink = (id) => `${window.location.origin}/#project/${id}`;

export default function Modal({ id, onClose, onGo }) {
  const i = work.findIndex((x) => x.id === id);
  const w = work[i];
  const [shot, setShot] = useState(0);
  const [copied, setCopied] = useState(false);
  const [closing, setClosing] = useState(false);
  const panel = useRef(null);
  const scroller = useRef(null);
  const closeBtn = useRef(null);
  const drag = useRef(null);

  const prev = work[(i - 1 + work.length) % work.length];
  const next = work[(i + 1) % work.length];

  const close = useCallback(() => {
    if (closing) return;
    setClosing(true);
    setTimeout(() => {
      setClosing(false);
      onClose();
    }, 260);
  }, [closing, onClose]);

  useEffect(() => {
    setShot(0);
    setCopied(false);
    if (scroller.current) scroller.current.scrollTop = 0;
  }, [id]);

  // lock page, keys, focus
  useEffect(() => {
    if (!w) return;
    const lenis = getLenis();
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const before = document.activeElement;
    closeBtn.current?.focus({ preventScroll: true });
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
      before?.focus?.({ preventScroll: true });
    };
  }, [!!w]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!w) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") onGo(next.id);
      if (e.key === "ArrowLeft") onGo(prev.id);
      if (e.key === "Tab" && panel.current) {
        const f = [...panel.current.querySelectorAll("a[href],button:not([disabled])")];
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [w, close, onGo, next, prev]);

  if (!w) return null;
  const shots = [w.img, ...(w.gallery || [])];

  // phone: drag the sheet down to close, swipe the picture for next/prev
  const onTouchStart = (e) => {
    const t = e.touches[0];
    const atTop = !scroller.current || scroller.current.scrollTop <= 0;
    drag.current = { x: t.clientX, y: t.clientY, t: Date.now(), atTop, dy: 0, dx: 0, onMedia: !!e.target.closest(".modal__media") };
  };
  const onTouchMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const t = e.touches[0];
    d.dx = t.clientX - d.x;
    d.dy = t.clientY - d.y;
    if (d.atTop && d.dy > 0 && Math.abs(d.dy) > Math.abs(d.dx)) {
      panel.current.style.transition = "none";
      panel.current.style.transform = `translateY(${d.dy}px)`;
    }
  };
  const onTouchEnd = () => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    const p = panel.current;
    p.style.transition = "";
    const fast = d.dy / Math.max(1, Date.now() - d.t) > 0.6;
    if (d.atTop && d.dy > 0 && Math.abs(d.dy) > Math.abs(d.dx) && (d.dy > 120 || fast)) {
      p.style.transform = `translateY(110%)`;
      setTimeout(onClose, 220);
      return;
    }
    p.style.transform = "";
    if (d.onMedia && Math.abs(d.dx) > 60 && Math.abs(d.dx) > Math.abs(d.dy) * 1.4) {
      onGo(d.dx < 0 ? next.id : prev.id);
    }
  };

  const share = async () => {
    const url = projectLink(w.id);
    const touch = window.matchMedia("(hover: none)").matches;
    if (touch && navigator.share) {
      try {
        await navigator.share({ title: `${w.name} by Umer Ahmed`, text: w.line, url });
        return;
      } catch {
        /* cancelled: fall back to copy */
      }
    }
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const toContact = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onClose();
    setTimeout(() => scrollToHash("#contact"), 80);
  };

  return (
    <div className={`modal ${closing ? "is-closing" : ""}`} role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={close}>
      <div
        className="modal__panel"
        ref={panel}
        onClick={(e) => e.stopPropagation()}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div className="modal__grab" aria-hidden="true"><span /></div>

        <div className="modal__scroll" ref={scroller} data-lenis-prevent>
          <div className="modal__media" key={w.id}>
            <img src={shots[shot]} alt={`${w.name}: ${w.line}`} />
            <div className="modal__tags mono caps">
              <span>{w.cat}</span>
            </div>
            <div className="modal__status mono caps">
              <span className={`st st--${w.status.toLowerCase().replace(/\s/g, "")}`}>{w.status}</span>
              <span>{w.year}</span>
            </div>
            {shots.length > 1 && (
              <div className="modal__thumbs">
                {shots.map((s, k) => (
                  <button
                    type="button"
                    key={s}
                    className={k === shot ? "is-on" : ""}
                    onClick={() => setShot(k)}
                    aria-label={`Screenshot ${k + 1} of ${shots.length}`}
                  >
                    <img src={s} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="modal__body" key={`b-${w.id}`}>
            <header className="modal__head">
              <h3 id="modal-title" className="serif">{w.name}</h3>
              <p className="modal__line">{w.line}</p>
            </header>

            <div className="case">
              <section>
                <h4 className="mono caps">The problem</h4>
                <p>{w.problem}</p>
              </section>
              <section>
                <h4 className="mono caps">What I did</h4>
                <ul>
                  {w.did.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </section>
              <section>
                <h4 className="mono caps">Result</h4>
                <p className="case__result">{w.result}</p>
              </section>
            </div>

            <ul className="modal__stack" aria-label="Tools">
              {w.stack.map((s) => (
                <li key={s} className="mono">{s}</li>
              ))}
            </ul>

            <div className="modal__actions">
              {w.url && (
                <a href={w.url} target="_blank" rel="noreferrer" className="btn btn--light">
                  Visit live <span aria-hidden="true">↗</span>
                </a>
              )}
              <button type="button" className="btn btn--ghost" onClick={share}>
                {copied ? "Link copied ✓" : "Share this project"}
              </button>
              <a href="#contact" className="btn" onClick={toContact}>
                Build something like this
              </a>
            </div>
          </div>

          <nav className="modal__nav" aria-label="More projects">
            <button type="button" onClick={() => onGo(prev.id)}>
              <span className="mono caps">← Previous</span>
              <b>{prev.name}</b>
            </button>
            <span className="mono">{i + 1} / {work.length}</span>
            <button type="button" onClick={() => onGo(next.id)} className="is-next">
              <span className="mono caps">Next →</span>
              <b>{next.name}</b>
            </button>
          </nav>
        </div>

        <button type="button" className="modal__close" ref={closeBtn} onClick={close} aria-label="Close project">
          ×
        </button>
      </div>
    </div>
  );
}
