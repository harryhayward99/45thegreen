"use client";

import Link from "next/link";
import { Instrument_Serif, Outfit } from "next/font/google";
import { motion, useReducedMotion } from "framer-motion";
import { HeroShell } from "@/components/home/HeroShell";
import { site } from "@/content/site";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
});

const body = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

/** C — Softer serif headline; dentistry named early */
export function HeroSerifPractice() {
  const reduce = useReducedMotion();

  return (
    <HeroShell className={body.className}>
      <motion.div
        className="w-full max-w-xl"
        initial={reduce ? false : { opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-sm font-semibold tracking-wide text-[#c8e6d0]">
          45 The Green Dental Practice
        </p>
        <h1
          className={`${display.className} mt-3 text-[clamp(2.6rem,6vw,4.2rem)] leading-[1.05] tracking-tight text-white`}
        >
          Private dentistry, gently done.
        </h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-white/80 sm:text-lg">
          A fully private Banbury practice for confident smiles — prevention,
          restorative care and cosmetic treatment, trusted in this location for
          over a century.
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
