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

/** 4 — Space dock: geometric Grotesk, header docked into hero top */
export function Look4SpaceDock({ fontClass }: { fontClass: string }) {
  const { open, setOpen } = useLookMenu();

  return (
    <LookFonts className={fontClass}>
      <section className="relative min-h-[100svh] overflow-hidden bg-[#123526]">
        <Image
          src="/images/hero.jpg"
          alt="45 The Green Dental Practice exterior in Banbury"
          fill
          priority
          className="object-cover object-[28%_50%]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,28,20,0.72)_0%,rgba(10,28,20,0.2)_38%,rgba(10,28,20,0.55)_70%,rgba(10,28,20,0.92)_100%)]" />

        <header className="absolute inset-x-0 top-0 z-50">
          <div className="mx-auto w-[min(1120px,calc(100%-1.5rem))] pt-4">
            <div className="flex items-center justify-between gap-3 border border-white/15 bg-white/10 px-3 py-2.5 backdrop-blur-xl sm:px-4">
              <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
                <SiteLogo size={36} priority />
                <span
                  className="text-sm font-semibold uppercase tracking-[0.18em] text-white"
                  style={{ fontFamily: "var(--look-display), sans-serif" }}
                >
                  45 The Green
                </span>
              </Link>
              <nav className="hidden items-center gap-5 lg:flex">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-sm font-medium text-white/75 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="hidden items-center gap-2 lg:flex">
                <a
                  href={site.phoneHref}
                  className="inline-flex h-9 items-center border border-white/30 px-3 text-sm font-semibold text-white"
                >
                  {site.phone}
                </a>
                <Link
                  href="/contact"
                  className="inline-flex h-9 items-center bg-[#9fd9b0] px-4 text-sm font-semibold text-[#0c2218]"
                >
                  Contact
                </Link>
              </div>
              <LookMenuButton open={open} onClick={() => setOpen((v) => !v)} className="text-white" />
            </div>
            <LookMobilePanel
              open={open}
              onClose={() => setOpen(false)}
              className="mt-2 border border-white/15 bg-[#0c2218]/95 px-4 py-3 text-white backdrop-blur-xl"
            />
          </div>
        </header>

        <div className="relative z-10 flex min-h-[100svh] flex-col justify-end pb-14 pt-28">
          <div className="mx-auto w-[min(1120px,calc(100%-1.5rem))]">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9fd9b0]">
              Private dentist · Banbury
            </p>
            <p
              className="mt-3 max-w-2xl text-[clamp(2.8rem,7vw,5.5rem)] font-semibold leading-[0.98] tracking-tight text-white"
              style={{ fontFamily: "var(--look-display), sans-serif" }}
            >
              Feel confident
              <br />
              about your smile
            </p>
            <p
              className="mt-4 text-2xl text-[#d7ecdf] sm:text-3xl"
              style={{ fontFamily: "var(--look-display), sans-serif" }}
            >
              45 The Green
            </p>
            <p className="mt-3 max-w-md text-base text-white/70">
              Trusted in this location for over 100 years. New patients welcome.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={site.phoneHref}
                className="inline-flex h-11 items-center bg-white px-5 text-sm font-semibold text-[#0c2218]"
              >
                Call {site.phone}
              </a>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center border border-white/40 px-5 text-sm font-semibold text-white"
              >
                Request a callback
              </Link>
            </div>
          </div>
        </div>
      </section>
    </LookFonts>
  );
}
