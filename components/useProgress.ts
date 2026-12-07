"use client";

import { useCallback, useEffect, useState } from "react";

const KEY = "algolab-final:practiced";

// Practice progress lives in this browser only (localStorage). It can be empty or
// unavailable (private mode), so every access is guarded.
function read(): string[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function write(ids: string[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(ids));
    window.dispatchEvent(new Event("algolab-progress"));
  } catch {
    /* ignore */
  }
}

export function useProgress() {
  const [done, setDone] = useState<string[]>([]);

  useEffect(() => {
    const sync = () => setDone(read());
    sync();
    window.addEventListener("algolab-progress", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("algolab-progress", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const toggle = useCallback((id: string) => {
    const cur = read();
    write(cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]);
  }, []);

  return { done, toggle };
}
