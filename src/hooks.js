import { useEffect, useMemo, useState } from "react";

/** Cycles through words with a typing / deleting effect. */
export function useTyped(words, { type = 70, erase = 35, hold = 1400 } = {}) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    let delay = deleting ? erase : type;
    if (!deleting && text === word) delay = hold;
    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setI((n) => n + 1);
      } else setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, i, words, type, erase, hold]);

  return text;
}

/** Tag filter + pagination shared by Projects and Certificates. */
export function useFilteredPages(items, { topN, perPage }) {
  const [tag, setTag] = useState("All");
  const [page, setPage] = useState(1);

  const tags = useMemo(() => {
    const counts = {};
    items.forEach((it) => it.tags?.forEach((t) => (counts[t] = (counts[t] || 0) + 1)));
    return ["All", ...Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, topN).map(([t]) => t)];
  }, [items, topN]);

  const filtered = useMemo(
    () => (tag === "All" ? items : items.filter((it) => it.tags?.includes(tag))),
    [items, tag]
  );
  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const current = filtered.slice((page - 1) * perPage, page * perPage);

  const chooseTag = (t) => {
    setTag(t);
    setPage(1);
  };
  return { tags, tag, chooseTag, page, setPage, pages, current };
}

/** Closes on Escape and locks page scroll while open. */
export function useModal(open, onClose) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);
}
