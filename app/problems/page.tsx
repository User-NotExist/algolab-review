import type { Metadata } from "next";
import ProblemBrowser from "@/components/ProblemBrowser";
import { problems } from "@/lib/problems";

export const metadata: Metadata = { title: "Problems" };

export default function ProblemsPage() {
  const items = problems.map(({ id, title, topic, complexity, limits }) => ({ id, title, topic, complexity, limits }));
  return (
    <>
      <h1>Problems</h1>
      <p className="muted">Filter by pattern or search by task id. Progress is stored in this browser only.</p>
      <ProblemBrowser items={items} />
    </>
  );
}
