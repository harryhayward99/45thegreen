"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { GoogleIcon } from "@/components/icons/GoogleIcon";
import { googleReviewsSummary } from "@/content/reviews";

/** Bottom-right Google summary on large screens. Stays on screen while scrolling. */
export function GoogleReviewWidget() {
  const { rating, count, writeUrl } = googleReviewsSummary;
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return createPortal(
    <a
      href={writeUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Leave a Google review. Rated ${rating} from ${count} reviews`}
      className="fixed bottom-5 right-5 z-40 hidden items-center gap-3 rounded-2xl bg-white/95 py-2.5 pl-2.5 pr-4 shadow-[0_10px_30px_rgba(22,38,28,0.16)] ring-1 ring-[#16261c]/10 backdrop-blur-md transition hover:bg-white md:inline-flex"
    >
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f8faf9] ring-1 ring-line">
        <GoogleIcon className="h-5 w-5" />
      </span>
      <span className="min-w-0">
        <span className="flex items-center gap-1.5">
          <span className="font-display text-lg font-bold leading-none text-ink">
            {rating}
          </span>
          <span className="text-[0.8rem] leading-none tracking-tight text-[#f4b400]" aria-hidden>
            ★★★★★
          </span>
        </span>
        <span className="mt-1 block text-xs font-medium text-muted">
          {count} Google reviews
        </span>
        <span className="mt-0.5 block text-xs font-semibold text-forest">
          Leave a review
        </span>
      </span>
    </a>,
    document.body,
  );
}
