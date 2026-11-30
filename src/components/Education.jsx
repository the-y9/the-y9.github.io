import education from "../../data/edu.json";
import { Section, SafeImage } from "./ui.jsx";

export default function Education() {
  const list = [...education].sort((a, b) => b.endYear - a.endYear);
  return (
    <Section id="Education" title="Education">
      <div className="grid grid-2">
        {list.map((e) => (
          <a key={e.degree} className="glass card edu-card" href={e.link} target="_blank" rel="noreferrer">
            <SafeImage src={e.image} alt={e.institution} className="card-img" />
            <div className="card-body">
              <h3>{e.degree}</h3>
              <p className="muted">{e.institution} · {e.country}</p>
              <p className="muted small">{e.duration}</p>
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}
