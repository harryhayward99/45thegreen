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

/** 1 — Syne slash: sharp display type, angled mint cut, flush top bar */
export function Look1SyneSlash({ fontClass }: { fontClass: string }) {
  const { open, setOpen } = useLookMenu();

  return (
    <LookFonts className={fontClass}>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/20 bg-[color-mix(in_srgb,#0c2218_55%,transparent)] text-white backdrop-blur-md">
        <div className="mx-auto flex w-[min(1180px,calc(100%-1.5rem))] items-center justify-between gap-4 py-3">
          <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
            <SiteLogo size={36} priority />
            <span
              className="text-lg font-bold tracking-tight"
              style={{ fontFamily: "var(--look-display), sans-serif" }}
            >
              45 The Green
            </span>
          </Link>
          <nav className="hidden items-center gap-6 lg:flex">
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
          <div className="hidden items-center gap-3 lg:flex">
            <a href={site.phoneHref} className="text-sm font-semibold text-[#9fd9b0]">
              {site.phone}
            </a>
            <Link
              href="/contact"
              className="inline-flex h-9 items-center rounded-full bg-white px-4 text-sm font-semibold text-forest-deep"
            >
              Contact
            </Link>
          </div>
          <LookMenuButton open={open} onClick={() => setOpen((v) => !v)} />
        </div>
        <LookMobilePanel
          open={open}
          onClose={() => setOpen(false)}
          className="border-t border-white/15 px-4 py-3 text-white"
        />
      </header>

      <section className="relative min-h-[100svh] overflow-hidden bg-[#0c2218]">
        <Image
          src="/images/hero.jpg"
          alt="45 The Green Dental Practice exterior in Banbury"
          fill
          priority
          className="object-cover object-[25%_50%]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(105deg,#0c2218_0%,#0c2218_34%,rgba(12,34,24,0.55)_52%,transparent_72%)]" />
        <div className="absolute left-[34%] top-0 hidden h-full w-16 -skew-x-12 bg-[linear-gradient(90deg,transparent,rgba(159,217,176,0.35),transparent)] md:block" />

        <div className="relative z-10 flex min-h-[100svh] items-center pt-20">
          <div className="mx-auto w-[min(1180px,calc(100%-1.5rem))] pb-16">
            <p
              className="max-w-xl text-[clamp(3.4rem,8vw,6.5rem)] font-extrabold leading-[0.92] tracking-tight text-white"
              style={{ fontFamily: "var(--look-display), sans-serif" }}
            >
              45 The
              <br />
              Green
            </p>
            <h1 className="mt-5 max-w-md text-xl font-medium text-[#d7ecdf] sm:text-2xl">
              Feel confident about your smile
            </h1>
            <p className="mt-3 max-w-sm text-base text-white/70">
              Private dentist in Banbury. Trusted here for over 100 years.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={site.phoneHref}
                className="inline-flex h-11 items-center rounded-full bg-white px-5 text-sm font-semibold text-forest-deep"
              >
                Call {site.phone}
              </a>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center rounded-full bg-forest px-5 text-sm font-semibold text-white"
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
