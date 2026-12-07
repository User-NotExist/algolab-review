"use client";

import { useProgress } from "./useProgress";

export default function PracticeToggle({ id }: { id: string }) {
  const { done, toggle } = useProgress();
  const checked = done.includes(id);
  return (
    <label className={`practice ${checked ? "on" : ""}`}>
      <input type="checkbox" checked={checked} onChange={() => toggle(id)} />
      {checked ? "Practiced" : "Mark as practiced"}
    </label>
  );
}
