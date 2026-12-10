import { useEffect, useState } from "react";
import { work } from "../content";
import { getLenis } from "../hooks/lenis";
import "./Modal.css";

export default function Modal({ id, onClose }) {
  const w = work.find((x) => x.id === id);
  const [shot, setShot] = useState(0);

  useEffect(() => setShot(0), [id]);

  useEffect(() => {
    if (!w) return;
    const lenis = getLenis();
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [w, onClose]);

  if (!w) return null;
  const shots = [w.img, ...(w.gallery || [])];

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={w.name} onClick={onClose}>
      <div className="modal__panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal__media">
          {w.video ? (
            <video autoPlay muted loop playsInline controls poster={w.video.poster}>
              <source src={w.video.webm} type="video/webm" />
              <source src={w.video.mp4} type="video/mp4" />
            </video>
          ) : (
            <img src={shots[shot]} alt={`${w.name} preview`} />
          )}
          <div className="modal__tags mono caps">
            <span>{w.name}</span>
            <span>{w.cat}</span>
          </div>
          <div className="modal__status mono caps">
            <span className={`st st--${w.status.toLowerCase().replace(/\s/g, "")}`}>{w.status}</span>
            <span>{w.year}</span>
          </div>
          {shots.length > 1 && !w.video && (
            <div className="modal__thumbs">
              {shots.map((s, i) => (
                <button
                  type="button"
                  key={s}
                  className={i === shot ? "is-on" : ""}
                  onClick={() => setShot(i)}
                  aria-label={`Screenshot ${i + 1}`}
                >
                  <img src={s} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="modal__body">
          <div>
            <h3 className="serif">{w.name}</h3>
            <p className="modal__line">{w.line}</p>
          </div>
          <div>
            <p className="modal__text">{w.body}</p>
            <ul className="modal__stack">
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
              <a href="#contact" className="btn" onClick={onClose}>
                Build something like this
              </a>
            </div>
          </div>
        </div>

        <button type="button" className="modal__close" onClick={onClose} aria-label="Close">
          ×
        </button>
      </div>
    </div>
  );
}
