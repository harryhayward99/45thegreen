"use client";

import Link from "next/link";
import { SiteLogo } from "@/components/SiteLogo";
import { nav, site } from "@/content/site";
import { HeaderMenuButton } from "./HeaderMenuButton";
import { useHeaderChrome } from "./useHeaderChrome";

/** 1 — Floating island: logo mark + centred glass nav pill */
export function HeaderIsland() {
  const { open, setOpen, scrolled } = useHeaderChrome();

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <div
        className={`mx-auto flex max-w-6xl items-center gap-3 transition-all duration-300 ${
          scrolled ? "translate-y-0" : ""
        }`}
      >
        <Link
          href="/"
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/90 shadow-[0_12px_40px_rgba(22,38,28,0.12)] backdrop-blur-xl ring-1 ring-line"
          onClick={() => setOpen(false)}
        >
          <SiteLogo size={40} priority />
        </Link>

        <div className="hidden min-w-0 flex-1 items-center justify-center lg:flex">
          <nav className="flex items-center gap-0.5 rounded-full bg-white/90 px-2 py-1.5 shadow-[0_12px_40px_rgba(22,38,28,0.1)] backdrop-blur-xl ring-1 ring-line">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-muted transition hover:bg-forest/10 hover:text-forest-deep"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/contact"
            className="btn btn-primary hidden sm:inline-flex !min-h-11 !px-5"
          >
            Contact
          </Link>
          <HeaderMenuButton open={open} onClick={() => setOpen((v) => !v)} />
        </div>
      </div>

      {open ? (
        <div className="mx-auto mt-2 max-w-6xl rounded-3xl bg-white/95 p-4 shadow-[0_20px_50px_rgba(22,38,28,0.14)] ring-1 ring-line backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-3 py-3 text-base font-medium text-ink hover:bg-bg"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={site.phoneHref}
              className="rounded-2xl px-3 py-3 text-base font-semibold text-forest"
            >
              Call {site.phone}
            </a>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="btn btn-primary mt-2 w-full"
            >
              Contact
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
