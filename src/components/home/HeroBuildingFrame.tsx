"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { useReducedMotion } from "framer-motion";

type HeroBuildingFrameProps = {
  className?: string;
  frameClassName?: string;
  skySizes?: string;
  /** Seconds after assets ready before skyline glow (Studio: after card unveil) */
  glowDelay?: number;
  /** Fired once sky + building are decoded and painted */
  onReady?: () => void;
};

/**
 * Framed sky + building cutout.
 * No entrance motion — parent Studio card handles the single unveil.
 */
export function HeroBuildingFrame({
  className = "",
  frameClassName = "",
  skySizes = "(min-width: 1024px) 50vw, 100vw",
  glowDelay = 1.5,
  onReady,
}: HeroBuildingFrameProps) {
  const reduce = useReducedMotion();
  const buildingRef = useRef<HTMLImageElement>(null);
  const notifiedRef = useRef(false);
  const [skyReady, setSkyReady] = useState(false);
  const [buildingReady, setBuildingReady] = useState(false);
  const [glow, setGlow] = useState(false);

  const assetsReady = skyReady && buildingReady;

  const markBuildingReady = useCallback(async () => {
    if (buildingReady) return;
    const img = buildingRef.current;
    try {
      if (img && typeof img.decode === "function") {
        await img.decode();
      }
    } catch {
      /* still allow reveal */
    }
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => resolve());
    });
    setBuildingReady(true);
  }, [buildingReady]);

  useEffect(() => {
    const img = buildingRef.current;
    if (img?.complete && img.naturalWidth > 0) {
      void markBuildingReady();
    }
  }, [markBuildingReady]);

  useEffect(() => {
    if (!assetsReady || notifiedRef.current) return;
    notifiedRef.current = true;
    // One extra frame so the painted frame is in place before unveil
    const id = requestAnimationFrame(() => {
      onReady?.();
    });
    return () => cancelAnimationFrame(id);
  }, [assetsReady, onReady]);

  useEffect(() => {
    if (!assetsReady) {
      setGlow(false);
      return;
    }
    if (reduce) {
      setGlow(true);
      return;
    }
    const timer = window.setTimeout(
      () => setGlow(true),
      Math.round(glowDelay * 1000),
    );
    return () => window.clearTimeout(timer);
  }, [assetsReady, reduce, glowDelay]);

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
            onLoad={() => setSkyReady(true)}
            onLoadingComplete={() => setSkyReady(true)}
          />
        </div>

        <div className="absolute inset-0 z-10">
          <div className="relative h-full w-full overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={buildingRef}
              src="/images/hero-building-hq.webp"
              alt="45 The Green Dental Practice exterior on South Bar Street, Banbury"
              width={4794}
              height={3260}
              decoding="async"
              fetchPriority="high"
              onLoad={() => {
                void markBuildingReady();
              }}
              onError={() => {
                setBuildingReady(true);
              }}
              className="absolute inset-0 left-[-14%] h-[108%] w-[128%] max-w-none -translate-y-[calc(2%-20px)] object-cover object-[50%_78%] md:left-[-4%] md:h-[112%] md:w-[108%] md:translate-y-0 md:object-[50%_62%]"
              style={{
                right: "auto",
                filter: glow
                  ? "drop-shadow(0 -14px 22px rgba(255,255,255,0.52)) drop-shadow(0 -3px 8px rgba(255,255,255,0.7))"
                  : "none",
                transition: glow ? "filter 1s ease" : undefined,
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
        </div>
      </div>
    </div>
  );
}
