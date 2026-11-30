import skills from "../../data/skills.json";
import { Section } from "./ui.jsx";

const categories = {
  language: "Languages",
  framework: "Frameworks",
  tool: "Tools",
  database: "Databases",
  concept: "Concepts",
};
const levels = ["advanced", "practitioner", "learner"];

const domains = [
  "AI engineering · LLMs & RAG",
  "Business analytics & strategy",
  "Backend & APIs",
  "Internal tools & authentication",
];

export default function About() {
  const grouped = {};
  skills.forEach((s) => {
    const cat = categories[s.category] || s.category;
    (grouped[cat] ||= []).push(s);
  });
  Object.values(grouped).forEach((list) =>
    list.sort((a, b) => levels.indexOf(a.level) - levels.indexOf(b.level))
  );

  return (
    <Section id="About" title="About">
      <div className="about-grid">
        <div className="glass card about-text">
          <p>
            Hi, I'm Yash: an <strong>AI engineer</strong> and <strong>business analyst</strong>. At Quality
            Austria Central Asia I work with the company's revenue data and help shape strategy, and I build
            the tools behind it: React dashboards, Python data pipelines and the single sign-on portal that
            management uses to reach its internal dashboards.
          </p>
          <p>
            Before that, as an AI engineer at Sunworks, I designed and deployed a RAG system on local LLMs and
            built Django back ends for financial analysis.
          </p>
          <p>
            What I enjoy most is the full loop: start from a messy business question, decide whether it needs
            AI or simply good analysis, and ship something people actually use.
          </p>
          <h4>Domains</h4>
          <ul className="domains">
            {domains.map((d) => <li key={d}>{d}</li>)}
          </ul>
        </div>

        <div className="glass card skills">
          <div className="legend">
            {levels.map((l) => (
              <span key={l} className={`skill lvl-${l}`}>{l}</span>
            ))}
          </div>
          {Object.entries(grouped).map(([cat, list]) => (
            <div key={cat} className="skill-group">
              <h4>{cat}</h4>
              <div className="skill-list">
                {list.map((s) => (
                  <span key={s.name} className={`skill lvl-${s.level}`}>{s.name}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
