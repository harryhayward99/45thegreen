"use client";

import { useEffect, useState } from "react";
import {
  LandingDesktop,
  landingOptions,
  type LandingId,
} from "@/components/home/landing/LandingLayouts";
import { LandingMobileStudio } from "@/components/home/landing/LandingMobileStudio";
// Previous phone landing saved here — swap import to restore:
// import { LandingMobileStack } from "@/components/home/landing/LandingMobileStack";

const STORAGE_KEY = "45tg-landing-layout";

/** Mobile Studio frame + Overlap / Cinema / Stage / Studio large-screen landings */
export function Hero() {
  const [landing, setLanding] = useState<LandingId>("5");

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      if (
        saved === "2" ||
        saved === "3" ||
        saved === "4" ||
        saved === "5"
      ) {
        setLanding(saved);
      }
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.landing = landing;
    return () => {
      delete document.documentElement.dataset.landing;
    };
  }, [landing]);

  const pick = (id: LandingId) => {
    setLanding(id);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, id);
    } catch {
      /* ignore */
    }
  };

  const active =
    landingOptions.find((item) => item.id === landing) ?? landingOptions[0];

  return (
    <>
      <LandingMobileStudio />
      {/* To restore the previous phone landing: replace above with <LandingMobileStack /> */}

      <LandingDesktop id={landing} />

      {/* Landing toggle — 2 Overlap · 3 Cinema · 4 Stage · 5 Studio */}
      <div className="pointer-events-none fixed bottom-4 left-4 z-[60] hidden lg:block">
        <div className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-line bg-white/95 p-1.5 shadow-[0_12px_40px_rgba(18,28,22,0.16)] backdrop-blur-md">
          <span className="hidden px-2 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted xl:inline">
            Landing
          </span>
          {landingOptions.map((item) => {
            const on = item.id === landing;
            return (
              <button
                key={item.id}
                type="button"
                title={`${item.label}: ${item.blurb}`}
                aria-pressed={on}
                onClick={() => pick(item.id)}
                className={`inline-flex h-9 min-w-9 items-center justify-center rounded-full px-3 text-[0.72rem] font-semibold uppercase tracking-[0.12em] transition ${
                  on
                    ? "bg-forest text-[#f4fff7]"
                    : "text-muted hover:bg-[#eef6f0] hover:text-ink"
                }`}
              >
                {item.id}
              </button>
            );
          })}
          <span className="hidden max-w-[11rem] truncate pr-2 text-[0.7rem] text-muted xl:inline">
            {active.label} · {active.blurb}
          </span>
        </div>
      </div>
    </>
  );
}
