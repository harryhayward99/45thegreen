"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { SiteLogo } from "@/components/SiteLogo";
import { nav, site, type NavItem } from "@/content/site";
import { useHeaderChrome } from "./useHeaderChrome";

function ServicesMenu({
  item,
  onNavigate,
}: {
  item: NavItem;
  onNavigate?: () => void;
}) {
  const children = item.children ?? [];
  return (
    <div className="group relative">
      <Link
        href={item.href}
        className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold text-muted transition hover:bg-[#eef6f0] hover:text-ink"
        onClick={onNavigate}
      >
        {item.label}
        <svg
          viewBox="0 0 16 16"
          width="14"
          height="14"
          aria-hidden
          className="opacity-70 transition group-hover:rotate-180"
        >
          <path
            d="M4 6.2 8 10l4-3.8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Link>
      <div className="invisible absolute left-1/2 top-full z-20 min-w-[17rem] -translate-x-1/2 pt-2 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <div className="rounded-2xl border border-line bg-white/95 p-2 shadow-[0_18px_50px_rgba(22,38,28,0.14)] backdrop-blur-xl">
          {children.map((child) => (
            <Link
              key={child.href}
              href={child.href}
              className="block rounded-xl px-3 py-2.5 text-sm font-medium text-ink transition hover:bg-[#eef6f0]"
              onClick={onNavigate}
            >
              {child.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Floating pill chrome — connected logo + menu on phone */
export function HeaderLift() {
  const { open, setOpen, scrolled } = useHeaderChrome();
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeMenu = () => {
    setOpen(false);
    setServicesOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Mint frosted wash into status-bar safe area — mobile only, on scroll */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 top-0 lg:hidden transition-colors duration-300 ${
          scrolled
            ? "h-[calc(env(safe-area-inset-top)+2.75rem)] sm:h-[calc(env(safe-area-inset-top)+3rem)] border-b border-[#c8e6d0]/35 bg-[#c8e6d0]/55 backdrop-blur-xl"
            : "h-[calc(env(safe-area-inset-top)+2.75rem)] sm:h-[calc(env(safe-area-inset-top)+3rem)] border-b border-transparent bg-transparent"
        }`}
      />
      <div className="relative flex w-full items-center justify-center gap-3 px-4 pt-[calc(1rem+env(safe-area-inset-top))] sm:pt-[calc(1.25rem+env(safe-area-inset-top))] lg:justify-between lg:px-12">
        <motion.div
          layout
          transition={{
            layout: { duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] },
          }}
          className={`flex items-center lg:hidden ${
            scrolled
              ? "gap-6 rounded-full bg-white/90 p-1.5 shadow-[0_10px_30px_rgba(22,38,28,0.16)] ring-1 ring-white/70"
              : "w-full justify-between"
          }`}
        >
          <motion.div layout className="min-w-0">
            <Link
              href="/"
              className={`flex min-w-0 items-center rounded-full ${
                scrolled
                  ? ""
                  : "bg-white/90 py-1.5 pl-1.5 pr-[19px] shadow-[0_10px_30px_rgba(22,38,28,0.16)] ring-1 ring-white/70"
              }`}
              onClick={closeMenu}
            >
              <SiteLogo mark size={44} priority className="h-11 w-11" />
              <motion.span
                initial={false}
                animate={
                  scrolled
                    ? { maxWidth: 0, opacity: 0, marginLeft: 0 }
                    : { maxWidth: 150, opacity: 1, marginLeft: 10 }
                }
                transition={{
                  duration: 0.16,
                  delay: scrolled ? 0 : 0.28,
                  ease: "easeOut",
                }}
                className="block overflow-hidden leading-tight"
              >
                <span className="block whitespace-nowrap font-display text-[1.125rem] font-semibold tracking-tight text-ink sm:text-[1.2rem]">
                  Dental Practice
                </span>
                <span className="block whitespace-nowrap font-sans text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-muted sm:text-xs">
                  Banbury
                </span>
              </motion.span>
            </Link>
          </motion.div>

          <motion.button
            layout
            type="button"
            className={`inline-flex shrink-0 items-center justify-center rounded-full ${
              scrolled
                ? "h-11 w-11"
                : "h-14 w-14 bg-white/90 p-1.5 shadow-[0_10px_30px_rgba(22,38,28,0.16)] ring-1 ring-white/70"
            }`}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close" : "Menu"}</span>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white ring-1 ring-line">
              {open ? (
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  aria-hidden
                  className="text-forest-deep"
                >
                  <path
                    d="M6.5 6.5 17.5 17.5M17.5 6.5 6.5 17.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.25"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  aria-hidden
                  className="text-forest-deep"
                >
                  <path
                    d="M5 7.5h14M5 12h14M5 16.5h14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.25"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </span>
          </motion.button>
        </motion.div>

        <Link
          href="/"
          className="hidden min-w-0 items-center gap-2.5 rounded-full bg-white/90 py-1.5 pl-1.5 pr-[19px] shadow-[0_10px_30px_rgba(22,38,28,0.16)] backdrop-blur-md ring-1 ring-white/70 lg:flex"
          onClick={closeMenu}
        >
          <SiteLogo mark size={44} priority className="h-11 w-11" />
          <span className="font-display text-xl font-bold tracking-tight text-ink">
            45 The Green Dental Practice
          </span>
        </Link>

        <div className="hidden items-center lg:flex">
          <div className="flex items-center gap-1 rounded-full bg-white/90 p-1.5 shadow-[0_10px_30px_rgba(22,38,28,0.16)] backdrop-blur-md ring-1 ring-white/70">
            {nav.map((item) =>
              item.children ? (
                <ServicesMenu key={item.href} item={item} />
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-3 py-2 text-sm font-semibold text-muted transition hover:bg-[#eef6f0] hover:text-ink"
                >
                  {item.label}
                </Link>
              ),
            )}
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
        <div className="mx-4 mt-2 max-h-[min(70vh,calc(100dvh-5rem))] overflow-y-auto rounded-3xl bg-white/95 px-4 py-3 text-ink shadow-lg backdrop-blur-xl ring-1 ring-line lg:mx-12 lg:hidden">
          <div className="flex flex-col gap-1">
            {nav.map((item) =>
              item.children ? (
                <div key={item.href} className="flex flex-col">
                  <div className="flex items-center gap-1">
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      className="flex-1 rounded-2xl px-3 py-3 text-base font-semibold hover:bg-[#eef6f0]"
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-label={
                        servicesOpen
                          ? "Hide service pages"
                          : "Show service pages"
                      }
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#eef6f0]"
                      onClick={() => setServicesOpen((v) => !v)}
                    >
                      <svg
                        viewBox="0 0 16 16"
                        width="16"
                        height="16"
                        aria-hidden
                        className={`transition ${servicesOpen ? "rotate-180" : ""}`}
                      >
                        <path
                          d="M4 6.2 8 10l4-3.8"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                  {servicesOpen
                    ? item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={closeMenu}
                          className="rounded-2xl py-2.5 pl-6 pr-3 text-sm font-medium text-muted hover:bg-[#eef6f0] hover:text-ink"
                        >
                          {child.label}
                        </Link>
                      ))
                    : null}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="rounded-2xl px-3 py-3 text-base font-semibold hover:bg-[#eef6f0]"
                >
                  {item.label}
                </Link>
              ),
            )}
            <a
              href={site.phoneHref}
              className="rounded-2xl px-3 py-3 text-base font-bold text-forest"
            >
              Call {site.phone}
            </a>
            <Link
              href="/contact"
              onClick={closeMenu}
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
