"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/problems", label: "Problems" },
  { href: "/cheatsheet", label: "Cheat sheet" },
];

export default function Nav() {
  const pathname = usePathname();
  return (
    <header className="nav">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="nav-inner">
        <Link href="/" className="brand" aria-current={pathname === "/" ? "page" : undefined}>
          AlgoLab <span>Final</span>
        </Link>
        <nav aria-label="Main">
          {links.map((l) => {
            const active = pathname === l.href || pathname.startsWith(`${l.href}/`);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={active ? "active" : undefined}
                aria-current={pathname === l.href ? "page" : active ? "true" : undefined}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
