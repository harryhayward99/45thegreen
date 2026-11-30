"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { HeroShell } from "@/components/home/HeroShell";
import { site } from "@/content/site";

/** Full-bleed exterior — dental-clear copy */
export function Hero() {
  const reduce = useReducedMotion();
  const rowRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const place = () => {
      const row = rowRef.current;
      if (!row || window.innerWidth >= 768) return;
      const tooth = row.querySelector<HTMLElement>("[data-tooth-circle]");
      const button = document.querySelector<HTMLElement>("[data-enquire-now]");
      const dots = [...row.querySelectorAll<HTMLElement>("[data-hero-dot]")];
      if (!tooth || !button || dots.length !== 3) return;

      const toothBox = tooth.getBoundingClientRect();
      const buttonBox = button.getBoundingClientRect();
      const rowBox = row.getBoundingClientRect();
      const start = {
        x: toothBox.left + toothBox.width / 2,
        y: toothBox.bottom,
      };
      const end = {
        x: buttonBox.left + buttonBox.width / 2 + 5,
        y: buttonBox.top - 5,
      };
      const chord = Math.hypot(end.x - start.x, end.y - start.y);
      if (chord < 1) return;
      const control = {
        x: (start.x + end.x) / 2 + Math.min(52, chord * 0.46),
        y: (start.y + end.y) / 2,
      };
      const at = (t: number) => {
        const u = 1 - t;
        return {
          x: u * u * start.x + 2 * u * t * control.x + t * t * end.x,
          y: u * u * start.y + 2 * u * t * control.y + t * t * end.y,
        };
      };
      const steps = 60;
      const samples = [{ t: 0, d: 0, ...at(0) }];
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        const point = at(t);
        const prev = samples[i - 1];
        samples.push({
          t,
          d: prev.d + Math.hypot(point.x - prev.x, point.y - prev.y),
          x: point.x,
          y: point.y,
        });
      }
      const length = samples[steps].d;
      const sizes = dots.map((dot) => dot.offsetWidth);
      const used = sizes.reduce((sum, size) => sum + size, 0);
      if (length <= used) return;
      const gap = (length - used) / (sizes.length + 1);
      let travelled = 0;

      const along = (distance: number) => {
        const target = Math.min(distance, length);
        let index = 1;
        while (index < samples.length && samples[index].d < target) index += 1;
        const prev = samples[index - 1];
        const next = samples[index];
        const span = next.d - prev.d || 1;
        const mix = (target - prev.d) / span;
        return {
          x: prev.x + (next.x - prev.x) * mix,
          y: prev.y + (next.y - prev.y) * mix,
        };
      };

      dots.forEach((dot, index) => {
        travelled += gap + sizes[index] / 2;
        const point = along(travelled);
        dot.style.left = `${point.x - rowBox.left}px`;
        dot.style.top = `${point.y - rowBox.top}px`;
        travelled += sizes[index] / 2;
      });
    };

    let lockedWidth = 0;
    const placeAtRest = () => {
      if (window.scrollY > 4) return;
      place();
      lockedWidth = window.innerWidth;
    };
    const onResize = () => {
      if (window.innerWidth === lockedWidth) return;
      placeAtRest();
    };
    const onScroll = () => {
      if (window.scrollY <= 4 && window.innerWidth !== lockedWidth) placeAtRest();
    };

    placeAtRest();
    const timers = [50, 300, 800].map((delay) => window.setTimeout(placeAtRest, delay));
    const row = rowRef.current;
    const observer = new ResizeObserver(() => {
      if (window.scrollY > 4) return;
      placeAtRest();
    });
    if (row) observer.observe(row);
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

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
          Private dentist
          <br />
          in Banbury
        </h1>

        <div ref={rowRef} className="relative mt-4 flex items-center gap-3 md:block">
          <span
            aria-hidden
            data-hero-dot
            className="hero-mark pointer-events-none absolute h-[35px] w-[35px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c8e6d0] [--mark-delay:2.6s] [--mark-opacity:0.68] md:hidden"
          />
          <span
            aria-hidden
            data-hero-dot
            className="hero-mark pointer-events-none absolute h-[27px] w-[27px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c8e6d0] [--mark-delay:3.2s] [--mark-opacity:0.46] md:hidden"
          />
          <span
            aria-hidden
            data-hero-dot
            className="hero-mark pointer-events-none absolute z-10 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c8e6d0] [--mark-delay:3.8s] [--mark-opacity:0.3] md:hidden"
          />
          <p className="w-[60%] text-[0.95rem] leading-relaxed text-muted md:w-auto md:max-w-md md:text-lg md:text-white/88">
            Check-ups, cosmetic care, implants and same-day emergencies at 45
            The Green. New patients welcome.
          </p>

          <div className="flex w-[40%] items-center justify-center md:hidden">
            <div className="hero-mark relative h-[7.25rem] w-[7.25rem] translate-x-[5px] -translate-y-[90px] [--mark-delay:2s] [--mark-opacity:1]">
              <span
                aria-hidden
                data-tooth-circle
                className="absolute inset-[8%] rounded-full bg-[#c8e6d0]"
              />
              <Image
                src="/images/hero-tooth-green.png"
                alt=""
                width={160}
                height={160}
                className="absolute left-1/2 top-1/2 z-10 h-[6rem] w-[6rem] -translate-x-1/2 -translate-y-1/2 rotate-[20deg] object-contain"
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
