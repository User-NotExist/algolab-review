import type { Metadata } from "next";
import Link from "next/link";
import CodeBlock from "@/components/CodeBlock";
import SheetToc, { type TocItem } from "@/components/SheetToc";
import { concepts, cppTraps, inputFormats, limits, patterns, pitfalls, references, stl, syntax, templateGroups } from "@/lib/cheatsheet";

export const metadata: Metadata = { title: "Cheat sheet" };

// Link targets for a concept's "Templates" line: every template, plus the reference sections.
const templateTitles: Record<string, { href: string; label: string }> = {
  stl: { href: "#stl", label: "STL quick reference" },
  traps: { href: "#traps", label: "C++ traps" },
  ...Object.fromEntries(
    templateGroups.flatMap((g) => g.templates.map((t) => [t.id, { href: `#t-${t.id}`, label: t.title }])),
  ),
};

const toc: TocItem[] = [
  { id: "patterns", label: "Pattern finder" },
  { id: "limits", label: "Limits" },
  {
    id: "concepts",
    label: "How each topic works",
    children: concepts.map((c) => ({ id: `c-${c.id}`, label: c.title })),
  },
  { id: "syntax", label: "C++ syntax decoder" },
  ...templateGroups.map((g) => ({
    id: g.id,
    label: g.title,
    children: g.templates.map((t) => ({ id: `t-${t.id}`, label: t.title })),
  })),
  { id: "stl", label: "STL reference" },
  { id: "traps", label: "C++ traps" },
  { id: "pitfalls", label: "Pitfalls" },
  { id: "references", label: "References" },
];

export default function CheatSheetPage() {
  return (
    <div className="sheet">
      <SheetToc items={toc} />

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
                  <th>Past task (input order)</th>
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
                        <div key={t} className="task-ref">
                          <Link href={`/problems/${t}`}>{t}</Link>
                          {inputFormats[t] && <span className="input-format">{inputFormats[t]}</span>}
                        </div>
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

        <section id="concepts">
          <h2>How each topic works</h2>
          <p>
            What each technique does, why it works, how to recognise it in a statement and the mistakes that cost
            points. The templates further down hold the code.
          </p>
          {concepts.map((c) => (
            <div key={c.id} id={`c-${c.id}`} className="concept">
              <h3>{c.title}</h3>
              <p>{c.idea}</p>
              {c.parts.map((part) => {
                const List = part.ordered ? "ol" : "ul";
                return (
                  <div key={part.heading}>
                    <h4>{part.heading}</h4>
                    <List>
                      {part.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </List>
                  </div>
                );
              })}
              {c.why && (
                <p>
                  <strong>Why it is correct:</strong> {c.why}
                </p>
              )}
              <p>
                <strong>Cost:</strong> {c.complexity}
              </p>
              <p className="concept-links">
                <strong>Templates:</strong>{" "}
                {c.templates.map((id, i) => (
                  <span key={id}>
                    {i > 0 && " · "}
                    <a href={templateTitles[id].href}>{templateTitles[id].label}</a>
                  </span>
                ))}
                <br />
                <strong>Past tasks:</strong>{" "}
                {c.tasks.map((t, i) => (
                  <span key={t}>
                    {i > 0 && " · "}
                    <Link href={`/problems/${t}`}>{t}</Link>
                  </span>
                ))}
              </p>
            </div>
          ))}
        </section>

        <section id="syntax">
          <h2>C++ syntax decoder</h2>
          <p>The templates below use these. Read this once if C++ is not your daily language.</p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>You see</th>
                  <th>It means</th>
                </tr>
              </thead>
              <tbody>
                {syntax.map((s) => (
                  <tr key={s.see}>
                    <td>
                      <code>{s.see}</code>
                    </td>
                    <td>{s.means}</td>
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
              <div key={t.id} id={`t-${t.id}`} className="template">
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

        <section id="traps">
          <h2>C++ traps (compile errors and silent bugs)</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Trap</th>
                  <th>Fix</th>
                </tr>
              </thead>
              <tbody>
                {cppTraps.map((t) => (
                  <tr key={t.trap}>
                    <td>{t.trap}</td>
                    <td>{t.fix}</td>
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
