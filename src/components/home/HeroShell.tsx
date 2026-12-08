"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { motion, useReducedMotion } from "framer-motion";
import { GoogleReviewWidget } from "@/components/home/GoogleReviewWidget";

type HeroShellProps = {
  children: ReactNode;
  className?: string;
  objectPosition?: string;
};

/**
 * Static full-bleed sky. Building stays hidden until the cutout is fully
 * decoded and painted, then rises (keeping a 1s sky beat when cached).
 */
export function HeroShell({
  children,
  className = "",
}: HeroShellProps) {
  const reduce = useReducedMotion();
  const buildingRef = useRef<HTMLImageElement>(null);
  const mountedAt = useRef(0);
  const readyRef = useRef(false);
  const [loaded, setLoaded] = useState(false);
  const [glow, setGlow] = useState(false);

  const markReady = useCallback(async () => {
    if (readyRef.current) return;
    const img = buildingRef.current;
    try {
      if (img && typeof img.decode === "function") {
        await img.decode();
      }
    } catch {
      /* decode rejects on broken images; still allow the reveal */
    }
    if (readyRef.current) return;
    // One frame after decode so the bitmap is composited before the swoosh.
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => resolve());
    });
    if (readyRef.current) return;
    readyRef.current = true;
    setLoaded(true);
  }, []);

  useEffect(() => {
    mountedAt.current = performance.now();
    const img = buildingRef.current;
    if (img?.complete && img.naturalWidth > 0) {
      void markReady();
    }
  }, [markReady]);

  const skyBeat = loaded
    ? Math.max(0, 1 - (performance.now() - mountedAt.current) / 1000)
    : 0;

  useEffect(() => {
    if (!loaded) {
      setGlow(false);
      return;
    }
    if (reduce) {
      setGlow(true);
      return;
    }
    // Apply the heavy drop-shadow after the rise finishes to avoid jank.
    const delay =
      Math.max(0, 1 - (performance.now() - mountedAt.current) / 1000) + 2.35;
    const timer = window.setTimeout(
      () => setGlow(true),
      Math.round(delay * 1000),
    );
    return () => window.clearTimeout(timer);
  }, [loaded, reduce]);

  return (
    <section
      className={`relative flex h-[100svh] max-h-[100svh] flex-col overflow-hidden bg-[#7aa7ce] md:block md:h-auto md:max-h-none md:min-h-[100svh] ${className}`}
    >
      {/* Static sky — phone: top half only so it never peeks under the copy */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[45svh] overflow-hidden bg-[#7aa7ce] md:inset-y-0 md:left-0 md:right-auto md:h-auto md:w-1/2"
      >
        <Image
          src="/images/hero-sky.jpg"
          alt=""
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <div className="relative z-10 h-[45svh] min-h-[14rem] shrink-0 overflow-hidden md:absolute md:inset-y-0 md:left-0 md:right-auto md:h-auto md:min-h-0 md:w-1/2">
        <motion.div
          className="absolute inset-0 will-change-transform"
          initial={false}
          animate={
            loaded
              ? { opacity: 1, y: "0%" }
              : { opacity: 0, y: reduce ? "0%" : "18%" }
          }
          transition={
            !loaded || reduce
              ? { duration: 0 }
              : {
                  delay: skyBeat,
                  type: "tween",
                  duration: 2.35,
                  ease: [0.45, 0.05, 0.25, 1],
                }
          }
        >
          {/* Building cutout — native 4794px photo, Canva alpha only */}
          <div className="relative h-full min-h-[16rem] w-full overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={buildingRef}
              src="/images/hero-building-hq.webp"
              alt="45 The Green Dental Practice exterior on South Bar Street, Banbury"
              width={4794}
              height={3260}
              decoding="sync"
              fetchPriority="high"
              onLoad={() => {
                void markReady();
              }}
              onError={() => {
                if (readyRef.current) return;
                readyRef.current = true;
                setLoaded(true);
              }}
              className="absolute inset-0 left-[-14%] h-[108%] w-[128%] max-w-none -translate-y-[calc(2%-20px)] object-cover object-[50%_78%] md:left-[-6%] md:h-full md:w-[112%] md:translate-y-5 md:object-[50%_86%]"
              style={{
                right: "auto",
                filter: glow
                  ? "drop-shadow(0 -14px 22px rgba(255,255,255,0.52)) drop-shadow(0 -3px 8px rgba(255,255,255,0.7))"
                  : "none",
                transition: glow ? "filter 0.9s ease" : undefined,
              }}
              draggable={false}
            />
            {/* Short dark fade along the bottom edge only */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-14 bg-gradient-to-t from-black/40 via-black/12 to-transparent md:h-16"
            />
            {/* Darken only the building pixels. Sky and rooftop glow stay clear. */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-[-14%] z-[1] h-[108%] w-[128%] -translate-y-[calc(2%-20px)] md:hidden"
              style={{
                WebkitMaskImage: "url(/images/hero-building-hq.webp)",
                maskImage: "url(/images/hero-building-hq.webp)",
                WebkitMaskSize: "cover",
                maskSize: "cover",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "50% 78%",
                maskPosition: "50% 78%",
                maskMode: "alpha",
              } as CSSProperties}
            >
              <div className="absolute inset-x-0 bottom-0 h-[84%] bg-[linear-gradient(180deg,transparent_0%,rgba(10,18,14,0.04)_22%,rgba(8,14,11,0.08)_48%,rgba(6,10,8,0.12)_74%,rgba(6,10,8,0.16)_100%)]" />
            </div>
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 z-[1] hidden h-full md:block"
              style={{
                width: "112%",
                left: "-6%",
                WebkitMaskImage: "url(/images/hero-building-hq.webp)",
                maskImage: "url(/images/hero-building-hq.webp)",
                WebkitMaskSize: "cover",
                maskSize: "cover",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "50% 86%",
                maskPosition: "50% 86%",
                maskMode: "alpha",
              } as CSSProperties}
            >
              <div className="absolute inset-x-0 bottom-0 h-[88%] bg-[linear-gradient(180deg,transparent_0%,rgba(10,18,14,0.04)_22%,rgba(8,14,11,0.08)_48%,rgba(6,10,8,0.12)_74%,rgba(6,10,8,0.16)_100%)]" />
            </div>
          </div>
        </motion.div>
      </div>

      <div className="relative z-20 flex min-h-0 flex-1 flex-col justify-center overflow-hidden border-t border-forest/35 bg-white px-5 pb-[calc(2.75rem+2*max(1.65rem,env(safe-area-inset-bottom)+0.75rem))] pt-4 sm:px-8 md:absolute md:inset-y-0 md:left-1/2 md:right-0 md:mt-0 md:min-h-[100svh] md:w-1/2 md:flex-none md:justify-center md:border-t-0 md:border-l md:border-forest/35 md:px-10 md:py-16 lg:px-12 lg:py-16 xl:px-16">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-[10px] z-[5] border border-forest/30 md:hidden"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -right-[4%] top-1 z-0 origin-right -translate-x-3 translate-y-[15px] select-none font-display text-[clamp(4.5rem,18vw,6.5rem)] font-extrabold leading-[0.8] tracking-[-0.08em] text-[#a9d4bc] rotate-[28deg] md:right-auto md:-left-[4%] md:top-2 md:origin-left md:translate-x-0 md:translate-y-0 md:-rotate-12 md:text-[clamp(9rem,18vh,14rem)] lg:text-[clamp(11rem,22vh,16rem)]"
        >
          45
        </span>
        <div className="relative z-10">{children}</div>
      </div>

      <GoogleReviewWidget />

    </section>
  );
}
