import { useCallback, useEffect, useRef, useState } from "react";
import Nav from "./components/Nav";
import Modal from "./components/Modal";
import WhatsAppButton from "./components/WhatsAppButton";
import Hero from "./sections/Hero";
import Pile from "./sections/Pile";
import Brief from "./sections/Brief";
import Speed from "./sections/Speed";
import Work from "./sections/Work";
import Pocket from "./sections/Pocket";
import Contact from "./sections/Contact";
import { useLenis } from "./hooks/lenis";
import { reducedMotion } from "./hooks/ticker";
import { work } from "./content";

// Shareable project links: /#project/<id>
const PREFIX = "#project/";
const idFromHash = () => {
  const h = window.location.hash;
  if (!h.startsWith(PREFIX)) return null;
  const id = decodeURIComponent(h.slice(PREFIX.length));
  return work.some((w) => w.id === id) ? id : null;
};
const clearHash = () => history.replaceState(null, "", window.location.pathname + window.location.search);

export default function App() {
  const [open, setOpen] = useState(idFromHash);
  const pushed = useRef(false);
  useLenis({ enabled: !reducedMotion() });

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const onPop = () => {
      pushed.current = false;
      setOpen(idFromHash());
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const openProject = useCallback((id) => {
    if (window.location.hash !== PREFIX + id) {
      history.pushState(null, "", PREFIX + id);
      pushed.current = true;
    }
    setOpen(id);
  }, []);

  const goProject = useCallback((id) => {
    history.replaceState(null, "", PREFIX + id);
    setOpen(id);
  }, []);

  const close = useCallback(() => {
    setOpen(null);
    if (idFromHash()) {
      if (pushed.current) {
        pushed.current = false;
        history.back();
      } else clearHash();
    }
  }, []);

  return (
    <>
      <a className="skip" href="#work">Skip to work</a>
      <Nav />
      <main>
        <Hero />
        <Pile onOpen={openProject} />
        <Brief />
        <Speed />
        <div className="blue-world">
          <Work onOpen={openProject} />
          <Pocket />
          <Contact />
        </div>
      </main>
      <WhatsAppButton hidden={!!open} />
      <Modal id={open} onClose={close} onGo={goProject} />
    </>
  );
}
