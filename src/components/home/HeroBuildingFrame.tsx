"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { motion, useReducedMotion } from "framer-motion";

type HeroBuildingFrameProps = {
  className?: string;
  frameClassName?: string;
  skySizes?: string;
};

/**
 * Framed sky + building cutout with rise reveal.
 */
export function HeroBuildingFrame({
  className = "",
  frameClassName = "",
  skySizes = "(min-width: 1024px) 50vw, 100vw",
}: HeroBuildingFrameProps) {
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
    const delay =
      Math.max(0, 1 - (performance.now() - mountedAt.current) / 1000) + 2.35;
    const timer = window.setTimeout(
      () => setGlow(true),
      Math.round(delay * 1000),
    );
    return () => window.clearTimeout(timer);
  }, [loaded, reduce]);

  return (
    <div className={`relative h-full w-full ${className}`}>
      <div
        className={`relative h-full min-h-[16rem] w-full overflow-hidden rounded-xl border border-[#d4d8d5] bg-[#7aa7ce] shadow-[0_18px_40px_rgba(12,28,20,0.12)] md:rounded-2xl ${frameClassName}`}
      >
        <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
          <Image
            src="/images/hero-sky.jpg"
            alt=""
            fill
            priority
            quality={95}
            sizes={skySizes}
            className="object-cover object-center"
          />
        </div>

        <motion.div
          className="absolute inset-0 z-10 will-change-transform"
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
          <div className="relative h-full w-full overflow-hidden">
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
              className="absolute inset-0 left-[-14%] h-[108%] w-[128%] max-w-none -translate-y-[calc(2%-20px)] object-cover object-[50%_78%] md:left-[-4%] md:h-[112%] md:w-[108%] md:translate-y-0 md:object-[50%_62%]"
              style={{
                right: "auto",
                filter: glow
                  ? "drop-shadow(0 -14px 22px rgba(255,255,255,0.52)) drop-shadow(0 -3px 8px rgba(255,255,255,0.7))"
                  : "none",
                transition: glow ? "filter 0.9s ease" : undefined,
              }}
              draggable={false}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-14 bg-gradient-to-t from-black/40 via-black/12 to-transparent md:h-16"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-[-14%] z-[1] h-[108%] w-[128%] -translate-y-[calc(2%-20px)] md:hidden"
              style={
                {
                  WebkitMaskImage: "url(/images/hero-building-hq.webp)",
                  maskImage: "url(/images/hero-building-hq.webp)",
                  WebkitMaskSize: "cover",
                  maskSize: "cover",
                  WebkitMaskRepeat: "no-repeat",
                  maskRepeat: "no-repeat",
                  WebkitMaskPosition: "50% 78%",
                  maskPosition: "50% 78%",
                  maskMode: "alpha",
                } as CSSProperties
              }
            >
              <div className="absolute inset-x-0 bottom-0 h-[84%] bg-[linear-gradient(180deg,transparent_0%,rgba(10,18,14,0.04)_22%,rgba(8,14,11,0.08)_48%,rgba(6,10,8,0.12)_74%,rgba(6,10,8,0.16)_100%)]" />
            </div>
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 z-[1] hidden h-[112%] md:block"
              style={
                {
                  width: "108%",
                  left: "-4%",
                  WebkitMaskImage: "url(/images/hero-building-hq.webp)",
                  maskImage: "url(/images/hero-building-hq.webp)",
                  WebkitMaskSize: "cover",
                  maskSize: "cover",
                  WebkitMaskRepeat: "no-repeat",
                  maskRepeat: "no-repeat",
                  WebkitMaskPosition: "50% 62%",
                  maskPosition: "50% 62%",
                  maskMode: "alpha",
                } as CSSProperties
              }
            >
              <div className="absolute inset-x-0 bottom-0 h-[88%] bg-[linear-gradient(180deg,transparent_0%,rgba(10,18,14,0.04)_22%,rgba(8,14,11,0.08)_48%,rgba(6,10,8,0.12)_74%,rgba(6,10,8,0.16)_100%)]" />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
