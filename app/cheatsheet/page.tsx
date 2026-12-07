import type { Metadata } from "next";
import Link from "next/link";
import CodeBlock from "@/components/CodeBlock";
import { limits, patterns, pitfalls, references, stl, templateGroups } from "@/lib/cheatsheet";

export const metadata: Metadata = { title: "Cheat sheet" };

export default function CheatSheetPage() {
  return (
    <div className="sheet">
      <aside className="toc">
        <p className="toc-title">On this page</p>
        <a href="#patterns">Pattern finder</a>
        <a href="#limits">Limits</a>
        {templateGroups.map((g) => (
          <a key={g.id} href={`#${g.id}`}>
            {g.title}
          </a>
        ))}
        <a href="#stl">STL reference</a>
        <a href="#pitfalls">Pitfalls</a>
        <a href="#references">References</a>
      </aside>

      <div className="sheet-body">
        <h1>Cheat sheet</h1>
        <p className="lead">
          Match the wording of the new task to a pattern, check the limits, then paste the template. Every row comes
          from a past fin task.
        </p>

        <section id="patterns">
          <h2>Pattern finder</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>If the statement says…</th>
                  <th>Use</th>
                  <th>Past task</th>
                </tr>
              </thead>
              <tbody>
                {patterns.map((p, i) => (
                  <tr key={i}>
                    <td>{p.signal}</td>
                    <td>
                      <strong>{p.use}</strong>
                    </td>
                    <td className="task-links">
                      {p.tasks.map((t) => (
                        <Link key={t} href={`/problems/${t}`}>
                          {t}
                        </Link>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="limits">
          <h2>Limits → allowed complexity</h2>
          <p>About 1e8 simple operations fit in 1 second. int holds about 2.1e9.</p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>N up to</th>
                  <th>Allowed</th>
                  <th>Typical fin solution</th>
                </tr>
              </thead>
              <tbody>
                {limits.map((l) => (
                  <tr key={l.n}>
                    <td>{l.n}</td>
                    <td>{l.allowed}</td>
                    <td>{l.example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {templateGroups.map((g) => (
          <section key={g.id} id={g.id}>
            <h2>{g.title}</h2>
            <p>{g.intro}</p>
            {g.templates.map((t) => (
              <div key={t.id} className="template">
                <h3>{t.title}</h3>
                {t.note && <p className="muted">{t.note}</p>}
                <CodeBlock code={t.code} title={t.title} />
              </div>
            ))}
          </section>
        ))}

        <section id="stl">
          <h2>STL quick reference</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Need</th>
                  <th>Container</th>
                  <th>Key calls</th>
                </tr>
              </thead>
              <tbody>
                {stl.map((s) => (
                  <tr key={s.need}>
                    <td>{s.need}</td>
                    <td>
                      <code>{s.container}</code>
                    </td>
                    <td>
                      <code>{s.calls}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="pitfalls">
          <h2>Pitfalls that cost points</h2>
          <ul className="checklist">
            {pitfalls.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </section>

        <section id="references">
          <h2>Allowed references (no LLMs)</h2>
          <ul>
            {references.map((r) => (
              <li key={r.href}>
                <a href={r.href} target="_blank" rel="noreferrer">
                  {r.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
