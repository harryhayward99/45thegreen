"use client";

import { useCallback, useState } from "react";
import { HeroBuildingFrame } from "@/components/home/HeroBuildingFrame";
import {
  LandingRating,
  landingBody,
} from "@/components/home/landing/LandingShared";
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
    <section className="relative flex h-[100svh] max-h-[100svh] flex-col overflow-hidden bg-[#f0f3f1] md:hidden">
      <div className="absolute inset-3 bottom-[calc(3.5rem+max(0.75rem,env(safe-area-inset-bottom)))]">
        <StudioFrameEnter
          ready={ready}
          className="relative h-full w-full overflow-hidden rounded-xl border border-[#d4d8d5] shadow-[0_18px_40px_rgba(12,28,20,0.14)]"
        >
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
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[55%] bg-[linear-gradient(90deg,rgba(28,51,40,0.72)_0%,rgba(45,78,60,0.28)_42%,transparent_82%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[58%] bg-[linear-gradient(180deg,transparent_0%,rgba(28,51,40,0.2)_28%,rgba(28,51,40,0.72)_62%,rgba(28,51,40,0.92)_100%)]"
          />

          <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col px-5 pb-6 pt-16">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-white/90">
              45 The Green
            </p>
            <h1 className="mt-2.5 font-display text-[2.05rem] font-semibold leading-[1.05] tracking-tight text-white">
              Private dentist
              <br />
              <span className="font-lead italic font-normal">in Banbury</span>
            </h1>
            <p className="mt-3.5 max-w-[18.5rem] text-[0.95rem] font-medium leading-[1.55] text-white/95 drop-shadow-[0_1px_8px_rgba(12,24,18,0.4)]">
              {landingBody}
            </p>

            <LandingRating light className="mt-4" />
          </div>
        </StudioFrameEnter>
      </div>
    </section>
  );
}
