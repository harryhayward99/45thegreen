"use client";

import Link from "next/link";
import { Space_Grotesk, Sora } from "next/font/google";
import { motion, useReducedMotion } from "framer-motion";
import { HeroShell } from "@/components/home/HeroShell";
import { site } from "@/content/site";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const body = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

/** D — Brand-led: practice name is the hero signal */
export function HeroBrandFirst() {
  const reduce = useReducedMotion();

  return (
    <HeroShell className={body.className}>
      <motion.div
        className="w-full max-w-xl"
        initial={reduce ? false : { opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <h1
          className={`${display.className} text-[clamp(2.4rem,5.5vw,3.9rem)] font-bold leading-[0.95] tracking-tight text-white`}
        >
          45 The Green
          <span className="mt-1 block text-[clamp(1.15rem,2.6vw,1.65rem)] font-semibold tracking-[0.04em] text-[#c8e6d0]">
            Dental Practice
          </span>
        </h1>
        <p className="mt-5 text-lg font-medium text-white sm:text-xl">
          Private dentist in Banbury
        </p>
        <p className="mt-3 max-w-md text-base leading-relaxed text-white/80">
          Friendly family care, implants and cosmetic dentistry — trusted on The
          Green for over 100 years. New patients welcome.
        </p>
        <div className="mt-8 hidden flex-row flex-wrap gap-3 md:flex">
          <a
            href={site.phoneHref}
            className="inline-flex h-11 items-center justify-center rounded-2xl bg-white px-5 text-sm font-bold text-forest-deep"
          >
            Call {site.phone}
          </a>
          <Link
            href="/contact"
            className="inline-flex h-11 items-center justify-center rounded-2xl bg-forest px-5 text-sm font-bold text-[#f4fff7] hover:bg-forest-deep hover:text-[#f4fff7]"
          >
            Contact Form
          </Link>
        </div>
      </motion.div>
    </HeroShell>
  );
}
