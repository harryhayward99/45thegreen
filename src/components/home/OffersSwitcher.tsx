"use client";

import { useEffect, useState } from "react";
import { OffersFillPills } from "@/components/home/offers/OffersFillPills";
import { OffersProgressRail } from "@/components/home/offers/OffersProgressRail";
import { OffersSegmentStage } from "@/components/home/offers/OffersSegmentStage";

const STORAGE_KEY = "45tg-offers-option";

const options = [
  {
    id: "a",
    label: "A · Fill pills",
    blurb: "Lit-up pills that fill, then advance",
    Component: OffersFillPills,
  },
  {
    id: "b",
    label: "B · Progress",
    blurb: "Text tabs with a progress line",
    Component: OffersProgressRail,
  },
  {
    id: "c",
    label: "C · Segment",
    blurb: "One segment control + soft stage",
    Component: OffersSegmentStage,
  },
] as const;

type OptionId = (typeof options)[number]["id"];

export function OffersSwitcher() {
  const [active, setActive] = useState<OptionId>("c");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as OptionId | null;
    if (saved && options.some((o) => o.id === saved)) {
      setActive(saved);
    } else {
      setActive("c");
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem(STORAGE_KEY, active);
  }, [active, ready]);

  const current = options.find((o) => o.id === active) ?? options[0];
  const Active = current.Component;

  return (
    <>
      <div key={current.id}>
        <Active />
      </div>

      <div className="fixed bottom-[calc(5.2rem+env(safe-area-inset-bottom,0px))] right-3 z-[60] md:bottom-6 md:right-6">
        <div className="max-w-[min(100vw-1.5rem,22rem)] rounded-2xl border border-white/25 bg-[#0f1f16]/88 p-2 shadow-[0_16px_40px_rgba(8,18,12,0.35)] backdrop-blur-xl">
          <p className="px-2 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9fd9b0]">
            Offers preview · {current.blurb}
          </p>
          <div className="grid grid-cols-3 gap-1.5">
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
