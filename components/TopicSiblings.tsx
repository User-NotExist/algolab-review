"use client";

import Link from "next/link";
import { useProgress } from "./useProgress";

export default function TopicSiblings({
  current,
  items,
}: {
  current: string;
  items: { id: string; title: string }[];
}) {
  const { done } = useProgress();
  return (
    <ol className="siblings">
      {items.map((p) => {
        const isCurrent = p.id === current;
        const isDone = done.includes(p.id);
        const cls = ["sibling", isCurrent ? "current" : "", isDone ? "done" : ""].filter(Boolean).join(" ");
        return (
          <li key={p.id}>
            {isCurrent ? (
              <span className={cls} aria-current="page">
                <span className="sibling-id">{p.id}</span> {p.title}
              </span>
            ) : (
              <Link href={`/problems/${p.id}`} className={cls}>
                <span className="sibling-id">{p.id}</span> {p.title}
                {isDone && <span className="sr-only"> (practiced)</span>}
              </Link>
            )}
          </li>
        );
      })}
    </ol>
  );
}
