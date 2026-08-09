"use client";

import { useState } from "react";
import { Hero } from "@/components/home/Hero";
import { HeaderEditorial } from "@/components/headers/HeaderEditorial";
import { HeaderForestBar } from "@/components/headers/HeaderForestBar";
import { HeaderIsland } from "@/components/headers/HeaderIsland";
import { HeaderOrbit } from "@/components/headers/HeaderOrbit";
import { HeaderUtility } from "@/components/headers/HeaderUtility";

const options = [
  {
    id: "1",
    title: "Floating island",
    blurb: "Logo mark in a soft tile; centred glass nav pill; Contact CTA.",
    Header: HeaderIsland,
  },
  {
    id: "2",
    title: "Forest bar",
    blurb: "Solid deep-green bar, mint accent line, high contrast.",
    Header: HeaderForestBar,
  },
  {
    id: "3",
    title: "Editorial",
    blurb: "Oversized wordmark, underline nav, call as the primary action.",
    Header: HeaderEditorial,
  },
  {
    id: "4",
    title: "Orbit",
    blurb: "Mint halo on the logo, staggered nav, phone outline + Book.",
    Header: HeaderOrbit,
  },
  {
    id: "5",
    title: "Utility + sharp",
    blurb: "Thin info strip above a clean white bar with squared Contact.",
    Header: HeaderUtility,
  },
] as const;

export function HeaderOptionsClient() {
  const [active, setActive] = useState(0);
  const current = options[active];
  const Header = current.Header;

  return (
    <div className="bg-bg">
      <Header key={current.id} />
      <Hero />

      <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-line bg-[color-mix(in_srgb,var(--surface)_96%,transparent)] p-3 shadow-[0_-12px_40px_rgba(22,38,28,0.1)] backdrop-blur-xl sm:p-4">
        <div className="container-page flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-forest">
              Preview only · Option {current.id}
            </p>
            <h1 className="font-display text-lg tracking-tight text-ink sm:text-xl">
              {current.title}
            </h1>
            <p className="mt-0.5 text-sm text-muted">{current.blurb}</p>
          </div>
          <nav className="flex flex-wrap gap-2" aria-label="Header options">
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
