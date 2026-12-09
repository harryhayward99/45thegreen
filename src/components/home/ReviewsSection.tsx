"use client";

import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { ChevronIcon } from "@/components/icons/ChevronIcon";
import { GoogleIcon } from "@/components/icons/GoogleIcon";
import { googleReviewsSummary, reviews } from "@/content/reviews";

const startIndex = Math.max(
  0,
  reviews.findIndex((r) => r.id === "fanella"),
);

export function ReviewsSection() {
  const [active, setActive] = useState(startIndex);
  const current = reviews[active] ?? reviews[0];

  function prev() {
    setActive((i) => (i - 1 + reviews.length) % reviews.length);
  }

  function next() {
    setActive((i) => (i + 1) % reviews.length);
  }

  return (
    <section id="reviews" className="section-pad scroll-mt-32 bg-[#fbfcfa]">
      <div className="container-page">
        <Reveal>
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-forest">
              From our patients
            </p>

            <blockquote className="mt-8">
              <div className="flex items-center gap-3 sm:gap-5 lg:gap-8">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous review"
                  className="shrink-0 p-1 text-forest transition hover:text-forest-deep"
                >
                  <ChevronIcon
                    direction="left"
                    className="h-6 w-6 sm:h-7 sm:w-7"
                  />
                </button>

                <p
                  key={current.id}
                  className="min-w-0 flex-1 font-display text-[1.35rem] font-medium leading-[1.35] tracking-tight text-ink sm:text-[1.7rem] sm:leading-[1.3] lg:text-[1.85rem]"
                >
                  “{current.quote}”
                </p>

                <button
                  type="button"
                  onClick={next}
                  aria-label="Next review"
                  className="shrink-0 p-1 text-forest transition hover:text-forest-deep"
                >
                  <ChevronIcon
                    direction="right"
                    className="h-6 w-6 sm:h-7 sm:w-7"
                  />
                </button>
              </div>

              <footer className="mt-8 flex flex-col items-center gap-3">
                <p className="text-[0.95rem] font-semibold text-ink">
                  {current.name}
                </p>
                <p
                  className="text-sm tracking-wide text-forest"
                  aria-label={`${current.rating ?? 5} stars`}
                >
                  ★★★★★
                </p>
                <p className="text-xs font-medium text-muted">
                  {active + 1} / {reviews.length}
                </p>
              </footer>
            </blockquote>

            <div className="mt-10 flex flex-col items-center gap-4 border-t border-[#d4d8d5] pt-8 sm:flex-row sm:justify-center sm:gap-8">
              <a
                href={googleReviewsSummary.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#d4d8d5] bg-white">
                  <GoogleIcon className="h-5 w-5" />
                </span>
                <span className="text-left">
                  <span className="block font-display text-lg font-bold leading-none text-ink">
                    {googleReviewsSummary.rating}{" "}
                    <span className="text-sm font-semibold text-forest">
                      ★★★★★
                    </span>
                  </span>
                  <span className="mt-1 block text-xs font-medium text-muted">
                    {googleReviewsSummary.count} Google reviews
                  </span>
                </span>
              </a>
              <Link
                href="/reviews"
                className="text-sm font-semibold text-forest underline decoration-forest/30 underline-offset-4 transition hover:decoration-forest"
              >
                More patient stories
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
