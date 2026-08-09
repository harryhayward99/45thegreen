"use client";

import { useState } from "react";
import { HeroBottomRibbon } from "@/components/home/heroes/HeroBottomRibbon";
import { HeroCallFirst } from "@/components/home/heroes/HeroCallFirst";
import { HeroLogoLed } from "@/components/home/heroes/HeroLogoLed";
import { HeroMistReveal } from "@/components/home/heroes/HeroMistReveal";
import { HeroSplit } from "@/components/home/heroes/HeroSplit";

const options = [
  {
    id: "1",
    title: "Logo-led stack",
    blurb: "Logo mark leads, then brand name, promise, CTAs.",
    Hero: HeroLogoLed,
  },
  {
    id: "2",
    title: "Bottom ribbon",
    blurb: "Photo dominates; copy rises in a tight bottom band.",
    Hero: HeroBottomRibbon,
  },
  {
    id: "3",
    title: "Split attention",
    blurb: "Building stays clear left; brand locks to the right.",
    Hero: HeroSplit,
  },
  {
    id: "4",
    title: "Call first",
    blurb: "Phone number is the hero action for quick conversion.",
    Hero: HeroCallFirst,
  },
  {
    id: "5",
    title: "Soft mist reveal",
    blurb: "Pale green mist; ink/forest type matching the site system.",
    Hero: HeroMistReveal,
  },
] as const;

export function HeroOptionsClient() {
  const [active, setActive] = useState(0);
  const current = options[active];
  const Hero = current.Hero;

  return (
    <div className="bg-bg">
      <div className="sticky top-[4.5rem] z-40 border-b border-line bg-[color-mix(in_srgb,var(--surface)_94%,transparent)] backdrop-blur-xl">
        <div className="container-page flex flex-col gap-3 py-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-forest">
              Preview only · Option {current.id}
            </p>
            <h1 className="font-display text-xl tracking-tight text-ink sm:text-2xl">
              {current.title}
            </h1>
            <p className="mt-0.5 text-sm text-muted">{current.blurb}</p>
          </div>
          <nav className="flex flex-wrap gap-2" aria-label="Hero options">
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

      <div key={current.id}>
        <Hero />
      </div>
    </div>
  );
}
