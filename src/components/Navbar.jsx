import { useEffect, useState } from "react";

const links = ["About", "Education", "Experience", "Projects", "Certificates", "Connect"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // Highlight the tab of the section currently in view.
  useEffect(() => {
    const onScroll = () => {
      const probe = window.innerHeight * 0.35;
      let current = "";
      for (const id of links) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= probe) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = links[links.length - 1];
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled || open ? "scrolled" : ""}`}>
      <div className="glass navbar-inner">
        <a className="brand" href="#home">Yash Mishra</a>
        <button className="menu-btn" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          ☰
        </button>
        <nav className={`nav-links ${open ? "open" : ""}`}>
          {links.map((l) => (
            <a key={l} href={`#${l}`} className={active === l ? "active" : ""} aria-current={active === l ? "true" : undefined} onClick={() => setOpen(false)}>{l}</a>
          ))}
          <details className="resume">
            <summary>Resume</summary>
            <div className="glass resume-menu">
              <a href="/resume/Yash_Mishra_CV_AI_Engineer.pdf" target="_blank" rel="noreferrer">AI Engineer CV</a>
              <a href="/resume/Yash_Mishra_CV_Business_Analyst.pdf" target="_blank" rel="noreferrer">Business Analyst CV</a>
            </div>
          </details>
        </nav>
      </div>
    </header>
  );
}
