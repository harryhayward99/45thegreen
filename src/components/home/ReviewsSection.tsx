"use client";

import Link from "next/link";
import { useState } from "react";
import { CircleIconButton } from "@/components/CircleIconButton";
import { Reveal } from "@/components/Reveal";
import { ChevronIcon } from "@/components/icons/ChevronIcon";
import { GoogleIcon } from "@/components/icons/GoogleIcon";
import { googleReviewsSummary, reviews } from "@/content/reviews";

export function ReviewsSection() {
  const [active, setActive] = useState(0);
  const current = reviews[active] ?? reviews[0];

  function prev() {
    setActive((i) => (i - 1 + reviews.length) % reviews.length);
  }

  function next() {
    setActive((i) => (i + 1) % reviews.length);
  }

  return (
    <section id="reviews" className="section-pad scroll-mt-32">
      <div className="container-page">
        <Reveal>
          <div>
            <p className="eyebrow">Testimonials</p>
            <h2 className="mt-3 max-w-xl font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl">
              What patients say
            </h2>
            <div className="-mx-4 mt-6 flex w-[calc(100%+2rem)] flex-col items-center border-y border-[#c8e6d0]/35 bg-[#c8e6d0]/55 px-4 py-4 text-center backdrop-blur-xl sm:mx-0 sm:w-full sm:rounded-2xl sm:border">
              <a
                href={googleReviewsSummary.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#f8faf9] ring-1 ring-line">
                  <GoogleIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="flex items-center justify-center gap-2">
                    <span className="font-display text-lg font-bold leading-none text-ink">
                      {googleReviewsSummary.rating}
                    </span>
                    <span
                      className="text-[0.85rem] leading-none tracking-tight text-[#f4b400]"
                      aria-hidden
                    >
                      ★★★★★
                    </span>
                  </span>
                  <span className="mt-1 block text-xs font-medium text-muted">
                    Based on {googleReviewsSummary.count} Google reviews
                  </span>
                </span>
              </a>
              <a
                href={googleReviewsSummary.writeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 text-sm font-semibold text-forest underline decoration-forest/40 underline-offset-4 transition hover:decoration-forest"
              >
                Leave a review
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-6 overflow-hidden rounded-[1.75rem] border border-line bg-white/85 shadow-[var(--shadow)]">
            <div
              className="hidden gap-2 overflow-x-auto border-b border-line p-3 md:flex"
              role="tablist"
              aria-label="Patient reviews"
            >
              {reviews.map((review, index) => {
                const selected = index === active;
                return (
                  <button
                    key={review.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActive(index)}
                    className={`shrink-0 rounded-full px-4 py-2.5 text-left transition ${
                      selected
                        ? "bg-forest text-[#f4fff7]"
                        : "border border-line bg-transparent text-ink hover:bg-bg-deep/70"
                    }`}
                  >
                    <span className="block text-sm font-semibold">
                      {review.name}
                    </span>
                    <span
                      className={`mt-0.5 block text-xs tracking-wide ${
                        selected ? "text-[#c8e6d0]" : "text-forest"
                      }`}
                      aria-label={`${review.rating ?? 5} stars`}
                    >
                      ★★★★★
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                {current.name}
              </p>
              <p
                className="mt-2 text-forest"
                aria-label={`${current.rating ?? 5} stars`}
              >
                ★★★★★
              </p>
              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">
                “{current.quote}”
              </p>

              <div className="mt-8 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <CircleIconButton onClick={prev} aria-label="Previous review">
                    <ChevronIcon
                      direction="left"
                      className="h-[1.05rem] w-[1.05rem]"
                    />
                  </CircleIconButton>
                  <CircleIconButton onClick={next} aria-label="Next review">
                    <ChevronIcon
                      direction="right"
                      className="h-[1.05rem] w-[1.05rem]"
                    />
                  </CircleIconButton>
                  <p className="ml-1 text-sm font-medium text-muted md:hidden">
                    {active + 1} / {reviews.length}
                  </p>
                </div>
                <Link
                  href="/reviews"
                  className="text-sm font-semibold text-forest underline decoration-forest/30 underline-offset-4 transition hover:text-forest-deep hover:decoration-forest"
                >
                  View more
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
