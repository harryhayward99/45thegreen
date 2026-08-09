"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { SiteLogo } from "@/components/SiteLogo";
import { site } from "@/content/site";

/** Option 5 — Soft mist reveal, pale-green system */
export function HeroMistReveal() {
  const reduce = useReducedMotion();

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-[#e8f3eb]">
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="45 The Green Dental Practice exterior in Banbury"
          fill
          priority
          className="object-cover object-[48%_50%]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_75%_at_50%_42%,transparent_0%,transparent_38%,rgba(232,243,235,0.55)_68%,rgba(232,243,235,0.96)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(238,246,240,0.55)_0%,transparent_28%,transparent_55%,rgba(238,246,240,0.92)_100%)]" />
        <div className="pointer-events-none absolute -left-20 top-0 h-[70%] w-[50%] bg-[radial-gradient(circle,rgba(159,217,176,0.45),transparent_65%)]" />
        <div className="pointer-events-none absolute -right-16 top-10 h-[60%] w-[45%] bg-[radial-gradient(circle,rgba(183,212,190,0.5),transparent_60%)]" />
      </div>

      <div className="relative z-10 flex min-h-[100svh] flex-col justify-end pb-16 pt-28">
        <div className="container-page">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <SiteLogo size={80} priority />
          </motion.div>

          <motion.p
            className="mt-5 font-display text-5xl leading-none tracking-tight text-ink sm:text-6xl md:text-7xl"
            initial={reduce ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            45 The Green
          </motion.p>

          <motion.h1
            className="mt-4 max-w-xl font-display text-2xl leading-snug tracking-tight text-forest-deep sm:text-3xl md:text-4xl"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Feel confident about your smile
          </motion.h1>

          <motion.p
            className="mt-4 max-w-md text-base leading-relaxed text-muted sm:text-lg"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28 }}
          >
            Private dentist in Banbury. Trusted in this location for over 100
            years. New patients welcome.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.36 }}
          >
            <a href={site.phoneHref} className="btn btn-primary">
              Call {site.phone}
            </a>
            <Link href="/contact" className="btn btn-ghost">
              Request a callback
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
