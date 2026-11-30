import { useState } from "react";
import { useModal } from "../hooks.js";

export function Section({ id, title, subtitle, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
        {children}
      </div>
    </section>
  );
}

export function Tags({ tags = [], max }) {
  const list = max ? tags.slice(0, max) : tags;
  return (
    <div className="tags">
      {list.map((t) => (
        <span key={t} className="tag">{t}</span>
      ))}
    </div>
  );
}

export function TagFilter({ tags, active, onChange }) {
  return (
    <div className="filters" role="toolbar" aria-label="Filter by tag">
      {tags.map((t) => (
        <button key={t} className={`chip ${t === active ? "active" : ""}`} onClick={() => onChange(t)}>
          {t}
        </button>
      ))}
    </div>
  );
}

export function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;
  return (
    <nav className="pagination" aria-label="Pages">
      <button className="chip" disabled={page === 1} onClick={() => onChange(page - 1)}>Previous</button>
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
        <button key={n} className={`chip ${n === page ? "active" : ""}`} onClick={() => onChange(n)}>{n}</button>
      ))}
      <button className="chip" disabled={page === pages} onClick={() => onChange(page + 1)}>Next</button>
    </nav>
  );
}

/** Image that falls back to a neat gradient block with the title if the file is missing. */
export function SafeImage({ src, alt, className }) {
  const [broken, setBroken] = useState(!src);
  if (broken) {
    return (
      <div className={`${className} img-fallback`} role="img" aria-label={alt}>
        <span>{alt}</span>
      </div>
    );
  }
  return <img src={src} alt={alt} className={className} loading="lazy" onError={() => setBroken(true)} />;
}

export function Modal({ open, onClose, title, children }) {
  useModal(open, onClose);
  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="glass modal" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <header className="modal-header">
          <h3>{title}</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Close">✕</button>
        </header>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}
