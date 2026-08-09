"use client";

import Link from "next/link";
import { SiteLogo } from "@/components/SiteLogo";
import { nav, site } from "@/content/site";
import { HeaderMenuButton } from "./HeaderMenuButton";
import { useHeaderChrome } from "./useHeaderChrome";

/** 2 — Solid forest bar: confident, high-contrast */
export function HeaderForestBar() {
  const { open, setOpen, scrolled } = useHeaderChrome();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-forest-deep text-white transition-shadow duration-300 ${
        scrolled ? "shadow-[0_16px_40px_rgba(12,34,24,0.35)]" : ""
      }`}
    >
      <div className="h-1 bg-[linear-gradient(90deg,var(--mint),var(--sage),var(--mint))] opacity-80" />
      <div className="container-page flex items-center justify-between gap-4 py-3">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <SiteLogo size={46} priority />
          <span className="font-display text-xl tracking-tight sm:text-2xl">
            45 The Green
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-sm font-medium text-[#c7e4d2] transition hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={site.phoneHref}
            className="text-sm font-semibold text-[#d7ecdf] transition hover:text-white"
          >
            {site.phone}
          </a>
          <Link href="/contact" className="btn btn-light !min-h-10">
            Contact
          </Link>
        </div>

        <HeaderMenuButton
          open={open}
          onClick={() => setOpen((v) => !v)}
          light
        />
      </div>

      {open ? (
        <div className="border-t border-white/10 bg-forest-deep px-4 py-4 lg:hidden">
          <div className="container-page flex flex-col gap-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-3 py-3 text-base font-medium text-white hover:bg-white/10"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={site.phoneHref}
              className="rounded-2xl px-3 py-3 text-base font-semibold text-[#9fd9b0]"
            >
              Call {site.phone}
            </a>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="btn btn-light mt-2 w-full"
            >
              Contact
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
