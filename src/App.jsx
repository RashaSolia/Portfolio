import { useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Work from "./components/Work";
import About from "./components/About";
import Skills from "./components/Skills";
import Timeline from "./components/Timeline";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { IconArrowUp } from "./components/icons";
import { usePointer, useReveal } from "./lib/motion";
import "./index.css";

export default function App() {
  const [showTop, setShowTop] = useState(false);

  useReveal();
  usePointer();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 640);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a className="skip" href="#work">
        Skip to work
      </a>
      <Header />
      <main>
        <Hero />
        <Work />
        <About />
        <Skills />
        <Timeline />
        <Contact />
      </main>
      <Footer />
      <a
        className="to-top"
        href="#top"
        data-show={showTop}
        aria-label="Back to top"
      >
        <IconArrowUp />
      </a>
    </>
  );
}
