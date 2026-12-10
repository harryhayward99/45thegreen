"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { SiteLogo } from "@/components/SiteLogo";
import { nav, site } from "@/content/site";

export function Footer() {
  const pathname = usePathname();
  if (pathname === "/page-directions") return null;

  return (
    <footer className="relative overflow-hidden border-t border-forest/20 bg-[#123526] text-[#e7f6ec]">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(159,217,176,0.28),transparent_68%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(31,107,69,0.55),transparent_70%)]"
      />

      <div className="relative container-page py-14">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <Link href="/" className="inline-flex items-center gap-3">
              <SiteLogo size={52} />
              <span className="font-display text-2xl font-normal tracking-tight sm:text-3xl md:text-4xl">
                45 The Green Dental Practice
              </span>
            </Link>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#c7e4d2]">
              {site.tagline}. Fully private dentistry in Banbury — trusted in
              this location for over 100 years.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={site.phoneHref}
                className="inline-flex h-11 items-center rounded-full border border-[#e8d5a8] bg-[#c4a35a] px-5 text-sm font-bold text-white transition hover:bg-[#d0b06a]"
              >
                {site.phone}
              </a>
              <a
                href={site.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:border-mint hover:bg-mint hover:text-forest-deep"
              >
                <span className="flex items-center justify-center leading-none">
                  <InstagramIcon className="block h-[1.15rem] w-[1.15rem]" />
                </span>
              </a>
            </div>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap gap-2 lg:max-w-md lg:justify-end"
          >
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-sm font-semibold text-[#d7ecdf] transition hover:border-mint/50 hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="rounded-full border border-[#e8d5a8] bg-mint px-3.5 py-2 text-sm font-bold text-forest-deep transition hover:bg-white"
            >
              Contact
            </Link>
          </nav>
        </div>

        <div className="mt-12 grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-mint">
              Visit
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#c7e4d2]">
              {site.address.line1}
              <br />
              {site.address.line2}
              <br />
              {site.address.city}, {site.address.postcode}
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-mint">
              Email
            </p>
            <a
              href={site.emailHref}
              className="mt-3 inline-block text-sm font-semibold text-[#e7f6ec] transition hover:text-mint"
            >
              {site.email}
            </a>
          </div>
          <div className="flex flex-col gap-2 text-sm text-[#c7e4d2] sm:col-span-2 lg:col-span-1 lg:items-end">
            <Link
              href="/privacy-policy"
              className="transition hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/accessibility-statement"
              className="transition hover:text-white"
            >
              Accessibility Statement
            </Link>
            <Link href="/current" className="transition hover:text-white">
              Current homepage
            </Link>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-black/15">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-[#9bbfaa] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. Operated by{" "}
            {site.operator}.
          </p>
          <p className="font-semibold tracking-wide text-[#b7d4be]">
            Private dentist in Banbury · New patients welcome
          </p>
        </div>
      </div>
    </footer>
  );
}
