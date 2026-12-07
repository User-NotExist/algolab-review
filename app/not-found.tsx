import Link from "next/link";

export default function NotFound() {
  return (
    <div className="hero">
      <h1>Page not found</h1>
      <p className="lead">That task or page does not exist.</p>
      <div className="hero-actions">
        <Link href="/problems" className="btn primary">
          Browse the problems
        </Link>
        <Link href="/cheatsheet" className="btn">
          Open the cheat sheet
        </Link>
        <Link href="/" className="btn">
          Home
        </Link>
      </div>
    </div>
  );
}
