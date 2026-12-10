import { useCallback, useEffect, useState } from "react";
import Nav from "./components/Nav";
import Modal from "./components/Modal";
import Hero from "./sections/Hero";
import Pile from "./sections/Pile";
import Brief from "./sections/Brief";
import Speed from "./sections/Speed";
import Work from "./sections/Work";
import Pocket from "./sections/Pocket";
import Contact from "./sections/Contact";
import { useLenis } from "./hooks/lenis";
import { reducedMotion } from "./hooks/ticker";

export default function App() {
  const [open, setOpen] = useState(null);
  useLenis({ enabled: !reducedMotion() });

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  }, []);

  const close = useCallback(() => setOpen(null), []);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Pile onOpen={setOpen} />
        <Brief />
        <Speed />
        <div className="blue-world">
          <Work onOpen={setOpen} />
          <Pocket />
          <Contact />
        </div>
      </main>
      <Modal id={open} onClose={close} />
    </>
  );
}
