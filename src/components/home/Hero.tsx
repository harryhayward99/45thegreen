"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { PromoStrip } from "@/components/home/PromoStrip";
import { site } from "@/content/site";

/** Full-bleed exterior — edge-to-edge practice photograph */
export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative min-h-[calc(100svh-3.75rem-env(safe-area-inset-bottom,0px))] overflow-hidden bg-[#1a2e22] md:min-h-[100svh]">
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="45 The Green Dental Practice exterior on South Bar Street, Banbury"
          fill
          priority
          quality={95}
          className="object-cover object-[50%_42%]"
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

      <div className="relative z-10 flex min-h-[calc(100svh-3.75rem-env(safe-area-inset-bottom,0px))] flex-col justify-end px-5 pb-8 pt-28 sm:px-8 md:min-h-[100svh] md:justify-center md:pb-28 md:pt-28 lg:px-12">
        <motion.div
          className="w-full max-w-xl"
          initial={reduce ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="font-display text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold leading-[0.98] tracking-tight text-white">
            Feel confident
            <br />
            about your smile.
          </h1>
          <p className="mt-4 text-xl font-semibold text-[#c8e6d0] sm:text-2xl">
            Private care that puts you at ease
          </p>
          <p className="mt-3 max-w-md text-base leading-relaxed text-white/80">
            Fully private dentistry in Banbury — trusted on The Green for over
            100 years. New patients welcome.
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
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20 hidden md:block">
        <PromoStrip overlay />
      </div>
    </section>
  );
}
