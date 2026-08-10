"use client";

import Link from "next/link";
import { SiteLogo } from "@/components/SiteLogo";
import { nav, site } from "@/content/site";
import { HeaderMenuButton } from "./HeaderMenuButton";
import { useHeaderChrome } from "./useHeaderChrome";

/** Floating pill chrome — logo aligned with hero left text column */
export function HeaderLift() {
  const { open, setOpen } = useHeaderChrome();

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="flex w-full items-center pt-4 sm:pt-5">
        <div className="flex w-full items-center justify-between gap-3 px-5 sm:px-8 lg:max-w-[42%] lg:flex-none lg:px-12">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2.5 rounded-full bg-white/85 py-1.5 pl-1.5 pr-3.5 shadow-[0_10px_30px_rgba(22,38,28,0.1)] backdrop-blur-md ring-1 ring-white/60"
            onClick={() => setOpen(false)}
          >
            <SiteLogo size={34} priority />
            <span className="font-display text-base font-bold tracking-tight text-ink sm:text-lg lg:text-xl">
              <span className="sm:hidden">45 The Green</span>
              <span className="hidden sm:inline">45 The Green Dental Practice</span>
            </span>
          </Link>

          <HeaderMenuButton
            open={open}
            onClick={() => setOpen((v) => !v)}
            className="!h-10 !w-10 shrink-0 rounded-full bg-white/85 shadow-sm ring-1 ring-white/60 lg:hidden"
          />
        </div>

        <div className="hidden flex-1 items-center justify-end px-5 sm:px-8 md:px-10 lg:flex lg:px-12">
          <div className="flex items-center gap-1 rounded-full bg-white/85 p-1.5 shadow-[0_10px_30px_rgba(22,38,28,0.1)] backdrop-blur-md ring-1 ring-white/60">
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
