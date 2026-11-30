"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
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

const offsets = ["mt-3", "mt-7", "mt-1"] as const;

export function SocialSection() {
  const loop = [...posts, ...posts];
  const scrollerRef = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const resumeTimer = useRef<number | null>(null);
  const drag = useRef<{
    active: boolean;
    startX: number;
    startScroll: number;
    moved: boolean;
  }>({ active: false, startX: 0, startScroll: 0, moved: false });

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    let frame = 0;
    const speed = 0.45;

    const tick = () => {
      if (!paused.current) {
        scroller.scrollLeft += speed;
        const half = scroller.scrollWidth / 2;
        if (half > 0 && scroller.scrollLeft >= half) {
          scroller.scrollLeft -= half;
        }
      }
      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);

    const pause = () => {
      paused.current = true;
      if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    };

    const scheduleResume = () => {
      if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
      resumeTimer.current = window.setTimeout(() => {
        paused.current = false;
      }, 1600);
    };

    const onPointerDown = (event: PointerEvent) => {
      pause();
      drag.current = {
        active: true,
        startX: event.clientX,
        startScroll: scroller.scrollLeft,
        moved: false,
      };
      scroller.setPointerCapture(event.pointerId);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!drag.current.active) return;
      const delta = event.clientX - drag.current.startX;
      if (Math.abs(delta) > 6) drag.current.moved = true;
      scroller.scrollLeft = drag.current.startScroll - delta;
    };

    const onPointerUp = (event: PointerEvent) => {
      if (!drag.current.active) return;
      drag.current.active = false;
      scroller.releasePointerCapture(event.pointerId);
      scheduleResume();
    };

    const onClickCapture = (event: MouseEvent) => {
      if (drag.current.moved) {
        event.preventDefault();
        event.stopPropagation();
        drag.current.moved = false;
      }
    };

    scroller.addEventListener("pointerdown", onPointerDown);
    scroller.addEventListener("pointermove", onPointerMove);
    scroller.addEventListener("pointerup", onPointerUp);
    scroller.addEventListener("pointercancel", onPointerUp);
    scroller.addEventListener("click", onClickCapture, true);

    return () => {
      window.cancelAnimationFrame(frame);
      if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
      scroller.removeEventListener("pointerdown", onPointerDown);
      scroller.removeEventListener("pointermove", onPointerMove);
      scroller.removeEventListener("pointerup", onPointerUp);
      scroller.removeEventListener("pointercancel", onPointerUp);
      scroller.removeEventListener("click", onClickCapture, true);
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

      <div className="relative mt-4">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-bg to-transparent sm:w-14"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-bg to-transparent sm:w-14"
        />
        <div>
          <div
            ref={scrollerRef}
            className="flex cursor-grab items-start gap-3 overflow-x-auto overscroll-x-contain px-4 pb-8 pt-2 active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {loop.map((post, index) => (
              <a
                key={`${post.title}-${index}`}
                href={site.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                draggable={false}
                className={`flex w-[14rem] shrink-0 flex-col overflow-hidden rounded-[1.25rem] border border-line bg-white/90 shadow-[0_14px_36px_rgba(22,38,28,0.12)] sm:w-[15.5rem] ${
                  offsets[index % offsets.length]
                }`}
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
