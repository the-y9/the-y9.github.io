import { useState } from "react";
import projects from "../../data/projects.json";
import { useFilteredPages } from "../hooks.js";
import { Section, SafeImage, Tags, TagFilter, Pagination, Modal } from "./ui.jsx";

const asList = (v) => (Array.isArray(v) ? v : v ? [v] : []);

export default function Projects() {
  const { tags, tag, chooseTag, page, setPage, pages, current } = useFilteredPages(projects, { topN: 7, perPage: 6 });
  const [selected, setSelected] = useState(null);

  return (
    <Section
      id="Projects"
      title="Projects"
      subtitle={<>The idea behind each one is under <em>Vision</em>. See my coding activity <a href="https://the-y9.github.io/GitSense-Commits/viewer/" target="_blank" rel="noreferrer">here</a>.</>}
    >
      <TagFilter tags={tags} active={tag} onChange={chooseTag} />
      <div className="grid grid-3">
        {current.map((p) => (
          <article key={p.title} className="glass card project-card">
            <button className="img-btn" onClick={() => setSelected(p)} aria-label={`Open ${p.title}`}>
              <SafeImage src={p.image} alt={p.title} className="card-img" />
            </button>
            <div className="card-body">
              <h3>{p.title}</h3>
              <p className="desc">{p.description}</p>
              {p.vision && <div className="vision-teaser"><p><span>Vision</span> {p.vision}</p></div>}
              <Tags tags={p.tags} max={5} />
            </div>
            <footer className="card-actions">
              <button className="btn small" onClick={() => setSelected(p)}>Vision & details</button>
              {p.link && <a className="btn small ghost-dark" href={p.link} target="_blank" rel="noreferrer">Code</a>}
              {p.demo && <a className="btn small ghost-dark" href={p.demo} target="_blank" rel="noreferrer">Demo</a>}
              {p.private && <span className="private">Private · built at work</span>}
            </footer>
          </article>
        ))}
      </div>
      <Pagination page={page} pages={pages} onChange={setPage} />

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.title || ""}>
        {selected && (
          <>
            <SafeImage src={selected.image} alt={selected.title} className="modal-img" />
            <p>{selected.description}</p>
            {selected.vision && (
              <div className="vision-box">
                <h4>Vision</h4>
                <p>{selected.vision}</p>
              </div>
            )}
            {asList(selected.challenges).length > 0 && (
              <>
                <h4>Challenges</h4>
                <ul>{asList(selected.challenges).map((c) => <li key={c}>{c}</li>)}</ul>
              </>
            )}
            {asList(selected.lessons).length > 0 && (
              <>
                <h4>What I learned</h4>
                <ul>{asList(selected.lessons).map((l) => <li key={l}>{l}</li>)}</ul>
              </>
            )}
            <Tags tags={selected.tags} />
            <div className="card-actions">
              {selected.link && <a className="btn small" href={selected.link} target="_blank" rel="noreferrer">View code</a>}
              {selected.demo && <a className="btn small ghost-dark" href={selected.demo} target="_blank" rel="noreferrer">Live demo</a>}
            </div>
          </>
        )}
      </Modal>
    </Section>
  );
}
