"use client";

import { useState } from "react";
import { DirectionCourt } from "@/components/home/directions/DirectionCourt";
import { DirectionLine } from "@/components/home/directions/DirectionLine";
import { DirectionOffset } from "@/components/home/directions/DirectionOffset";
import { DirectionReserve } from "@/components/home/directions/DirectionReserve";

const options = [
  {
    id: "1",
    title: "Reserve",
    blurb: "The same overlapping card, with a plain header, a soft shadow, and a quieter photograph frame.",
    View: DirectionReserve,
  },
  {
    id: "2",
    title: "Line",
    blurb: "A ruled header and a straight-edged card. The building stays the focus, without extra shapes.",
    View: DirectionLine,
  },
  {
    id: "3",
    title: "Court",
    blurb: "Warm ground and one curved corner. The card sits on the photograph, and the call stays in the header.",
    View: DirectionCourt,
  },
  {
    id: "4",
    title: "Offset",
    blurb: "The version you picked, kept here so the quieter ones can be compared with it.",
    View: DirectionOffset,
  },
] as const;

export function PageDirectionsClient() {
  const [active, setActive] = useState(0);
  const current = options[active];
  const View = current.View;

  return (
    <div className="bg-bg">
      <div key={current.id}>
        <View />
      </div>
      <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-line bg-[color-mix(in_srgb,var(--surface)_96%,transparent)] p-3 shadow-[0_-12px_40px_rgba(22,38,28,0.12)] backdrop-blur-xl sm:p-4">
        <div className="mx-auto flex w-[min(1120px,calc(100%-1rem))] flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-forest">
              Preview only · 45 The Green · Direction {current.id}
            </p>
            <h1 className="font-display text-lg tracking-tight text-ink sm:text-xl">{current.title}</h1>
            <p className="mt-0.5 text-sm text-muted">{current.blurb}</p>
          </div>
          <nav className="flex flex-wrap gap-2" aria-label="Homepage directions">
            {options.map((opt, index) => {
              const selected = index === active;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-pressed={selected}
                  className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
                    selected
                      ? "border-forest bg-forest text-white"
                      : "border-line bg-white/80 text-ink hover:border-forest hover:text-forest"
                  }`}
                >
                  {opt.id}. {opt.title}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}
