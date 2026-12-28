"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type SearchItem = { title: string; href: string; kind: string; keywords: string };

export function HeaderSearch() {
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<SearchItem[]>([]);
  const [open, setOpen] = useState(false);
  const loaded = useRef(false);
  const router = useRouter();

  async function loadIndex() {
    if (loaded.current) return;
    loaded.current = true;
    try {
      const response = await fetch("/api/search");
      if (response.ok) setItems((await response.json()) as SearchItem[]);
    } catch {
      loaded.current = false;
    }
  }

  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const results = terms.length
    ? items
        .filter((item) => terms.every((term) => item.keywords.includes(term)))
        .sort((a, b) => Number(b.title.toLowerCase().includes(terms[0])) - Number(a.title.toLowerCase().includes(terms[0])))
        .slice(0, 8)
    : [];

  useEffect(() => {
    if (query.trim().length >= 2) void loadIndex();
  }, [query]);

  return (
    <div className="header-search">
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          if (results[0]) {
            setOpen(false);
            router.push(results[0].href);
          }
        }}
      >
        <label className="sr-only" htmlFor="site-search">Search guides and products</label>
        <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" focusable="false">
          <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2.4" />
          <path d="m16.5 16.5 4.5 4.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        <input
          id="site-search"
          type="search"
          value={query}
          placeholder="Search guides, products…"
          autoComplete="off"
          onFocus={() => { setOpen(true); void loadIndex(); }}
          onBlur={() => window.setTimeout(() => setOpen(false), 160)}
          onChange={(event) => { setQuery(event.target.value); setOpen(true); }}
          onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }}
        />
      </form>
      {open && query.trim().length >= 2 && (
        <div className="header-search-results" role="listbox" aria-label="Search results">
          {results.length > 0 ? results.map((item) => (
            <Link key={`${item.href}-${item.title}`} href={item.href} role="option" aria-selected="false" onClick={() => setOpen(false)}>
              <span>{item.kind}</span>
              <strong>{item.title}</strong>
            </Link>
          )) : <p>No matches yet — try “air fryer”, “blender” or a brand name.</p>}
        </div>
      )}
    </div>
  );
}
