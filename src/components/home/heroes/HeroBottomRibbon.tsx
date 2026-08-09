"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/content/site";

/** Option 2 — Bottom ribbon (refined current) */
export function HeroBottomRibbon() {
  const reduce = useReducedMotion();

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-forest-deep">
      <motion.div
        className="absolute inset-0"
        initial={reduce ? false : { scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src="/images/hero.jpg"
          alt="45 The Green Dental Practice exterior in Banbury"
          fill
          priority
          className="object-cover object-[48%_55%]"
          sizes="100vw"
        />
      </motion.div>

      <motion.div
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,42,28,0.18)_0%,rgba(16,42,28,0.08)_45%,rgba(12,34,24,0.82)_100%)]"
        initial={reduce ? false : { opacity: 0.7 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.1 }}
      />

      <div className="relative z-10 flex min-h-[100svh] flex-col justify-end">
        <motion.div
          className="border-t border-white/10 bg-[linear-gradient(180deg,transparent,rgba(10,28,20,0.55))] pb-14 pt-10"
          initial={reduce ? false : { opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="container-page">
            <p className="font-display text-5xl leading-none tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
              45 The Green
            </p>
            <h1 className="mt-4 max-w-xl font-display text-2xl leading-snug tracking-tight text-[#eef8f1] sm:text-3xl md:text-4xl">
              Feel confident about your smile
            </h1>
            <p className="mt-3 max-w-md text-base leading-relaxed text-[#d7ecdf] sm:text-lg">
              Private dentist in Banbury. Trusted in this location for over 100
              years. New patients welcome.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={site.phoneHref} className="btn btn-light">
                Call {site.phone}
              </a>
              <Link
                href="/contact"
                className="btn border border-white/45 bg-transparent text-white hover:bg-white/12"
              >
                Request a callback
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
