"use client";

import { useEffect, useRef, useState } from "react";

export interface TocItem {
  id: string;
  label: string;
  children?: { id: string; label: string }[];
}

// Sticky table of contents that highlights the section in view (scroll-spy) and
// expands the template list of the active group.
export default function SheetToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState<string>(items[0]?.id ?? "");
  const [activeChild, setActiveChild] = useState<string>("");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ids = items.map((i) => i.id);
    const childIds = items.flatMap((i) => i.children?.map((c) => c.id) ?? []);
    let frame = 0;

    // The last heading above this line (just under the sticky header) is "current".
    const pick = (list: string[]) => {
      const line = 130; // below the sticky header (and the mobile TOC strip), with slack for subpixels
      let cur = "";
      for (const id of list) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) cur = id;
      }
      return cur;
    };

    const update = () => {
      frame = 0;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActive(atBottom ? ids[ids.length - 1] : pick(ids) || ids[0]);
      setActiveChild(atBottom ? "" : pick(childIds));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  // On narrow screens the TOC is a horizontal strip: keep the active link visible.
  useEffect(() => {
    const strip = listRef.current;
    const link = strip?.querySelector<HTMLElement>(`a[data-id="${active}"]`);
    if (!strip || !link || strip.scrollWidth <= strip.clientWidth) return;
    const left = link.offsetLeft - strip.clientWidth / 2 + link.offsetWidth / 2;
    strip.scrollTo({ left, behavior: "smooth" });
  }, [active]);

  // The active child must belong to the active group.
  const activeGroup = items.find((i) => i.id === active);
  const childInGroup = activeGroup?.children?.some((c) => c.id === activeChild) ? activeChild : "";

  return (
    <aside className="toc" aria-label="On this page">
      <p className="toc-title">On this page</p>
      <div className="toc-list" ref={listRef}>
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <div key={item.id} className="toc-item">
              <a
                href={`#${item.id}`}
                data-id={item.id}
                className={isActive ? "active" : undefined}
                aria-current={isActive ? "location" : undefined}
              >
                {item.label}
              </a>
              {isActive && item.children && item.children.length > 0 && (
                <div className="toc-children">
                  {item.children.map((c) => (
                    <a
                      key={c.id}
                      href={`#${c.id}`}
                      className={c.id === childInGroup ? "active" : undefined}
                      aria-current={c.id === childInGroup ? "location" : undefined}
                    >
                      {c.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <a href="#main" className="toc-top">
        ↑ Back to top
      </a>
    </aside>
  );
}
