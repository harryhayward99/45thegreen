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

/** 3 — Instrument lift: elegant serif brand, airy Outfit UI, rising type */
export function Look3InstrumentLift({ fontClass }: { fontClass: string }) {
  const { open, setOpen } = useLookMenu();

  return (
    <LookFonts className={fontClass}>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex w-[min(1120px,calc(100%-1.5rem))] items-center justify-between gap-4 pt-5">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-full bg-white/85 px-3 py-2 shadow-[0_10px_30px_rgba(22,38,28,0.1)] backdrop-blur-md ring-1 ring-white/60"
            onClick={() => setOpen(false)}
          >
            <SiteLogo size={34} priority />
            <span
              className="pr-1 text-xl tracking-tight text-ink"
              style={{ fontFamily: "var(--look-display), serif" }}
            >
              45 The Green
            </span>
          </Link>

          <div className="hidden items-center gap-1 rounded-full bg-white/85 p-1.5 shadow-[0_10px_30px_rgba(22,38,28,0.1)] backdrop-blur-md ring-1 ring-white/60 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-2 text-sm font-medium text-muted transition hover:bg-[#eef6f0] hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="ml-1 inline-flex h-9 items-center rounded-full bg-forest px-4 text-sm font-semibold text-white"
            >
              Contact
            </Link>
          </div>

          <LookMenuButton
            open={open}
            onClick={() => setOpen((v) => !v)}
            className="rounded-full bg-white/85 text-ink shadow-sm ring-1 ring-white/60"
          />
        </div>
        <LookMobilePanel
          open={open}
          onClose={() => setOpen(false)}
          className="mx-3 mt-2 rounded-3xl bg-white/95 px-4 py-3 text-ink shadow-lg backdrop-blur-xl"
        />
      </header>

      <section className="relative min-h-[100svh] overflow-hidden bg-forest-deep">
        <Image
          src="/images/hero.jpg"
          alt="45 The Green Dental Practice exterior in Banbury"
          fill
          priority
          className="object-cover object-[35%_48%] scale-105"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_40%,transparent_0%,rgba(12,34,24,0.25)_55%,rgba(12,34,24,0.78)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[55%] bg-[linear-gradient(180deg,transparent,rgba(12,34,24,0.88))]" />

        <div className="relative z-10 flex min-h-[100svh] items-end">
          <div className="mx-auto w-[min(1120px,calc(100%-1.5rem))] pb-16 pt-28">
            <p
              className="max-w-3xl text-[clamp(3.2rem,9vw,6.8rem)] leading-[0.95] tracking-tight text-white"
              style={{ fontFamily: "var(--look-display), serif" }}
            >
              45 The Green
            </p>
            <h1 className="mt-4 max-w-lg text-xl text-[#e7f6ec] sm:text-2xl">
              Feel confident about your smile
            </h1>
            <p className="mt-3 max-w-md text-base text-[#c7e4d2]">
              Private dentist in Banbury. Trusted in this location for over 100
              years.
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
                className="inline-flex h-11 items-center rounded-full border border-white/40 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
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
