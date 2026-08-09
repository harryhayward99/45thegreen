"use client";

import { useState } from "react";
import { Look1SyneSlash } from "@/components/looks/Look1SyneSlash";
import { Look2BricolageBlock } from "@/components/looks/Look2BricolageBlock";
import { Look3InstrumentLift } from "@/components/looks/Look3InstrumentLift";
import { Look4SpaceDock } from "@/components/looks/Look4SpaceDock";
import { Look5ArchivoPanel } from "@/components/looks/Look5ArchivoPanel";

type LookOptionsClientProps = {
  fontClasses: Record<1 | 2 | 3 | 4 | 5, string>;
};

const options = [
  {
    id: 1 as const,
    title: "Syne slash",
    blurb: "Bold geometric type, dark glass top bar, mint slash across the photo.",
    fonts: "Syne + DM Sans",
    Look: Look1SyneSlash,
  },
  {
    id: 2 as const,
    title: "Bricolage block",
    blurb: "Chunky friendly type, soft square header, pale green panel + photo.",
    fonts: "Bricolage Grotesque + Plus Jakarta",
    Look: Look2BricolageBlock,
  },
  {
    id: 3 as const,
    title: "Instrument lift",
    blurb: "Elegant serif brand, floating pill chrome, type rising from the base.",
    fonts: "Instrument Serif + Outfit",
    Look: Look3InstrumentLift,
  },
  {
    id: 4 as const,
    title: "Space dock",
    blurb: "Geometric dock header in the hero, squared CTAs, modern utility feel.",
    fonts: "Space Grotesk + Sora",
    Look: Look4SpaceDock,
  },
  {
    id: 5 as const,
    title: "Archivo panel",
    blurb: "Solid forest brand column, stacked wordmark, photo field beside it.",
    fonts: "Archivo + Figtree",
    Look: Look5ArchivoPanel,
  },
];

export function LookOptionsClient({ fontClasses }: LookOptionsClientProps) {
  const [active, setActive] = useState(0);
  const current = options[active];
  const Look = current.Look;

  return (
    <div className="bg-bg">
      <div key={current.id}>
        <Look fontClass={fontClasses[current.id]} />
      </div>

      <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-line bg-[color-mix(in_srgb,var(--surface)_96%,transparent)] p-3 shadow-[0_-12px_40px_rgba(22,38,28,0.12)] backdrop-blur-xl sm:p-4">
        <div className="mx-auto flex w-[min(1120px,calc(100%-1rem))] flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-forest">
              Preview only · Look {current.id} · {current.fonts}
            </p>
            <h1 className="font-display text-lg tracking-tight text-ink sm:text-xl">
              {current.title}
            </h1>
            <p className="mt-0.5 text-sm text-muted">{current.blurb}</p>
          </div>
          <nav className="flex flex-wrap gap-2" aria-label="Look options">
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
