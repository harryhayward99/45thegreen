"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { SiteLogo } from "@/components/SiteLogo";
import { site } from "@/content/site";

/** Option 4 — Call-first utility hero */
export function HeroCallFirst() {
  const reduce = useReducedMotion();

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-forest-deep">
      <Image
        src="/images/hero.jpg"
        alt="45 The Green Dental Practice exterior in Banbury"
        fill
        priority
        className="object-cover object-[48%_55%]"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,34,24,0.35)_0%,rgba(12,34,24,0.25)_40%,rgba(12,34,24,0.85)_100%)]" />

      <div className="relative z-10 flex min-h-[100svh] flex-col justify-end pb-16 pt-28">
        <div className="container-page">
          <motion.div
            className="flex items-center gap-4"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <SiteLogo size={64} priority />
            <p className="font-display text-3xl leading-none tracking-tight text-white sm:text-4xl">
              45 The Green
            </p>
          </motion.div>

          <motion.h1
            className="mt-8 max-w-xl font-display text-2xl leading-snug tracking-tight text-[#eef8f1] sm:text-3xl"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            Feel confident about your smile
          </motion.h1>

          <motion.p
            className="mt-3 max-w-md text-base leading-relaxed text-[#d7ecdf]"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
          >
            Private dentist in Banbury. New patients welcome.
          </motion.p>

          <motion.a
            href={site.phoneHref}
            className="mt-8 inline-flex max-w-full flex-col rounded-2xl bg-white px-6 py-5 text-forest-deep shadow-[0_20px_50px_rgba(0,0,0,0.25)] transition hover:bg-[#f3faf5] sm:px-8"
            initial={reduce ? false : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-forest">
              Call us today
            </span>
            <span className="mt-1 font-display text-3xl leading-none tracking-tight sm:text-4xl md:text-5xl">
              {site.phone}
            </span>
          </motion.a>

          <motion.div
            className="mt-4"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.42 }}
          >
            <Link
              href="/contact"
              className="btn border border-white/45 bg-transparent text-white hover:bg-white/12"
            >
              Or request a callback
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
