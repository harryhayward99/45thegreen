"use client";

import { useMemo, useState } from "react";
import type { Review } from "@/content/reviews";

const filters = [
  { id: "all", label: "All" },
  { id: "denplan", label: "Denplan" },
  { id: "emergency", label: "Emergencies" },
  { id: "cosmetic", label: "Cosmetic" },
  { id: "nervous", label: "Nervous patients" },
  { id: "general", label: "General" },
] as const;

type FilterId = (typeof filters)[number]["id"];

export function ReviewsBrowser({ reviews }: { reviews: Review[] }) {
  const [filter, setFilter] = useState<FilterId>("all");
  const [index, setIndex] = useState(0);

  const filtered = useMemo(() => {
    if (filter === "all") return reviews;
    return reviews.filter((review) => review.topic === filter);
  }, [filter, reviews]);

  const safeIndex = filtered.length ? index % filtered.length : 0;
  const current = filtered[safeIndex];

  function selectFilter(next: FilterId) {
    setFilter(next);
    setIndex(0);
  }

  function step(delta: number) {
    if (!filtered.length) return;
    setIndex((value) => (value + delta + filtered.length) % filtered.length);
  }

  if (!current) {
    return (
      <p className="rounded-[1.5rem] border border-line bg-white/85 p-6 text-muted">
        No reviews in this category yet.
      </p>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {filters.map((item) => {
          const active = item.id === filter;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => selectFilter(item.id)}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold transition ${
                active
                  ? "border-forest bg-forest text-[#f4fff7]"
                  : "border-line bg-white/80 text-ink hover:border-forest/30"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <blockquote className="mt-6 min-h-[18rem] rounded-[1.75rem] border border-line bg-white/90 p-6 shadow-[var(--shadow)] sm:p-8">
        {current.source || current.date ? (
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-forest">
            {[current.source, current.date].filter(Boolean).join(" · ")}
          </p>
        ) : null}
        <p className="mt-4 font-display text-2xl leading-snug tracking-tight text-ink sm:text-3xl">
          “{current.quote}”
        </p>
        <footer className="mt-8 text-sm font-semibold text-forest">
          {current.name}
          <span className="ml-2 font-normal text-forest" aria-hidden>
            ★★★★★
          </span>
        </footer>
      </blockquote>

      <div className="mt-5 flex items-center justify-between gap-4">
        <p className="text-sm text-muted">
          {safeIndex + 1} / {filtered.length}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:border-forest/30"
            aria-label="Previous review"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:border-forest/30"
            aria-label="Next review"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
