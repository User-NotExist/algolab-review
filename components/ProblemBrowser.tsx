"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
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

export default function ProblemBrowser({ items }: { items: ProblemSummary[] }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<TopicId | "all">("all");
  const [hideDone, setHideDone] = useState(false);
  const { done } = useProgress();

  // Read ?topic=… once on the client (keeps the page fully static).
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("topic");
    if (t && topics.some((x) => x.id === t)) setTopic(t as TopicId);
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

  return (
    <div>
      <div className="toolbar">
        <input
          className="search"
          type="search"
          placeholder="Search by task id or title…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <label className="hide-done">
          <input type="checkbox" checked={hideDone} onChange={(e) => setHideDone(e.target.checked)} />
          Hide practiced
        </label>
        <span className="progress-count">
          {doneCount} / {items.length} practiced
        </span>
      </div>

      <div className="chips">
        <button className={`chip ${topic === "all" ? "active" : ""}`} onClick={() => setTopic("all")}>
          All ({items.length})
        </button>
        {topics.map((t) => (
          <button
            key={t.id}
            className={`chip ${topic === t.id ? "active" : ""}`}
            onClick={() => setTopic(t.id)}
          >
            {t.short} ({items.filter((p) => p.topic === t.id).length})
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="muted">No tasks match.</p>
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
