import Link from "next/link";
import { problems } from "@/lib/problems";
import { topics } from "@/lib/topics";

export default function Home() {
  const counts = Object.fromEntries(topics.map((t) => [t.id, problems.filter((p) => p.topic === t.id).length]));
  return (
    <>
      <section className="hero">
        <h1>Algorithm Lab — Final exam prep</h1>
        <p className="lead">
          All {problems.length} past final-exam tasks (fin59 to fin68), grouped into {topics.length} patterns. Each
          task has the statement, key idea, sample tests and a C++ solution that passes every sample.
        </p>
        <div className="hero-actions">
          <Link href="/problems" className="btn primary">
            Practice the tasks
          </Link>
          <Link href="/cheatsheet" className="btn">
            Open the cheat sheet
          </Link>
        </div>
      </section>

      <h2>Patterns</h2>
      <ul className="topic-grid">
        {topics.map((t) => (
          <li key={t.id}>
            <Link href={`/problems?topic=${t.id}`} className="topic-card">
              <span className="topic-count">{counts[t.id]}</span>
              <span className="topic-name">{t.name}</span>
              <span className="topic-blurb">{t.blurb}</span>
            </Link>
          </li>
        ))}
      </ul>

      <h2>How to study</h2>
      <ol className="steps">
        <li>Read a task statement and decide the pattern before opening anything else.</li>
        <li>Open the hint only if you are stuck; write your own solution first.</li>
        <li>Run it on the samples (copy buttons are on every input), then compare with the solution.</li>
        <li>Mark the task as practiced; your progress is saved in this browser.</li>
        <li>On exam day, use the cheat sheet&apos;s pattern finder to match the new task to a template.</li>
      </ol>
    </>
  );
}
