"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { TopicId } from "@/lib/types";
import { topics } from "@/lib/topics";
import { useProgress } from "./useProgress";

export interface ProblemSummary {
  id: string;
  title: string;
  topic: TopicId;
  complexity: string;
  limits: string;
}

function isTopic(t: string | null): t is TopicId {
  return t !== null && topics.some((x) => x.id === t);
}

export default function ProblemBrowser({ items }: { items: ProblemSummary[] }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<TopicId | "all">("all");
  const [hideDone, setHideDone] = useState(false);
  const [ready, setReady] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const { done } = useProgress();

  // Read ?topic=…&q=…&todo=1 on the client (keeps the page fully static).
  useEffect(() => {
    const read = () => {
      const params = new URLSearchParams(window.location.search);
      const t = params.get("topic");
      setTopic(isTopic(t) ? t : "all");
      setQuery(params.get("q") ?? "");
      setHideDone(params.get("todo") === "1");
    };
    read();
    setReady(true);
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);

  // Mirror the filters into the URL, so Back from a task and shared links keep them.
  useEffect(() => {
    if (!ready) return;
    const params = new URLSearchParams();
    if (topic !== "all") params.set("topic", topic);
    if (query.trim()) params.set("q", query.trim());
    if (hideDone) params.set("todo", "1");
    const qs = params.toString();
    const url = `${window.location.pathname}${qs ? `?${qs}` : ""}`;
    if (url !== `${window.location.pathname}${window.location.search}`) {
      window.history.replaceState(window.history.state, "", url);
    }
  }, [ready, topic, query, hideDone]);

  // "/" jumps to the search box.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName))) return;
      e.preventDefault();
      searchRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (p) =>
        (topic === "all" || p.topic === topic) &&
        (!hideDone || !done.includes(p.id)) &&
        (q === "" || p.id.toLowerCase().includes(q) || p.title.toLowerCase().includes(q)),
    );
  }, [items, query, topic, hideDone, done]);

  const doneCount = items.filter((p) => done.includes(p.id)).length;
  const nextTodo = items.find((p) => !done.includes(p.id));
  const filtered = topic !== "all" || query.trim() !== "" || hideDone;

  return (
    <div>
      <div className="toolbar">
        <input
          ref={searchRef}
          className="search"
          type="search"
          placeholder="Search by task id or title…  (press /)"
          aria-label="Search tasks"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setQuery("");
              e.currentTarget.blur();
            }
          }}
        />
        <label className="hide-done">
          <input type="checkbox" checked={hideDone} onChange={(e) => setHideDone(e.target.checked)} />
          Hide practiced
        </label>
        <span className="progress-count">
          {doneCount} / {items.length} practiced
        </span>
        {nextTodo && doneCount > 0 && (
          <Link href={`/problems/${nextTodo.id}`} className="btn small">
            Next unpracticed: {nextTodo.id} →
          </Link>
        )}
      </div>

      <div className="chips" role="group" aria-label="Filter by pattern">
        <button
          type="button"
          className={`chip ${topic === "all" ? "active" : ""}`}
          aria-pressed={topic === "all"}
          onClick={() => setTopic("all")}
        >
          All ({items.length})
        </button>
        {topics.map((t) => (
          <button
            type="button"
            key={t.id}
            className={`chip ${topic === t.id ? "active" : ""}`}
            aria-pressed={topic === t.id}
            onClick={() => setTopic(t.id)}
          >
            {t.short} ({items.filter((p) => p.topic === t.id).length})
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="muted">
          No tasks match.{" "}
          {filtered && (
            <button
              type="button"
              className="link-btn"
              onClick={() => {
                setTopic("all");
                setQuery("");
                setHideDone(false);
              }}
            >
              Clear filters
            </button>
          )}
        </p>
      ) : (
        <ul className="card-grid">
          {shown.map((p) => (
            <li key={p.id}>
              <Link href={`/problems/${p.id}`} className={`card ${done.includes(p.id) ? "done" : ""}`}>
                <span className="card-id">{p.id}</span>
                <span className="card-title">{p.title}</span>
                <span className="card-meta">
                  <span className={`tag tag-${p.topic}`}>{topics.find((t) => t.id === p.topic)?.short}</span>
                  <span>{p.complexity}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
