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

/** 2 — Bricolage block: chunky friendly type, soft square chrome */
export function Look2BricolageBlock({ fontClass }: { fontClass: string }) {
  const { open, setOpen } = useLookMenu();

  return (
    <LookFonts className={fontClass}>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-[1.75rem] border border-[#d7e8dc] bg-[#f4faf6]/90 px-3 py-2.5 shadow-[0_12px_40px_rgba(22,38,28,0.08)] backdrop-blur-xl sm:px-4">
          <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
            <SiteLogo size={38} priority />
            <span
              className="hidden text-xl font-bold tracking-tight text-ink sm:block"
              style={{ fontFamily: "var(--look-display), sans-serif" }}
            >
              45 The Green
            </span>
          </Link>
          <nav className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-2xl px-3 py-2 text-sm font-semibold text-muted transition hover:bg-white hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-2 lg:flex">
            <a
              href={site.phoneHref}
              className="inline-flex h-10 items-center rounded-2xl bg-white px-3.5 text-sm font-bold text-forest-deep ring-1 ring-line"
            >
              {site.phone}
            </a>
            <Link
              href="/contact"
              className="inline-flex h-10 items-center rounded-2xl bg-forest px-4 text-sm font-bold text-white"
            >
              Contact
            </Link>
          </div>
          <LookMenuButton open={open} onClick={() => setOpen((v) => !v)} className="text-ink" />
        </div>
        <LookMobilePanel
          open={open}
          onClose={() => setOpen(false)}
          className="mx-auto mt-2 max-w-6xl rounded-[1.75rem] border border-line bg-[#f4faf6] px-4 py-3 text-ink"
        />
      </header>

      <section className="relative min-h-[100svh] overflow-hidden bg-[#e8f3eb]">
        <div className="absolute inset-0 md:left-[38%]">
          <Image
            src="/images/hero.jpg"
            alt="45 The Green Dental Practice exterior in Banbury"
            fill
            priority
            className="object-cover object-[40%_50%]"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-y-0 left-0 w-full bg-[#e8f3eb] md:w-[46%] md:bg-[linear-gradient(90deg,#e8f3eb_78%,transparent)]" />

        <div className="relative z-10 flex min-h-[100svh] items-end md:items-center">
          <div className="mx-auto w-[min(1120px,calc(100%-1.5rem))] pb-16 pt-28 md:pb-10">
            <div className="max-w-md md:max-w-[40%]">
              <p
                className="text-[clamp(3rem,7vw,5.2rem)] font-extrabold leading-[0.95] tracking-tight text-ink"
                style={{ fontFamily: "var(--look-display), sans-serif" }}
              >
                45 The Green
              </p>
              <h1 className="mt-4 text-2xl font-semibold text-forest-deep sm:text-3xl">
                Feel confident about your smile
              </h1>
              <p className="mt-3 text-base leading-relaxed text-muted">
                Private dentist in Banbury. Trusted in this location for over 100
                years.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={site.phoneHref}
                  className="inline-flex h-11 items-center rounded-2xl bg-white px-5 text-sm font-bold text-forest-deep ring-1 ring-line"
                >
                  Call {site.phone}
                </a>
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center rounded-2xl bg-forest px-5 text-sm font-bold text-white"
                >
                  Request a callback
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </LookFonts>
  );
}
