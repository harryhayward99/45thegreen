"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { HeroShell } from "@/components/home/HeroShell";
import { site } from "@/content/site";

/** B — Leads with private dentist + Banbury, clearer specialty */
export function HeroDentalClear() {
  const reduce = useReducedMotion();

  return (
    <HeroShell>
      <motion.div
        className="w-full max-w-xl"
        initial={reduce ? false : { opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c8e6d0]">
          Private dentist · Banbury
        </p>
        <h1 className="mt-3 font-display text-[clamp(2.1rem,4.8vw,3.4rem)] font-bold leading-[1.02] tracking-tight text-white">
          Calm, thorough dentistry for the whole family.
        </h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-white/85 sm:text-lg">
          Check-ups, cosmetic care, implants and same-day emergencies — at 45
          The Green for over 100 years. New patients welcome.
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
