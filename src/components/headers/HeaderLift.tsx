"use client";

import Link from "next/link";
import { SiteLogo } from "@/components/SiteLogo";
import { nav, site } from "@/content/site";
import { useHeaderChrome } from "./useHeaderChrome";

/** Floating pill chrome — connected logo + menu on phone */
export function HeaderLift() {
  const { open, setOpen, scrolled } = useHeaderChrome();

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Mint frosted wash into status-bar safe area — mobile only, on scroll */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 top-0 lg:hidden transition-colors duration-300 ${
          scrolled
            ? "h-[calc(env(safe-area-inset-top)+1rem+30px)] sm:h-[calc(env(safe-area-inset-top)+1.25rem+30px)] border-b border-[#c8e6d0]/35 bg-[#c8e6d0]/55 backdrop-blur-xl"
            : "h-[calc(env(safe-area-inset-top)+1rem+30px)] sm:h-[calc(env(safe-area-inset-top)+1.25rem+30px)] border-b border-transparent bg-transparent"
        }`}
      />
      <div className="relative flex w-full items-center justify-between gap-3 px-5 pt-[calc(1rem+env(safe-area-inset-top))] sm:px-8 sm:pt-[calc(1.25rem+env(safe-area-inset-top))] lg:px-12">
        {/* Phone / tablet: one linked bar */}
        <div className="flex w-full items-center justify-between gap-2 rounded-full bg-white/90 p-2 shadow-[0_10px_30px_rgba(22,38,28,0.16)] backdrop-blur-md ring-1 ring-white/70 lg:hidden">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2.5 rounded-full"
            onClick={() => setOpen(false)}
          >
            <SiteLogo mark size={44} priority className="h-11 w-11" />
            <span className="min-w-0 leading-tight pr-1">
              <span className="block font-display text-[0.95rem] font-extrabold tracking-tight text-ink sm:text-base">
                Dental Practice
              </span>
              <span className="block text-[0.68rem] font-medium tracking-wide text-muted sm:text-xs">
                Banbury
              </span>
            </span>
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white ring-1 ring-line lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <span className="flex w-4 flex-col gap-1" aria-hidden>
              <span
                className={`h-0.5 rounded-full bg-forest-deep transition ${open ? "translate-y-[5px] rotate-45" : ""}`}
              />
              <span
                className={`h-0.5 rounded-full bg-forest-deep transition ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`h-0.5 rounded-full bg-forest-deep transition ${open ? "-translate-y-[5px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>

        {/* Desktop: logo left, nav right */}
        <Link
          href="/"
          className="hidden min-w-0 items-center gap-2.5 rounded-full bg-white/90 py-1.5 pl-1.5 pr-3.5 shadow-[0_10px_30px_rgba(22,38,28,0.16)] backdrop-blur-md ring-1 ring-white/70 lg:flex"
          onClick={() => setOpen(false)}
        >
          <SiteLogo size={34} priority />
          <span className="font-display text-xl font-bold tracking-tight text-ink">
            45 The Green Dental Practice
          </span>
        </Link>

        <div className="hidden items-center lg:flex">
          <div className="flex items-center gap-1 rounded-full bg-white/90 p-1.5 shadow-[0_10px_30px_rgba(22,38,28,0.16)] backdrop-blur-md ring-1 ring-white/70">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-2 text-sm font-semibold text-muted transition hover:bg-[#eef6f0] hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="ml-1 inline-flex h-9 items-center rounded-full bg-forest px-4 text-sm font-bold text-[#f4fff7] hover:bg-forest-deep hover:text-[#f4fff7]"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>

      {open ? (
        <div className="mx-5 mt-2 max-h-[min(70vh,calc(100dvh-5rem))] overflow-y-auto rounded-3xl bg-white/95 px-4 py-3 text-ink shadow-lg backdrop-blur-xl ring-1 ring-line sm:mx-8 md:mx-10 lg:mx-12 lg:hidden">
          <div className="flex flex-col gap-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-3 py-3 text-base font-semibold hover:bg-[#eef6f0]"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={site.phoneHref}
              className="rounded-2xl px-3 py-3 text-base font-bold text-forest"
            >
              Call {site.phone}
            </a>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex h-11 items-center justify-center rounded-full bg-forest text-sm font-bold text-[#f4fff7] hover:text-[#f4fff7]"
            >
              Contact
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
