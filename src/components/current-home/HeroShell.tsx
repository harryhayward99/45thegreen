"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { PromoStrip } from "@/components/home/PromoStrip";

type HeroShellProps = {
  children: ReactNode;
  className?: string;
  objectPosition?: string;
};

/** Shared full-bleed photo + mobile CTA clearance */
export function HeroShell({
  children,
  className = "",
  objectPosition = "object-[50%_42%]",
}: HeroShellProps) {
  return (
    <section
      className={`relative min-h-[100svh] overflow-hidden bg-[#1a2e22] ${className}`}
    >
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="45 The Green Dental Practice exterior on South Bar Street, Banbury"
          fill
          priority
          quality={95}
          className={`object-cover ${objectPosition}`}
          sizes="100vw"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(105deg,rgba(14,28,20,0.42)_0%,rgba(14,28,20,0.18)_42%,rgba(14,28,20,0.05)_70%,rgba(14,28,20,0.12)_100%)]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,28,20,0.12)_0%,transparent_18%,rgba(14,28,20,0.2)_48%,rgba(14,28,20,0.62)_78%,rgba(10,20,14,0.82)_100%)]"
        />
      </div>

      <div className="relative z-10 flex min-h-[100svh] flex-col justify-end px-5 pb-[calc(5.4rem+env(safe-area-inset-bottom,0px))] pt-28 sm:px-8 md:justify-center md:pb-28 md:pt-28 lg:px-12">
        {children}
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20 hidden md:block">
        <PromoStrip overlay />
      </div>
    </section>
  );
}
