"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { SiteLogo } from "@/components/SiteLogo";
import { site } from "@/content/site";

/** Option 1 — Logo-led stack */
export function HeroLogoLed() {
  const reduce = useReducedMotion();

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-forest-deep">
      <Image
        src="/images/hero.jpg"
        alt="45 The Green Dental Practice exterior in Banbury"
        fill
        priority
        className="object-cover object-[48%_55%] scale-105"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(12,34,24,0.55)_0%,rgba(12,34,24,0.2)_42%,rgba(12,34,24,0.78)_100%)]" />

      <div className="relative z-10 flex min-h-[100svh] flex-col justify-end pb-16 pt-28">
        <div className="container-page">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 36, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <SiteLogo size={120} priority className="drop-shadow-lg" />
          </motion.div>

          <motion.p
            className="mt-6 font-display text-5xl leading-none tracking-tight text-white sm:text-6xl md:text-7xl"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            45 The Green
          </motion.p>

          <motion.h1
            className="mt-4 max-w-lg font-display text-2xl leading-snug tracking-tight text-[#eef8f1] sm:text-3xl"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            Feel confident about your smile
          </motion.h1>

          <motion.p
            className="mt-4 max-w-md text-base leading-relaxed text-[#d7ecdf] sm:text-lg"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
          >
            Private dentist in Banbury. Trusted here for over 100 years.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.38 }}
          >
            <a href={site.phoneHref} className="btn btn-light">
              Call {site.phone}
            </a>
            <Link
              href="/contact"
              className="btn border border-white/45 bg-transparent text-white hover:bg-white/12"
            >
              Request a callback
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
