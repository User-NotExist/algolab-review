import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CodeBlock from "@/components/CodeBlock";
import PracticeToggle from "@/components/PracticeToggle";
import SampleTable from "@/components/SampleTable";
import { problems } from "@/lib/problems";
import { topicById } from "@/lib/topics";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return problems.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = problems.find((x) => x.id === id);
  return { title: p ? `${p.id} — ${p.title}` : "Not found" };
}

export default async function ProblemPage({ params }: Props) {
  const { id } = await params;
  const index = problems.findIndex((x) => x.id === id);
  if (index < 0) notFound();
  const p = problems[index];
  const prev = problems[index - 1];
  const next = problems[index + 1];
  const topic = topicById[p.topic];

  return (
    <article className="problem">
      <Link href="/problems" className="back">
        ← All problems
      </Link>
      <header className="problem-head">
        <div>
          <p className="problem-id">{p.id}</p>
          <h1>{p.title}</h1>
          <p className="meta">
            <Link href={`/problems?topic=${p.topic}`} className={`tag tag-${p.topic}`}>
              {topic.short}
            </Link>
            <span>{p.limits}</span>
            <span>Target: {p.complexity}</span>
          </p>
        </div>
        <PracticeToggle id={p.id} />
      </header>

      <section>
        <h2>Task</h2>
        <p>{p.statement}</p>
      </section>

      <section>
        <h2>Samples</h2>
        <SampleTable samples={p.samples} />
      </section>

      <details className="reveal">
        <summary>Hint: key idea</summary>
        <ul>
          {p.keyIdeas.map((k, i) => (
            <li key={i}>{k}</li>
          ))}
        </ul>
        {p.pitfalls.length > 0 && (
          <>
            <h3>Pitfalls</h3>
            <ul>
              {p.pitfalls.map((k, i) => (
                <li key={i}>{k}</li>
              ))}
            </ul>
          </>
        )}
      </details>

      <details className="reveal">
        <summary>Solution (C++)</summary>
        <CodeBlock code={p.code} title={`${p.id}.cpp`} />
      </details>

      <nav className="pager">
        {prev ? (
          <Link href={`/problems/${prev.id}`}>← {prev.id}</Link>
        ) : (
          <span />
        )}
        {next ? <Link href={`/problems/${next.id}`}>{next.id} →</Link> : <span />}
      </nav>
    </article>
  );
}
