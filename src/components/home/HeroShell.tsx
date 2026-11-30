"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { PromoStrip } from "@/components/home/PromoStrip";

type HeroShellProps = {
  children: ReactNode;
  className?: string;
  objectPosition?: string;
};

/** Shared photo hero. Phone: image + white copy fill the screen. Desktop: full-bleed. */
export function HeroShell({
  children,
  className = "",
  objectPosition = "object-[50%_42%]",
}: HeroShellProps) {
  return (
    <section
      className={`relative flex min-h-[100svh] flex-col overflow-hidden bg-white md:block md:bg-[#1a2e22] ${className}`}
    >
      <div className="relative min-h-[14rem] flex-1 overflow-hidden md:absolute md:inset-0 md:min-h-0 md:flex-none">
        <Image
          src="/images/hero.jpg"
          alt="45 The Green Dental Practice exterior on South Bar Street, Banbury"
          fill
          priority
          quality={95}
          className={`origin-[50%_42%] scale-[1.12] object-cover ${objectPosition}`}
          sizes="100vw"
        />
        <div
          aria-hidden
          className="absolute inset-0 hidden bg-[linear-gradient(105deg,rgba(14,28,20,0.42)_0%,rgba(14,28,20,0.18)_42%,rgba(14,28,20,0.05)_70%,rgba(14,28,20,0.12)_100%)] md:block"
        />
        <div
          aria-hidden
          className="absolute inset-0 hidden bg-[linear-gradient(180deg,rgba(14,28,20,0.12)_0%,transparent_18%,rgba(14,28,20,0.2)_48%,rgba(14,28,20,0.62)_78%,rgba(10,20,14,0.82)_100%)] md:block"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-28 bg-[linear-gradient(180deg,rgba(14,28,20,0.28)_0%,transparent_100%)] md:hidden"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,transparent_0%,rgba(14,28,20,0.38)_100%)] md:hidden"
        />
        <svg
          aria-hidden
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-16 w-full md:hidden"
        >
          <path fill="#c8e6d0" d="M0 22C360 78 1080 -8 1440 30v70H0V22Z" />
          <path fill="#ffffff" d="M0 40C360 94 1080 4 1440 46v54H0V40Z" />
          {Array.from({ length: 28 }, (_, index) => {
            const progress = index / 27;
            const fade = (1 - progress) ** 2.4;
            return (
              <path
                key={index}
                fill="none"
                stroke="#0f3322"
                strokeWidth={2.4}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                opacity={0.22 * fade}
                style={{ transform: `translateY(${5.5 + progress * 30}px)` }}
                d="M0 22C360 78 1080 -8 1440 30"
              />
            );
          })}
          <path
            fill="none"
            stroke="#0f3322"
            strokeWidth="1.25"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            d="M0 22C360 78 1080 -8 1440 30"
          />
          <path
            fill="none"
            stroke="#184e34"
            strokeWidth="1.15"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            d="M144 64C275 71 430 68 591 62"
          />
          <path
            fill="none"
            stroke="#0f3322"
            strokeWidth="1"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            opacity="0.75"
            d="M913 50C1061 45 1203 42 1322 47"
          />
          <path
            fill="none"
            stroke="#184e34"
            strokeWidth="1.15"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            d="M326 78C574 77 866 58 1114 55"
          />
        </svg>
      </div>

      <div className="relative z-10 -mt-px bg-white px-5 pb-[calc(2.75rem+2*max(1.65rem,env(safe-area-inset-bottom)+0.75rem))] pt-4 sm:px-8 md:mt-0 md:flex md:min-h-[100svh] md:flex-col md:justify-center md:bg-transparent md:px-8 md:pb-28 md:pt-28 lg:px-12">
        {children}
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20 hidden md:block">
        <PromoStrip overlay />
      </div>
    </section>
  );
}
