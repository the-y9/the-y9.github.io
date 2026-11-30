import { useState } from "react";
import experience from "../../data/exp.json";
import { Section, SafeImage, Tags, Modal } from "./ui.jsx";

export default function Experience() {
  const [selected, setSelected] = useState(null);
  return (
    <Section id="Experience" title="Experience">
      <div className="timeline">
        {experience.map((x) => (
          <article key={x.company} className="glass card exp-card">
            <a href={x.link} target="_blank" rel="noreferrer" className="exp-logo">
              <SafeImage src={x.image} alt={x.company} className="logo-img" />
            </a>
            <div className="exp-body">
              <h3>{x.role}</h3>
              <p className="muted">{x.company}{x.department ? ` · ${x.department}` : ""}</p>
              <p className="muted small">{x.duration} · {x.location}</p>
              <Tags tags={x.tags} max={6} />
              {(x.description || x.responsibilities?.length) && (
                <button className="link-btn" onClick={() => setSelected(x)}>Know more →</button>
              )}
            </div>
          </article>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected ? `${selected.role} · ${selected.company}` : ""}>
        {selected && (
          <>
            <p className="muted small">{selected.duration} · {selected.location}</p>
            {selected.description && <p>{selected.description}</p>}
            {selected.responsibilities?.length > 0 && (
              <>
                <h4>What I do</h4>
                <ul>{selected.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul>
              </>
            )}
            {selected.achievements?.length > 0 && (
              <>
                <h4>Highlights</h4>
                <ul>{selected.achievements.map((a) => <li key={a}>{a}</li>)}</ul>
              </>
            )}
            {selected.techStack?.length > 0 && (
              <>
                <h4>Stack</h4>
                <Tags tags={selected.techStack} />
              </>
            )}
          </>
        )}
      </Modal>
    </Section>
  );
}
