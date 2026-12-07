import Link from "next/link";

export default function Nav() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <Link href="/" className="brand">
          AlgoLab <span>Final</span>
        </Link>
        <nav>
          <Link href="/problems">Problems</Link>
          <Link href="/cheatsheet">Cheat sheet</Link>
        </nav>
      </div>
    </header>
  );
}
