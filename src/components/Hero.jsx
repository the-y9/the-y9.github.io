import { useTyped } from "../hooks.js";

const roles = ["AI Engineer", "Business Analyst", "Builder of Tools"];

export default function Hero() {
  const typed = useTyped(roles);
  return (
    <div id="home" className="hero">
      <div className="glass hero-content">
        <h1>Yash Mishra</h1>
        <p className="hero-roles">
          <span className="typed">{typed}</span>
          <span className="cursor">|</span>
        </p>
        <p className="hero-line">I build apps and turn messy business data into decisions.</p>
        <div className="hero-cta">
          <a className="btn primary" href="#Projects">See my work</a>
          <a className="btn ghost" href="#Connect">Get in touch</a>
        </div>
      </div>
    </div>
  );
}
