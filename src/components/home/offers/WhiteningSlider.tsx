"use client";

import Image from "next/image";
import { useState } from "react";

export function WhiteningSlider() {
  const [pos, setPos] = useState(58);

  return (
    <div className="absolute inset-0 select-none">
      <Image
        src="/images/offers/whitening-after.png"
        alt="Smile after whitening"
        fill
        className="object-cover"
        sizes="(min-width: 1024px) 40vw, 100vw"
        priority
      />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <Image
          src="/images/offers/whitening-before.png"
          alt="Smile before whitening"
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 40vw, 100vw"
          priority
        />
      </div>
      <span className="pointer-events-none absolute left-3 top-3 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-white drop-shadow">
        Before
      </span>
      <span className="pointer-events-none absolute right-3 top-3 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-white drop-shadow">
        After
      </span>
      <div
        className="pointer-events-none absolute inset-y-0 z-10 w-px bg-white/90"
        style={{ left: `${pos}%` }}
        aria-hidden
      >
        <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-forest-deep shadow-[0_8px_24px_rgba(22,38,28,0.18)]">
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
            className="block shrink-0"
          >
            <path d="M9 8.5 5.5 12 9 15.5" />
            <path d="M5.5 12h13" />
            <path d="M15 8.5 18.5 12 15 15.5" />
          </svg>
        </span>
      </div>
      <input
        type="range"
        min={8}
        max={92}
        value={pos}
        aria-label="Slide to compare before and after whitening"
        onChange={(e) => setPos(Number(e.target.value))}
        className="absolute inset-0 z-20 m-0 h-full w-full cursor-ew-resize appearance-none bg-transparent opacity-0"
      />
    </div>
  );
}
