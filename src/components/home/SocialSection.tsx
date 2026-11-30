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

    if (!reduce) {
      timer = window.setInterval(advance, 3200);
    }

    const stop = () => {
      touched.current = true;
      setShowPrompt(false);
      window.clearInterval(timer);
    };

    scroller.addEventListener("pointerdown", stop);

    return () => {
      window.clearInterval(timer);
      scroller.removeEventListener("pointerdown", stop);
    };
  }, []);

  return (
    <section id="social" className="section-pad scroll-mt-32 overflow-x-hidden pb-24">
      <div className="container-page">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Social</p>
              <h2 className="mt-3 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl">
                Recent posts
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
                Follow @{site.instagram} on Instagram for practice updates and
                smile stories.
              </p>
            </div>
            <a
              href={site.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              @{site.instagram}
            </a>
          </div>
        </Reveal>
      </div>

      <div className="relative mt-6">
        <p
          className={`mb-3 flex items-center gap-1.5 px-4 text-sm font-medium text-forest transition-opacity duration-300 ${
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
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-8 left-0 z-10 w-8 bg-gradient-to-r from-bg to-transparent sm:w-12"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-8 right-0 z-10 w-10 bg-gradient-to-l from-bg to-transparent sm:w-14"
        />
        <div>
          <div
            ref={scrollerRef}
            className="flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto overscroll-x-contain scroll-px-4 px-4 pb-2 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {loop.map((post, index) => (
              <a
                key={`${post.title}-${index}`}
                href={site.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                draggable={false}
                className="flex w-[15.25rem] shrink-0 snap-start flex-col overflow-hidden rounded-[1.25rem] border border-line bg-white/90 shadow-[0_14px_36px_rgba(22,38,28,0.12)] sm:w-[17rem]"
              >
                <div className="p-3.5 pb-3">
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
                <div className="relative aspect-[5/4]">
                  <Image
                    src={post.image}
                    alt=""
                    fill
                    draggable={false}
                    className="pointer-events-none object-cover"
                    sizes="280px"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
