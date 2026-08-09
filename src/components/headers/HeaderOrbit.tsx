"use client";

import Link from "next/link";
import { SiteLogo } from "@/components/SiteLogo";
import { nav, site } from "@/content/site";
import { HeaderMenuButton } from "./HeaderMenuButton";
import { useHeaderChrome } from "./useHeaderChrome";

/** Orbit header — translucent full bar, straight nav, matched CTAs */
export function HeaderOrbit() {
  const { open, setOpen, scrolled } = useHeaderChrome();

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <div
        className={`relative mx-auto max-w-6xl overflow-hidden border transition-all duration-300 ${
          open ? "rounded-[2rem]" : "rounded-full"
        } ${
          scrolled || open
            ? "border-white/50 bg-[color-mix(in_srgb,var(--surface)_78%,transparent)] shadow-[0_14px_40px_rgba(22,38,28,0.12)] backdrop-blur-xl"
            : "border-white/40 bg-[color-mix(in_srgb,var(--surface)_62%,transparent)] shadow-[0_10px_32px_rgba(22,38,28,0.08)] backdrop-blur-lg"
        }`}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-[42%] bg-[radial-gradient(ellipse_90%_140%_at_0%_50%,rgba(159,217,176,0.72)_0%,rgba(159,217,176,0.38)_42%,transparent_78%)]"
        />
        <div className="relative z-10 flex items-center justify-between gap-3 py-1.5 pl-2 pr-3 sm:pl-2.5 sm:pr-4">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2.5"
            onClick={() => setOpen(false)}
          >
            <SiteLogo size={38} priority />
            <span className="hidden min-w-0 sm:block">
              <span className="block font-display text-base leading-none tracking-tight text-ink sm:text-lg">
                45 The Green
              </span>
              <span className="mt-0.5 block text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-forest">
                Dental
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-sm font-medium text-muted transition hover:text-forest-deep"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-mint opacity-0 transition group-hover:opacity-100" />
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden h-9 items-center gap-2 lg:flex">
            <a
              href={site.phoneHref}
              className="box-border inline-flex h-full items-center justify-center rounded-full border border-line bg-white/70 px-3.5 text-sm font-semibold leading-none text-forest-deep transition hover:border-forest hover:bg-white"
            >
              {site.phone}
            </a>
            <Link
              href="/contact"
              className="box-border inline-flex h-full items-center justify-center rounded-full border border-forest bg-forest px-4 text-sm font-semibold leading-none text-white transition hover:border-forest-deep hover:bg-forest-deep hover:text-white"
            >
              Contact
            </Link>
          </div>

          <HeaderMenuButton
            open={open}
            onClick={() => setOpen((v) => !v)}
            className="!h-9 !w-9"
          />
        </div>

        {open ? (
          <div className="border-t border-line/80 px-3 pb-3 pt-2 sm:px-4 lg:hidden">
            <div className="flex flex-col gap-1">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-full px-3 py-3 text-base font-medium text-ink hover:bg-white/70"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-1 inline-flex h-11 items-center justify-center rounded-full bg-forest px-5 text-sm font-semibold text-white hover:text-white"
              >
                Contact
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
