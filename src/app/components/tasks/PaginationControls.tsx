"use client";
import React from "react";

type Props = {
  current: number;
  last: number;
  onChange: (page: number) => void;
};

export default function PaginationControls({ current, last, onChange }: Props) {
  const pages: number[] = [];
  for (let i = 1; i <= last; i++) pages.push(i);

  return (
    <div className="mt-6 flex items-center justify-center gap-2">
      <button
        className="btn px-3 py-1 disabled:opacity-50"
        disabled={current <= 1}
        onClick={() => onChange(current - 1)}
      >
        Prev
      </button>

      <div className="flex gap-2">
        {pages.map((p) => (
          <button
            key={p}
            onClick={() => onChange(p)}
            className={`px-3 py-1 rounded-md border ${p === current ? "bg-[var(--color-accent)] text-white" : "bg-[var(--color-card)]"}`}
          >
            {p}
          </button>
        ))}
      </div>

      <button
        className="btn px-3 py-1 disabled:opacity-50"
        disabled={current >= last}
        onClick={() => onChange(current + 1)}
      >
        Next
      </button>
    </div>
  );
}
