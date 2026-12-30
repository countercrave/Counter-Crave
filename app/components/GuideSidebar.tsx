"use client";

import { useEffect, useState } from "react";

export type GuideSidebarItem = { id: string; label: string };

/**
 * Sticky left sidebar navigation for guide pages (Saahil 2026-12-30).
 * Desktop: always visible beside the article, active section highlighted
 * while scrolling. Mobile: one compact bar; tapping opens a panel capped
 * at 60vh so it never covers the whole screen.
 */
export function GuideSidebar({ items }: { items: GuideSidebarItem[] }) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      // A section counts as current once it reaches the top third.
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  return (
    <aside
      className={`guide-sidebar${open ? " is-open" : ""}`}
      aria-label="Article navigation"
    >
      <button
        type="button"
        className="guide-sidebar-toggle"
        aria-expanded={open}
        aria-controls="guide-sidebar-nav"
        onClick={() => setOpen((value) => !value)}
      >
        <span>In this guide</span>
        <span aria-hidden="true">{open ? "▴" : "▾"}</span>
      </button>
      <span className="guide-sidebar-heading">In this guide</span>
      <nav id="guide-sidebar-nav">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={item.id === activeId ? "is-active" : undefined}
            aria-current={item.id === activeId ? "true" : undefined}
            onClick={() => {
              setActiveId(item.id);
              setOpen(false);
            }}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}
