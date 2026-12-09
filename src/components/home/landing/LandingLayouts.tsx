"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import { HeroBuildingFrame } from "@/components/home/HeroBuildingFrame";
import {
  LandingRating,
  landingBody,
} from "@/components/home/landing/LandingShared";
import {
  STUDIO_GLOW_DELAY,
  StudioCtaEnter,
  StudioFrameEnter,
} from "@/components/home/landing/StudioStageEnter";
import { formatTime, getTodayHours, site } from "@/content/site";

const glassCard =
  "rounded-2xl border border-white/30 bg-white/18 shadow-[0_16px_40px_rgba(12,28,20,0.18)] backdrop-blur-xl backdrop-saturate-150";

/**
 * Studio landing — framed full hero, bottom-left copy + pills,
 * stacked glass cards on the right (hours, spotlight).
 */
export function LandingStudio() {
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const today = getTodayHours();
  const hoursLabel =
    today.open && today.close
      ? `${formatTime(today.open)} – ${formatTime(today.close)}`
      : (today.note ?? "Closed");

  return (
    <section className="relative hidden min-h-[100svh] overflow-hidden bg-[#f0f3f1] md:block">
      <div className="absolute inset-3 lg:inset-4 xl:inset-5">
        <StudioFrameEnter
          ready={ready}
          className="relative h-full w-full overflow-hidden rounded-xl border border-[#d4d8d5] shadow-[0_24px_60px_rgba(12,28,20,0.16)] md:rounded-2xl"
        >
          <HeroBuildingFrame
            className="h-full"
            frameClassName="!rounded-none !border-0 !shadow-none"
            skySizes="100vw"
            glowDelay={STUDIO_GLOW_DELAY}
            onReady={onReady}
          />

          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-gradient-to-b from-black/55 via-black/22 to-transparent lg:h-32"
          />

          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[38%] bg-[linear-gradient(90deg,rgba(28,51,40,0.7)_0%,rgba(45,78,60,0.22)_40%,transparent_78%)]"
          />

          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[48%] bg-[linear-gradient(180deg,transparent_0%,rgba(28,51,40,0.12)_28%,rgba(28,51,40,0.45)_62%,rgba(28,51,40,0.84)_100%)]"
          />

          <div className="absolute bottom-0 left-0 z-20 flex max-w-xl flex-col px-7 pb-8 pt-16 lg:max-w-[34rem] lg:px-9 lg:pb-10 xl:px-10">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-white/90">
              45 The Green
            </p>
            <h1 className="mt-3 font-display text-[2.45rem] font-semibold leading-[1.05] tracking-tight text-white lg:mt-3.5 lg:text-[3rem]">
              Private dentist
              <br />
              <span className="font-lead italic font-normal">in Banbury</span>
            </h1>
            <p className="mt-5 max-w-sm text-[1.02rem] font-medium leading-[1.6] text-white drop-shadow-[0_1px_8px_rgba(12,24,18,0.45)] lg:mt-6 lg:max-w-[22rem]">
              {landingBody}
            </p>
            <StudioCtaEnter
              ready={ready}
              className="mt-8 flex flex-wrap items-center gap-3 lg:mt-9"
            >
              <a
                href={site.phoneHref}
                aria-label={`Call ${site.phone}`}
                className="font-ui inline-flex h-11 items-center justify-center rounded-full border border-white/55 bg-transparent px-6 text-sm font-semibold tracking-wide text-white transition hover:border-white hover:bg-white/10"
              >
                {site.phone}
              </a>
              <Link
                href="/contact"
                className="font-ui inline-flex h-11 items-center justify-center rounded-full bg-[#c4a35a] px-6 text-sm font-semibold tracking-wide text-white shadow-[0_8px_24px_rgba(28,36,24,0.22)] transition hover:bg-[#d0b06a]"
              >
                Enquire
              </Link>
            </StudioCtaEnter>
            <LandingRating light className="mt-3.5" />
          </div>

          <div className="absolute bottom-7 right-6 z-20 flex w-[min(100%,17.5rem)] flex-col gap-3 lg:bottom-9 lg:right-8 lg:w-[18.5rem] xl:right-10">
            <div className={`${glassCard} flex items-center gap-3 px-4 py-3.5`}>
              <div className="min-w-0 flex-1">
                <p className="text-[0.78rem] font-semibold text-white">
                  Open today
                </p>
                <p className="mt-0.5 truncate text-[0.72rem] text-white/75">
                  {today.day} · {hoursLabel}
                </p>
              </div>
              <div
                className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/35"
                aria-hidden
              >
                <svg
                  viewBox="0 0 36 36"
                  className="absolute inset-0 h-full w-full -rotate-90"
                >
                  <circle
                    cx="18"
                    cy="18"
                    r="14"
                    fill="none"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="3"
                  />
                  <circle
                    cx="18"
                    cy="18"
                    r="14"
                    fill="none"
                    stroke="rgba(244,255,247,0.95)"
                    strokeWidth="3"
                    strokeDasharray={`${today.open ? 66 : 0} 88`}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="relative text-[0.62rem] font-bold text-white">
                  {today.open ? "Open" : "Shut"}
                </span>
              </div>
            </div>

            <Link
              href="/about"
              className={`${glassCard} relative block overflow-hidden`}
            >
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/practice/treatment-room.jpg"
                  alt="Treatment room at 45 The Green"
                  fill
                  sizes="300px"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent px-3.5 pb-3 pt-8">
                  <p className="text-[0.72rem] font-medium text-white/95">
                    Treatment rooms · South Bar Street
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </StudioFrameEnter>
      </div>
    </section>
  );
}
