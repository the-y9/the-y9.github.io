import certificates from "../../data/certificates.json";
import { useFilteredPages } from "../hooks.js";
import { Section, SafeImage, Tags, TagFilter, Pagination } from "./ui.jsx";

const sorted = [...certificates].sort((a, b) => new Date(b.issued) - new Date(a.issued));

export default function Certificates() {
  const { tags, tag, chooseTag, page, setPage, pages, current } = useFilteredPages(sorted, { topN: 5, perPage: 4 });
  return (
    <Section id="Certificates" title="Certificates">
      <TagFilter tags={tags} active={tag} onChange={chooseTag} />
      <div className="grid grid-4">
        {current.map((c) => {
          const hasLink = c.link && c.link !== "#";
          const Wrapper = hasLink ? "a" : "div";
          return (
            <Wrapper key={c.title} className="glass card cert-card" {...(hasLink ? { href: c.link, target: "_blank", rel: "noreferrer" } : {})}>
              <SafeImage src={c.image} alt={c.title} className="card-img contain" />
              <div className="card-body">
                <h3>{c.title}</h3>
                <p className="muted small">{c.issuer} · {c.issued}</p>
                <Tags tags={c.tags} max={3} />
              </div>
            </Wrapper>
          );
        })}
      </div>
      <Pagination page={page} pages={pages} onChange={setPage} />
    </Section>
  );
}
