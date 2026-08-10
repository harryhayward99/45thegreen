"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { PromoStrip } from "@/components/home/PromoStrip";
import { site } from "@/content/site";

/** Solid pale left block + photo field beside it */
export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-[#e8f3eb]">
      <div className="relative z-10 flex min-h-[100svh] flex-col-reverse md:flex-row">
        <div className="relative z-10 flex w-full items-start bg-[#e8f3eb] px-5 pb-8 pt-8 sm:px-8 md:max-w-[42%] md:flex-none md:items-center md:px-10 md:pb-28 md:pt-28 lg:px-12">
          <motion.div
            className="w-full"
            initial={reduce ? false : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="font-display text-[clamp(2.1rem,4.6vw,3.5rem)] font-extrabold leading-[0.98] tracking-tight text-ink">
              Feel confident
              <br />
              about your smile.
            </h1>
            <p className="mt-4 text-xl font-semibold text-forest-deep sm:text-2xl">
              Private care that puts you at ease
            </p>
            <p className="mt-3 max-w-md text-base leading-relaxed text-muted">
              Fully private dentistry in Banbury — trusted on The Green for over
              100 years. New patients welcome.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={site.phoneHref}
                className="inline-flex h-11 w-full items-center justify-center rounded-2xl bg-white px-5 text-sm font-bold text-forest-deep ring-1 ring-line sm:w-auto"
              >
                Call {site.phone}
              </a>
              <Link
                href="/contact"
                className="inline-flex h-11 w-full items-center justify-center rounded-2xl bg-forest px-5 text-sm font-bold text-[#f4fff7] hover:bg-forest-deep hover:text-[#f4fff7] sm:w-auto"
              >
                Request a callback
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="relative min-h-[42vh] flex-1 md:min-h-0">
          <Image
            src="/images/hero.jpg"
            alt="45 The Green Dental Practice exterior in Banbury"
            fill
            priority
            quality={95}
            className="object-cover object-[50%_40%]"
            sizes="100vw"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 shadow-[inset_0_0_48px_rgba(0,0,0,0.22),inset_0_0_100px_rgba(0,0,0,0.12)]"
          />
        </div>
      </div>

      {/* Mobile: sit under the CTAs at the end of the hero stack */}
      <div className="relative z-20 md:hidden">
        <PromoStrip />
      </div>

      {/* Desktop: overlay the bottom of the full hero viewport */}
      <div className="absolute inset-x-0 bottom-0 z-20 hidden md:block">
        <PromoStrip overlay />
      </div>
    </section>
  );
}
