"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { HeroShell } from "@/components/home/HeroShell";
import { site } from "@/content/site";

/** Full-bleed exterior — dental-clear copy */
export function Hero() {
  const reduce = useReducedMotion();

  return (
    <HeroShell>
      <motion.div
        className="w-full max-w-xl"
        initial={reduce ? false : { opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="eyebrow md:hidden">45 The Green · Over 100 years</p>
        <p className="hidden font-ui text-xs font-bold uppercase tracking-[0.2em] text-[#c8e6d0] md:block">
          45 The Green · Over 100 years
        </p>
        <h1 className="mt-2 font-display text-[clamp(2.05rem,8.2vw,2.65rem)] font-normal leading-[1.05] tracking-tight text-ink md:mt-3 md:text-[clamp(2.15rem,4.8vw,3.55rem)] md:text-white">
          Private dentist in Banbury
        </h1>

        <div className="mt-4 flex items-center gap-3 md:block">
          <p className="w-[60%] text-[0.95rem] leading-relaxed text-muted md:w-auto md:max-w-md md:text-lg md:text-white/88">
            Check-ups, cosmetic care, implants and same-day emergencies at 45
            The Green. New patients welcome.
          </p>

          <div className="flex w-[40%] items-center justify-center md:hidden">
            <div className="relative flex h-[7.25rem] w-[7.25rem] items-center justify-center">
              <span
                aria-hidden
                className="absolute inset-[8%] -translate-y-[25px] rounded-full bg-[#c8e6d0]"
              />
              <Image
                src="/images/hero-tooth-green.png"
                alt=""
                width={160}
                height={160}
                className="relative z-10 h-[6rem] w-[6rem] -translate-y-[25px] rotate-[20deg] object-contain"
                aria-hidden
              />
            </div>
          </div>
        </div>

        <div className="mt-8 hidden flex-row flex-wrap gap-3 md:flex">
          <a
            href={site.phoneHref}
            aria-label={`Call ${site.phone}`}
            className="font-ui inline-flex h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-semibold tracking-wide text-forest-deep"
          >
            {site.phone}
          </a>
          <Link
            href="/contact"
            className="font-ui inline-flex h-11 items-center justify-center rounded-full bg-forest px-5 text-sm font-semibold tracking-wide text-[#f4fff7] hover:bg-forest-deep hover:text-[#f4fff7]"
          >
            Enquire
          </Link>
        </div>
      </motion.div>
    </HeroShell>
  );
}
