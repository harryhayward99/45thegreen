"use client";

import Link from "next/link";
import { SiteLogo } from "@/components/SiteLogo";
import { nav, site } from "@/content/site";
import { HeaderMenuButton } from "./HeaderMenuButton";
import { useHeaderChrome } from "./useHeaderChrome";

/** 5 — Utility strip + sharp modern main bar */
export function HeaderUtility() {
  const { open, setOpen, scrolled } = useHeaderChrome();

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="bg-forest text-[#e7f6ec]">
        <div className="container-page flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-1.5 text-[0.72rem] font-medium tracking-wide">
          <p className="text-[#c7e4d2]">Private dentist in Banbury</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a href={site.phoneHref} className="transition hover:text-white">
              {site.phone}
            </a>
            <a
              href={site.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              @{site.instagram}
            </a>
          </div>
        </div>
      </div>

      <div
        className={`border-b transition-all duration-300 ${
          scrolled || open
            ? "border-line bg-white/95 shadow-[0_10px_30px_rgba(22,38,28,0.06)] backdrop-blur-xl"
            : "border-line/60 bg-white/85 backdrop-blur-md"
        }`}
      >
        <div className="container-page flex items-center justify-between gap-4 py-2.5">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2.5"
            onClick={() => setOpen(false)}
          >
            <SiteLogo size={44} priority />
            <span className="font-display text-lg leading-none tracking-tight text-ink sm:text-xl">
              45 The Green
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-2 text-sm font-medium text-muted transition hover:text-forest-deep"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Link
              href="/contact"
              className="inline-flex min-h-10 items-center rounded-xl bg-forest px-4 text-sm font-semibold text-white transition hover:bg-forest-deep"
            >
              Contact
            </Link>
          </div>

          <HeaderMenuButton open={open} onClick={() => setOpen((v) => !v)} />
        </div>
      </div>

      {open ? (
        <div className="border-b border-line bg-white px-4 py-4 lg:hidden">
          <div className="container-page flex flex-col gap-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-medium text-ink hover:bg-bg"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex min-h-11 items-center justify-center rounded-xl bg-forest px-4 text-sm font-semibold text-white"
            >
              Contact
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
