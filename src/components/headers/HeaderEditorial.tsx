"use client";

import Link from "next/link";
import { SiteLogo } from "@/components/SiteLogo";
import { nav, site } from "@/content/site";
import { HeaderMenuButton } from "./HeaderMenuButton";
import { useHeaderChrome } from "./useHeaderChrome";

/** 3 — Editorial: oversized wordmark, hairline nav, call as primary */
export function HeaderEditorial() {
  const { open, setOpen, scrolled } = useHeaderChrome();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-line bg-[color-mix(in_srgb,var(--surface)_96%,transparent)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container-page py-3.5">
        <div className="flex items-start justify-between gap-4">
          <Link
            href="/"
            className="group min-w-0"
            onClick={() => setOpen(false)}
          >
            <span className="flex items-center gap-3">
              <SiteLogo size={42} priority />
              <span className="font-display text-[1.7rem] leading-none tracking-tight text-ink sm:text-[2.1rem]">
                45 The Green
              </span>
            </span>
            <span className="mt-1.5 block text-[0.7rem] font-medium tracking-[0.04em] text-muted sm:ml-[54px]">
              Private dentist · Banbury
            </span>
          </Link>

          <div className="hidden flex-col items-end gap-2 lg:flex">
            <nav className="flex flex-wrap items-center justify-end gap-x-5 gap-y-1">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative text-sm font-medium text-muted transition hover:text-ink after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-forest after:transition-all hover:after:w-full"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <a href={site.phoneHref} className="btn btn-primary !min-h-10 !px-5">
              Call {site.phone}
            </a>
          </div>

          <HeaderMenuButton open={open} onClick={() => setOpen((v) => !v)} />
        </div>
      </div>

      {open ? (
        <div className="border-t border-line bg-surface px-4 py-4 lg:hidden">
          <div className="container-page flex flex-col gap-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-3 py-3 text-base font-medium text-ink hover:bg-white"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={site.phoneHref}
              onClick={() => setOpen(false)}
              className="btn btn-primary mt-2 w-full"
            >
              Call {site.phone}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
