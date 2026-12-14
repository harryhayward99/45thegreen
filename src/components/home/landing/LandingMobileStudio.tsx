"use client";

import { useCallback, useState } from "react";
import { HeroBuildingFrame } from "@/components/home/HeroBuildingFrame";
import { LandingRating } from "@/components/home/landing/LandingShared";
import {
  STUDIO_GLOW_DELAY,
  StudioFrameEnter,
} from "@/components/home/landing/StudioStageEnter";

/**
 * Phone landing inspired by desktop Studio —
 * framed stage unveils bottom → top once assets are ready.
 * CTAs appear after via MobileStickyCtas.
 */
export function LandingMobileStudio() {
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);

  return (
    <section className="relative flex h-[100svh] max-h-[100svh] flex-col overflow-hidden bg-[#123526] md:hidden">
      <div className="absolute inset-x-0 top-0 bottom-[calc(5.5rem+max(0.75rem,env(safe-area-inset-bottom)))]">
        <StudioFrameEnter
          ready={ready}
          className="flex h-full w-full flex-col overflow-hidden"
        >
          <div className="relative min-h-0 flex-1 overflow-hidden">
            <HeroBuildingFrame
              className="h-full"
              frameClassName="!rounded-none !border-0 !shadow-none"
              glowDelay={STUDIO_GLOW_DELAY}
              onReady={onReady}
            />

            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 z-10 h-32 bg-gradient-to-b from-black/60 via-black/28 to-transparent"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 z-10 h-52 w-[82%] bg-[radial-gradient(125%_95%_at_0%_0%,rgba(0,0,0,0.70)_0%,rgba(0,0,0,0.40)_36%,rgba(0,0,0,0.12)_58%,transparent_76%)]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[42%] bg-[linear-gradient(180deg,transparent_0%,rgba(18,53,38,0.18)_38%,rgba(18,53,38,0.72)_72%,#123526_100%)]"
            />
          </div>

          <div className="relative z-20 flex shrink-0 flex-col items-center bg-[#123526] px-5 pb-0 pt-2.5 text-center">
            <div className="flex w-full items-center gap-3">
              <span aria-hidden className="h-px min-w-0 flex-1 bg-white/25" />
              <p className="shrink-0 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-white/90">
                45 The Green
              </p>
              <span aria-hidden className="h-px min-w-0 flex-1 bg-white/25" />
            </div>
            <h1 className="mt-2.5 font-display text-[2.5rem] font-semibold leading-[1.05] tracking-tight text-white">
              Private Dentist
              <br />
              <span className="font-lead italic font-normal">in Banbury</span>
            </h1>
            <p className="mx-auto mt-3.5 max-w-[18.5rem] text-[0.95rem] font-medium leading-[1.55] text-white/95 drop-shadow-[0_1px_8px_rgba(12,24,18,0.4)]">
              Trusted private dental care for over 100 years — check-ups,
              cosmetics, implants and same-day emergencies.
              <br />
              New patients welcome.
            </p>

            <LandingRating light className="mt-4" />
          </div>
        </StudioFrameEnter>
      </div>
    </section>
  );
}
