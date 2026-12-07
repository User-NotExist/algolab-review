import { highlightCpp } from "@/lib/highlight";
import CopyButton from "./CopyButton";

export default function CodeBlock({ code, title }: { code: string; title?: string }) {
  const html = highlightCpp(code.replace(/\s+$/, ""));
  return (
    <figure className="code">
      <figcaption className="code-head">
        <span className="code-title">{title ?? "C++"}</span>
        <CopyButton text={code} />
      </figcaption>
      <pre>
        <code className="hljs language-cpp" dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
    </figure>
  );
}
