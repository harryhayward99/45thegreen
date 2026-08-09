"use client";

import { useState } from "react";
import {
  TreatmentsDesignBento,
  TreatmentsDesignCards,
  TreatmentsDesignNumbered,
  TreatmentsDesignSplit,
  TreatmentsDesignTimeline,
} from "@/components/treatments/TreatmentsIndexDesigns";

const options = [
  {
    id: "1",
    title: "Numbered stack",
    blurb: "Big 01–05 rows, hover slide, one clear tap target each.",
    Design: TreatmentsDesignNumbered,
  },
  {
    id: "2",
    title: "Bento mosaic",
    blurb: "Asymmetric tiles — playful grid, still easy to scan.",
    Design: TreatmentsDesignBento,
  },
  {
    id: "3",
    title: "Mint timeline",
    blurb: "Vertical connector with soft nodes — guided path feel.",
    Design: TreatmentsDesignTimeline,
  },
  {
    id: "4",
    title: "Split rail",
    blurb: "Sticky short names left, richer previews right.",
    Design: TreatmentsDesignSplit,
  },
  {
    id: "5",
    title: "Lift cards",
    blurb: "Soft cards with mint glow and lift-on-hover motion.",
    Design: TreatmentsDesignCards,
  },
] as const;

export function TreatmentsOptionsClient() {
  const [active, setActive] = useState(0);
  const current = options[active];
  const Design = current.Design;

  return (
    <div className="bg-bg pb-36">
      <div key={current.id}>
        <Design />
      </div>

      <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-line bg-[color-mix(in_srgb,var(--surface)_96%,transparent)] p-3 shadow-[0_-12px_40px_rgba(22,38,28,0.12)] backdrop-blur-xl sm:p-4">
        <div className="container-page flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-forest">
              Preview only · Design {current.id}
            </p>
            <h1 className="font-display text-lg font-extrabold tracking-tight text-ink sm:text-xl">
              {current.title}
            </h1>
            <p className="mt-0.5 text-sm text-muted">{current.blurb}</p>
          </div>
          <nav className="flex flex-wrap gap-2" aria-label="Treatments designs">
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
                      ? "border-forest bg-forest text-[#f4fff7]"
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
