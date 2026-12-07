import type { Sample } from "@/lib/types";
import CopyButton from "./CopyButton";

export default function SampleTable({ samples }: { samples: Sample[] }) {
  return (
    <div className="samples">
      {samples.map((s, i) => (
        <div className="sample" key={i}>
          <div className="sample-col">
            <div className="sample-head">
              <span>Input {samples.length > 1 ? i + 1 : ""}</span>
              <CopyButton text={s.input} />
            </div>
            <pre className="plain">{s.input.replace(/\n$/, "")}</pre>
          </div>
          <div className="sample-col">
            <div className="sample-head">
              <span>Output</span>
            </div>
            <pre className="plain">{s.output.replace(/\n$/, "")}</pre>
          </div>
        </div>
      ))}
    </div>
  );
}
