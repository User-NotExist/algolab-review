"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

// ← / → (or k / j) move between tasks; ignored while typing or with modifier keys.
// The neighbour is worked out from the URL at key-press time, not from props: after a
// quick key press the URL has already changed while the old page is still rendered.
export default function KeyboardPager({ order, current }: { order: string[]; current: string }) {
  const router = useRouter();

  useEffect(() => {
    const i = order.indexOf(current);
    if (i > 0) router.prefetch(`/problems/${order[i - 1]}`);
    if (i >= 0 && i < order.length - 1) router.prefetch(`/problems/${order[i + 1]}`);
  }, [router, order, current]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || e.repeat) return;
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName))) return;
      const step = e.key === "ArrowLeft" || e.key === "k" ? -1 : e.key === "ArrowRight" || e.key === "j" ? 1 : 0;
      if (!step) return;
      const id = decodeURIComponent(window.location.pathname.split("/").pop() ?? "");
      const target = order[order.indexOf(id) + step];
      if (order.indexOf(id) < 0 || !target) return;
      e.preventDefault();
      router.push(`/problems/${target}`);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router, order]);

  return null;
}
