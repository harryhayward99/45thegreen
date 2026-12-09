"use client";

import Image from "next/image";
import Link from "next/link";
import { HeroBuildingFrame } from "@/components/home/HeroBuildingFrame";
import {
  LandingCtas,
  LandingRating,
  landingBody,
  landingHeadline,
} from "@/components/home/landing/LandingShared";
import { formatTime, getTodayHours, site } from "@/content/site";

export type LandingId = "2" | "3" | "4" | "5";

export const landingOptions: {
  id: LandingId;
  label: string;
  blurb: string;
}[] = [
  { id: "2", label: "Overlap", blurb: "Wide frame · floating copy" },
  { id: "3", label: "Cinema", blurb: "Wide stage · ribbon copy" },
  { id: "4", label: "Stage", blurb: "Full image · ribbon over frame" },
  { id: "5", label: "Studio", blurb: "Hero frame · glass cards" },
];

const glassCard =
  "rounded-2xl border border-white/30 bg-white/18 shadow-[0_16px_40px_rgba(12,28,20,0.18)] backdrop-blur-xl backdrop-saturate-150";

/** Clears the fixed header on large screens */
const headerClear =
  "pt-[calc(4.75rem+env(safe-area-inset-top))] lg:pt-[calc(5.25rem+env(safe-area-inset-top))]";

/** Overlap: wider media with floating copy card overlapping the frame */
export function LandingOverlap() {
  return (
    <section className="relative hidden min-h-[100svh] overflow-hidden bg-[#e8f0ea] md:block">
      <div className="absolute bottom-6 left-6 right-[28%] top-[calc(5rem+env(safe-area-inset-top))] lg:bottom-8 lg:left-8 lg:right-[30%] lg:top-[calc(5.5rem+env(safe-area-inset-top))] xl:right-[28%]">
        <HeroBuildingFrame
          className="h-full"
          frameClassName="!rounded-xl shadow-[0_24px_60px_rgba(12,28,20,0.16)]"
          skySizes="70vw"
        />
      </div>

      <div
        className={`relative z-10 flex min-h-[100svh] items-center justify-end px-8 pb-16 lg:px-12 xl:px-16 ${headerClear}`}
      >
        <div className="w-full max-w-[22.5rem] rounded-xl border border-white/70 bg-white/95 p-8 shadow-[0_28px_70px_rgba(18,28,22,0.18)] backdrop-blur-md lg:max-w-[24rem] lg:p-10">
          <p className="eyebrow !normal-case tracking-[0.04em]">
            45 The Green · 100+ years
          </p>
          <h1 className="mt-5 font-display text-[2.35rem] leading-[1.04] tracking-tight text-ink lg:text-[2.75rem]">
            {landingHeadline}
          </h1>
          <p className="mt-4 text-[0.98rem] leading-relaxed text-muted">
            {landingBody}
          </p>
          <div className="mt-8">
            <LandingCtas variant="underline" />
          </div>
          <LandingRating className="mt-6" />
        </div>
      </div>
    </section>
  );
}

/** Cinema: framed stage with copy ribbon underneath */
export function LandingCinema() {
  return (
    <section
      className={`relative hidden min-h-[100svh] overflow-hidden bg-[#fbfcfa] md:block ${headerClear}`}
    >
      <div className="flex min-h-[calc(100svh-5.25rem)] flex-col justify-center gap-6 px-8 pb-12 lg:gap-7 lg:px-12 xl:px-16">
        <div className="relative mx-auto h-[min(56svh,34rem)] w-full max-w-[92rem]">
          <HeroBuildingFrame
            className="h-full"
            frameClassName="shadow-[0_20px_50px_rgba(12,28,20,0.14)]"
            skySizes="92vw"
          />
        </div>

        <div className="mx-auto flex w-full max-w-[92rem] flex-wrap items-end justify-between gap-6 border-t border-[#d4d8d5] pt-6">
          <div className="min-w-0 max-w-2xl">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="font-display text-2xl font-medium tracking-tight text-forest-deep lg:text-[1.75rem]">
                45 The Green
              </span>
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-forest/65">
                Dental Practice · Banbury
              </span>
            </div>
            <h1 className="mt-3 font-display text-[2.1rem] leading-[1.05] tracking-tight text-ink lg:text-[2.55rem]">
              Private dentist{" "}
              <span className="font-lead italic">in Banbury</span>
            </h1>
            <p className="mt-2 max-w-xl text-[0.98rem] leading-relaxed text-muted">
              {landingBody}
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 sm:items-end">
            <LandingCtas variant="solid-first" />
            <LandingRating />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Stage: bordered frame at container-page width; header overlays the top */
export function LandingStage() {
  return (
    <section className="relative hidden min-h-[100svh] overflow-hidden bg-[#fbfcfa] md:block">
      <div className="container-page absolute inset-y-3 left-1/2 top-3 h-[calc(100%-1.5rem)] -translate-x-1/2 lg:inset-y-4 lg:top-4 lg:h-[calc(100%-2rem)]">
        <div className="relative h-full w-full overflow-hidden rounded-xl border border-[#d4d8d5] shadow-[0_24px_60px_rgba(12,28,20,0.16)] md:rounded-2xl">
          <HeroBuildingFrame
            className="h-full"
            frameClassName="!rounded-none !border-0 !shadow-none"
            skySizes="1120px"
          />

          {/* Dark wash — solid at the base, fades transparent higher up */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-[linear-gradient(180deg,transparent_0%,rgba(28,51,40,0.28)_28%,rgba(28,51,40,0.72)_58%,rgba(28,51,40,0.94)_100%)] pt-[min(42%,18rem)]">
            <div className="pointer-events-auto flex flex-wrap items-end justify-between gap-6 px-8 pb-6 pt-10 lg:px-10 lg:pb-7 lg:pt-12">
              <div className="min-w-0 max-w-2xl">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="font-display text-2xl font-medium tracking-tight text-[#f4fff7] lg:text-[1.75rem]">
                    45 The Green
                  </span>
                  <span className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#e7f3eb]/70">
                    Dental Practice · Banbury
                  </span>
                </div>
                <h1 className="mt-3 font-display text-[2.1rem] leading-[1.05] tracking-tight text-[#f4fff7] lg:text-[2.55rem]">
                  Private dentist{" "}
                  <span className="font-lead italic text-[#e7f3eb]">
                    in Banbury
                  </span>
                </h1>
                <p className="mt-2 max-w-xl text-[0.98rem] leading-relaxed text-[#e7f3eb]/82">
                  {landingBody}
                </p>
              </div>
              <div className="flex flex-col items-start gap-4 sm:items-end">
                <LandingCtas variant="solid-first" light />
                <LandingRating light />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Studio — Hartwell-style layout: framed full hero, bottom-left copy + pills,
 * stacked glass cards on the right (hours, reviews, spotlight).
 */
export function LandingStudio() {
  const today = getTodayHours();
  const hoursLabel =
    today.open && today.close
      ? `${formatTime(today.open)} – ${formatTime(today.close)}`
      : (today.note ?? "Closed");

  return (
    <section className="relative hidden min-h-[100svh] overflow-hidden bg-[#f0f3f1] md:block">
      {/* Full-viewport framed stage with borders */}
      <div className="absolute inset-3 lg:inset-4 xl:inset-5">
        <div className="relative h-full w-full overflow-hidden rounded-xl border border-[#d4d8d5] shadow-[0_24px_60px_rgba(12,28,20,0.16)] md:rounded-2xl">
          <HeroBuildingFrame
            className="h-full"
            frameClassName="!rounded-none !border-0 !shadow-none"
            skySizes="100vw"
          />

          {/* Top shade — keeps white header readable, stays shallow */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-gradient-to-b from-black/55 via-black/22 to-transparent lg:h-32"
          />

          {/* Dark green wash from the left — soft through mid-frame */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[38%] bg-[linear-gradient(90deg,rgba(28,51,40,0.7)_0%,rgba(45,78,60,0.22)_40%,transparent_78%)]"
          />

          {/* Dark wash from the base — stays clear around mid-height */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[48%] bg-[linear-gradient(180deg,transparent_0%,rgba(28,51,40,0.12)_28%,rgba(28,51,40,0.45)_62%,rgba(28,51,40,0.84)_100%)]"
          />

          {/* Bottom-left hero copy */}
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
            <div className="mt-8 flex flex-wrap items-center gap-3 lg:mt-9">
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
            </div>
            <LandingRating light className="mt-3.5" />
          </div>

          {/* Right glass stack */}
          <div className="absolute bottom-7 right-6 z-20 flex w-[min(100%,17.5rem)] flex-col gap-3 lg:bottom-9 lg:right-8 lg:w-[18.5rem] xl:right-10">
            {/* Hours / open today */}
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
                <svg viewBox="0 0 36 36" className="absolute inset-0 h-full w-full -rotate-90">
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

            {/* Practice spotlight */}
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
        </div>
      </div>
    </section>
  );
}

export function LandingDesktop({ id }: { id: LandingId }) {
  if (id === "3") return <LandingCinema />;
  if (id === "4") return <LandingStage />;
  if (id === "5") return <LandingStudio />;
  return <LandingOverlap />;
}
