import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CodeBlock from "@/components/CodeBlock";
import KeyboardPager from "@/components/KeyboardPager";
import PracticeToggle from "@/components/PracticeToggle";
import SampleTable from "@/components/SampleTable";
import TopicSiblings from "@/components/TopicSiblings";
import { problems } from "@/lib/problems";
import { topicById } from "@/lib/topics";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

const order = problems.map((x) => x.id);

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
  const siblings = problems.filter((x) => x.topic === p.topic).map(({ id, title }) => ({ id, title }));
  const topicHref = `/problems?topic=${p.topic}`;

  return (
    <article className="problem">
      <KeyboardPager order={order} current={p.id} />
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li>
            <Link href="/problems">Problems</Link>
          </li>
          <li>
            <Link href={topicHref}>{topic.name}</Link>
          </li>
          <li aria-current="page">{p.id}</li>
        </ol>
        <span className="position">
          {index + 1} / {problems.length}
        </span>
      </nav>
      <header className="problem-head">
        <div>
          <p className="problem-id">{p.id}</p>
          <h1>{p.title}</h1>
          <p className="meta">
            <Link href={topicHref} className={`tag tag-${p.topic}`}>
              {topic.short}
            </Link>
            <span>{p.limits}</span>
            <span>Target: {p.complexity}</span>
            <Link href={`/cheatsheet#${topic.sheet}`}>Cheat sheet templates →</Link>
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

      <nav className="pager" aria-label="Previous and next task">
        {prev ? (
          <Link href={`/problems/${prev.id}`} className="pager-link prev" rel="prev">
            <span className="pager-label">← Previous{prev.topic !== p.topic && ` · ${topicById[prev.topic].short}`}</span>
            <span className="pager-title">
              <span className="pager-id">{prev.id}</span> {prev.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/problems/${next.id}`} className="pager-link next" rel="next">
            <span className="pager-label">
              {next.topic !== p.topic && `${topicById[next.topic].short} · `}Next →
            </span>
            <span className="pager-title">
              <span className="pager-id">{next.id}</span> {next.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
      <p className="kbd-hint muted">
        Tip: <kbd>←</kbd> <kbd>→</kbd> move between tasks.
      </p>

      <section className="more">
        <h2>
          {topic.name} <span className="muted">({siblings.length})</span>
        </h2>
        <TopicSiblings current={p.id} items={siblings} />
      </section>
    </article>
  );
}
