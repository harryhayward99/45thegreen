"use client";

import { useEffect, useState } from "react";
import { Hero } from "@/components/home/Hero";
import { HeroBrandFirst } from "@/components/home/heroes/HeroBrandFirst";
import { HeroDentalClear } from "@/components/home/heroes/HeroDentalClear";
import { HeroSerifPractice } from "@/components/home/heroes/HeroSerifPractice";

const STORAGE_KEY = "45tg-hero-option";

const options = [
  {
    id: "a",
    label: "A · Current",
    blurb: "Smile confidence line — current fonts",
    Hero: Hero,
  },
  {
    id: "b",
    label: "B · Dental clear",
    blurb: "Leads with private dentist · Banbury",
    Hero: HeroDentalClear,
  },
  {
    id: "c",
    label: "C · Soft serif",
    blurb: "Instrument Serif + practice named early",
    Hero: HeroSerifPractice,
  },
  {
    id: "d",
    label: "D · Brand first",
    blurb: "45 The Green Dental Practice as the hero",
    Hero: HeroBrandFirst,
  },
] as const;

type OptionId = (typeof options)[number]["id"];

export function HomeHeroSwitcher() {
  const [active, setActive] = useState<OptionId>("a");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as OptionId | null;
    if (saved && options.some((o) => o.id === saved)) {
      setActive(saved);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem(STORAGE_KEY, active);
  }, [active, ready]);

  const current = options.find((o) => o.id === active) ?? options[0];
  const ActiveHero = current.Hero;

  return (
    <>
      <div key={current.id}>
        <ActiveHero />
      </div>

      <div className="fixed bottom-[calc(5.2rem+env(safe-area-inset-bottom,0px))] left-3 z-[60] md:bottom-6 md:left-6">
        <div className="max-w-[min(100vw-1.5rem,22rem)] rounded-2xl border border-white/25 bg-[#0f1f16]/88 p-2 shadow-[0_16px_40px_rgba(8,18,12,0.35)] backdrop-blur-xl">
          <p className="px-2 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9fd9b0]">
            Hero preview · {current.blurb}
          </p>
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {options.map((opt) => {
              const selected = opt.id === active;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setActive(opt.id)}
                  aria-pressed={selected}
                  className={`rounded-xl px-2.5 py-2 text-left text-[11px] font-semibold leading-tight transition ${
                    selected
                      ? "bg-white text-forest-deep"
                      : "bg-white/10 text-white/85 hover:bg-white/20"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
