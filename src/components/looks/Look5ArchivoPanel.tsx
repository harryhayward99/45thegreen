"use client";

import Image from "next/image";
import Link from "next/link";
import { SiteLogo } from "@/components/SiteLogo";
import { nav, site } from "@/content/site";
import {
  LookFonts,
  LookMenuButton,
  LookMobilePanel,
  useLookMenu,
} from "./LookShell";

/** 5 — Archivo panel: bold condensed brand column, photo field */
export function Look5ArchivoPanel({ fontClass }: { fontClass: string }) {
  const { open, setOpen } = useLookMenu();

  return (
    <LookFonts className={fontClass}>
      <header className="fixed inset-x-0 top-0 z-50 bg-[#f3faf5]/92 backdrop-blur-xl">
        <div className="mx-auto flex w-[min(1200px,calc(100%-1.25rem))] items-center justify-between gap-4 border-b border-forest/15 py-3">
          <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
            <SiteLogo size={36} priority />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-forest">
              Dental Practice
            </span>
          </Link>
          <nav className="hidden items-center gap-5 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-ink/70 transition hover:text-forest"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-2 lg:flex">
            <a
              href={site.phoneHref}
              className="text-sm font-bold text-forest-deep"
            >
              {site.phone}
            </a>
            <Link
              href="/contact"
              className="inline-flex h-9 items-center rounded-full bg-forest px-4 text-sm font-bold text-white"
            >
              Contact
            </Link>
          </div>
          <LookMenuButton open={open} onClick={() => setOpen((v) => !v)} className="text-ink" />
        </div>
        <LookMobilePanel
          open={open}
          onClose={() => setOpen(false)}
          className="px-4 py-3 text-ink"
        />
      </header>

      <section className="relative min-h-[100svh] overflow-hidden bg-forest-deep">
        <div className="absolute inset-0 md:left-[32%]">
          <Image
            src="/images/hero.jpg"
            alt="45 The Green Dental Practice exterior in Banbury"
            fill
            priority
            className="object-cover object-[45%_50%]"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/15 md:bg-transparent" />
        </div>

        <div className="absolute inset-y-0 left-0 z-10 flex w-full flex-col justify-end bg-forest px-5 pb-14 pt-28 md:w-[38%] md:justify-center md:px-10 lg:px-12">
          <p
            className="text-[clamp(3.5rem,10vw,6rem)] font-extrabold uppercase leading-[0.88] tracking-tight text-white"
            style={{ fontFamily: "var(--look-display), sans-serif" }}
          >
            45
            <br />
            The
            <br />
            Green
          </p>
          <h1 className="mt-6 text-lg font-semibold text-[#c7e4d2] sm:text-xl">
            Feel confident about your smile
          </h1>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/70">
            Private dentist in Banbury. Trusted here for over 100 years.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={site.phoneHref}
              className="inline-flex h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-bold text-forest-deep"
            >
              Call {site.phone}
            </a>
            <Link
              href="/contact"
              className="inline-flex h-11 items-center justify-center rounded-full border border-white/35 px-5 text-sm font-bold text-white"
            >
              Request a callback
            </Link>
          </div>
        </div>
      </section>
    </LookFonts>
  );
}
