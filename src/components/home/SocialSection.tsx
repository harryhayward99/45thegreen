"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { parking, site } from "@/content/site";

const posts = [
  {
    title: "New patients welcome",
    body: "New patient consultation £99 — full exam, X-rays and oral cancer screening.",
    image: "/images/practice/reception.jpg",
  },
  {
    title: "Same-day emergencies",
    body: "Call early and we will do our best to see you the same day.",
    image: "/images/practice/treatment-room.jpg",
  },
  {
    title: "Whitening from £410",
    body: "Professional whitening trays for a brighter, natural-looking smile.",
    image: "/images/offers/whitening-after.png",
  },
  {
    title: "Denplan from £15.20",
    body: "Spread the cost of routine care with Denplan Care or Essentials.",
    image: "/images/practice/waiting-room.jpg",
  },
  {
    title: "Implants with Fady",
    body: "Implant treatment led by Dr Fady Michel Tadros.",
    image: "/images/practice/treatment-room-2.jpg",
  },
  {
    title: "Free parking",
    body: parking.free,
    image: "/images/practice/outside.jpg",
  },
];

export function SocialSection() {
  const loop = [...posts, ...posts];
  const scrollerRef = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const [showPrompt, setShowPrompt] = useState(true);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touchPrimary = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    let timer = 0;

    const advance = () => {
      if (touched.current) return;
      const card = scroller.querySelector("a");
      if (!card) return;
      const gap = Number.parseFloat(getComputedStyle(scroller).columnGap) || 16;
      const step = card.getBoundingClientRect().width + gap;
      const half = scroller.scrollWidth / 2;
      if (half > 0 && scroller.scrollLeft + step >= half - 1) {
        scroller.scrollLeft -= half;
      }
      scroller.scrollTo({ left: scroller.scrollLeft + step, behavior: "smooth" });
    };

    // Phones/tablets: manual swipe only — no auto-advance fighting touch.
    if (!reduce && !touchPrimary) {
      timer = window.setInterval(advance, 3200);
    }

    const stop = () => {
      if (touched.current) return;
      touched.current = true;
      setShowPrompt(false);
      window.clearInterval(timer);
      // Kill any in-flight smooth auto-scroll so it doesn't keep moving after touch.
      scroller.scrollTo({ left: scroller.scrollLeft, behavior: "instant" });
    };

    scroller.addEventListener("pointerdown", stop);
    scroller.addEventListener("touchstart", stop, { passive: true });
    scroller.addEventListener("wheel", stop, { passive: true });

    return () => {
      window.clearInterval(timer);
      scroller.removeEventListener("pointerdown", stop);
      scroller.removeEventListener("touchstart", stop);
      scroller.removeEventListener("wheel", stop);
    };
  }, []);

  return (
    <section
      id="social"
      className="scroll-mt-32 bg-[#f0f3f1] pt-[clamp(2.75rem,5vw,4.5rem)] pb-[calc(1.25rem+env(safe-area-inset-bottom))] md:pb-[clamp(2.75rem,5vw,4.5rem)]"
    >
      <div className="container-page">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-lg">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-forest">
                Instagram
              </p>
              <h2 className="mt-3 font-display text-[2.1rem] font-semibold leading-[1.08] tracking-tight text-ink sm:text-[2.45rem]">
                A little of life
                <br />
                at the practice
              </h2>
              <p className="mt-4 text-[1.02rem] font-medium leading-[1.65] text-muted">
                Updates, smiles and the odd glimpse behind the green door —{" "}
                @{site.instagram}.
              </p>
            </div>
            <a
              href={site.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary shrink-0 self-start sm:self-auto"
            >
              Follow us
            </a>
          </div>
        </Reveal>

        <p
          className={`mt-8 flex items-center gap-1.5 text-sm font-medium text-forest transition-opacity duration-300 ${
            showPrompt ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          Swipe to look through
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
            className="motion-safe:animate-[swipe-nudge_1.4s_ease-in-out_infinite]"
          >
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
          </svg>
        </p>
      </div>

      <div className="relative mt-2">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#fbfcfa] via-[#fbfcfa]/80 to-transparent sm:w-16"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#fbfcfa] via-[#fbfcfa]/80 to-transparent sm:w-20"
        />
        <div
          ref={scrollerRef}
          className="flex snap-x snap-mandatory items-stretch gap-5 overflow-x-auto overscroll-x-contain px-[max(1rem,calc((100vw-1120px)/2+1rem))] py-8 scroll-px-[max(1rem,calc((100vw-1120px)/2+1rem))] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {loop.map((post, index) => (
            <a
              key={`${post.title}-${index}`}
              href={site.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              draggable={false}
              className="flex w-[15.5rem] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-[#d4d8d5] bg-[#f0f3f1] shadow-[0_18px_40px_rgba(22,38,28,0.1)] transition hover:-translate-y-0.5 hover:shadow-[0_22px_48px_rgba(22,38,28,0.14)] sm:w-[17.25rem] md:rounded-2xl"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={post.image}
                  alt=""
                  fill
                  draggable={false}
                  className="pointer-events-none object-cover"
                  sizes="280px"
                />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-forest">
                  45 The Green
                </p>
                <h3 className="mt-1.5 font-display text-lg tracking-tight text-ink">
                  {post.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {post.body}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
