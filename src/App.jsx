import { useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Education from "./components/Education.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import Certificates from "./components/Certificates.jsx";
import Footer from "./components/Footer.jsx";

/** Moves a soft light across glass surfaces under the cursor. */
function useGlassSheen() {
  useEffect(() => {
    const onMove = (e) => {
      const el = e.target.closest?.(".glass");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
}

export default function App() {
  useGlassSheen();
  return (
    <>
      <div className="backdrop" aria-hidden="true" />
      <Navbar />
      <Hero />
      <main>
        <About />
        <Education />
        <Experience />
        <Projects />
        <Certificates />
      </main>
      <Footer />
    </>
  );
}
