import Link from "next/link";

export default function NotFound() {
  return (
    <div className="hero">
      <h1>Page not found</h1>
      <p>
        <Link href="/problems">Back to the problems</Link>
      </p>
    </div>
  );
}
