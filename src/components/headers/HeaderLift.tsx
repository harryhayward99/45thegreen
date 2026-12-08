"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SiteLogo } from "@/components/SiteLogo";
import { nav, type NavItem } from "@/content/site";
import {
  MENU_ITEM_BASE_DELAY,
  MENU_ITEM_STAGGER,
  useHeaderChrome,
} from "./useHeaderChrome";

const menuItemMotion = {
  initial: { opacity: 0, y: -18 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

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
        className="inline-flex h-11 items-center gap-1 rounded-full px-4.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[#24352c] transition hover:bg-[#eef6f0] hover:text-ink sm:text-[0.78rem]"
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
              className="font-ui block rounded-xl px-3 py-2.5 text-sm font-medium text-ink transition hover:bg-[#eef6f0]"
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
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);

  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const closeMenu = () => {
    setOpen(false);
    setServicesOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 lg:hidden"
            aria-hidden={!open}
            onClick={closeMenu}
          >
            <motion.div
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="pointer-events-none absolute inset-0 bg-[#123026]" />
              <nav
                aria-label="Mobile"
                className="relative flex h-full flex-col overflow-y-auto px-8 pb-[calc(6.5rem+env(safe-area-inset-bottom))] pt-[calc(6.25rem+env(safe-area-inset-top))]"
              >
                <div className="my-auto flex w-full flex-col items-center">
                  {[...nav, { label: "Contact", href: "/contact" }].map((item, index) => {
                    const delay =
                      MENU_ITEM_BASE_DELAY + index * MENU_ITEM_STAGGER;
                    const transition = {
                      duration: 0.4,
                      delay,
                      ease: [0.22, 1, 0.36, 1] as const,
                    };
                    const current = isCurrent(item.href);
                    const labelClass = `font-display text-[1.65rem] font-normal leading-none tracking-tight transition ${
                      current ? "text-[#d7f0df]" : "text-[#f4fff7]/88"
                    }`;

                    if (item.children) {
                      return (
                        <motion.div
                          key={item.href}
                          className="flex w-full max-w-xs flex-col items-center border-b border-white/15 last:border-b-0"
                          {...menuItemMotion}
                          transition={transition}
                        >
                          <div className="flex items-center justify-center gap-1.5 py-3.5">
                            <Link
                              href={item.href}
                              onClick={closeMenu}
                              aria-current={current ? "page" : undefined}
                              className={labelClass}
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
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#f4fff7]/70 transition hover:bg-white/10 hover:text-white"
                              onClick={() => setServicesOpen((v) => !v)}
                            >
                              <svg
                                viewBox="0 0 16 16"
                                width="14"
                                height="14"
                                aria-hidden
                                className={`transition ${servicesOpen ? "rotate-180" : ""}`}
                              >
                                <path
                                  d="M4 6.2 8 10l4-3.8"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="1.4"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </button>
                          </div>
                          <AnimatePresence initial={false}>
                            {servicesOpen ? (
                              <motion.div
                                key="services"
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{
                                  duration: 0.25,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                className="overflow-hidden"
                              >
                                <div className="flex w-full flex-col items-center pb-3">
                                  {item.children.map((child) => {
                                    const childCurrent = isCurrent(child.href);
                                    return (
                                      <Link
                                        key={child.href}
                                        href={child.href}
                                        onClick={closeMenu}
                                        aria-current={childCurrent ? "page" : undefined}
                                        className={`py-1.5 text-center text-[0.95rem] font-normal transition ${
                                          childCurrent
                                            ? "text-[#d7f0df]"
                                            : "text-[#f4fff7]/65 hover:text-white"
                                        }`}
                                      >
                                        {child.label}
                                      </Link>
                                    );
                                  })}
                                </div>
                              </motion.div>
                            ) : null}
                          </AnimatePresence>
                        </motion.div>
                      );
                    }

                    return (
                      <motion.div
                        key={item.href}
                        className="flex w-full max-w-xs justify-center border-b border-white/15 py-3.5 last:border-b-0"
                        {...menuItemMotion}
                        transition={transition}
                      >
                        <Link
                          href={item.href}
                          onClick={closeMenu}
                          aria-current={current ? "page" : undefined}
                          className={labelClass}
                        >
                          {item.label}
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </nav>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Mint wash from the screen top to the vertical centre of the logo and nav pills */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 top-0 z-[45] transition-colors duration-300 ${
          scrolled && !open
            ? "h-[calc(env(safe-area-inset-top)+2.75rem)] border-b border-[#c8e6d0]/35 bg-[#c8e6d0]/55 backdrop-blur-xl sm:h-[calc(env(safe-area-inset-top)+3rem)] lg:h-[calc(env(safe-area-inset-top)+1.25rem+1.75rem)]"
            : "h-[calc(env(safe-area-inset-top)+2.75rem)] border-b border-transparent bg-transparent sm:h-[calc(env(safe-area-inset-top)+3rem)] lg:h-[calc(env(safe-area-inset-top)+1.25rem+1.75rem)]"
        }`}
      />
      <div className="relative z-50 flex w-full items-center justify-center gap-3 px-4 pt-[calc(1rem+env(safe-area-inset-top))] sm:pt-[calc(1.25rem+env(safe-area-inset-top))] lg:px-12">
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
                <span className="block whitespace-nowrap font-display text-[1.125rem] font-normal tracking-tight text-ink sm:text-[1.2rem]">
                  Dental Practice
                </span>
                <span className="font-ui block whitespace-nowrap text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-muted sm:text-xs">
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
                ? "h-11 px-4 ring-1 ring-line"
                : "h-14 bg-white/90 p-1.5 shadow-[0_10px_30px_rgba(22,38,28,0.16)] ring-1 ring-white/70"
            }`}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`inline-flex h-11 items-center justify-center rounded-full px-4 ${
                scrolled ? "" : "bg-white ring-1 ring-line"
              }`}
            >
              <span className="relative block h-[1.05rem] w-[3.35rem] overflow-hidden">
                <span
                  className={`absolute inset-0 flex items-center justify-center font-display text-[0.95rem] font-normal tracking-tight text-forest-deep transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    open
                      ? "translate-y-full opacity-0"
                      : "translate-y-0 opacity-100"
                  }`}
                >
                  Menu
                </span>
                <span
                  className={`absolute inset-0 flex items-center justify-center font-display text-[0.95rem] font-normal tracking-tight text-forest-deep transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    open
                      ? "translate-y-0 opacity-100"
                      : "-translate-y-full opacity-0"
                  }`}
                >
                  Close
                </span>
              </span>
            </span>
          </motion.button>
        </motion.div>

        <div className="hidden h-14 items-center gap-2.5 rounded-full bg-white p-1.5 shadow-[0_10px_30px_rgba(22,38,28,0.16)] backdrop-blur-md ring-1 ring-[#16261c]/10 lg:flex">
          <Link
            href="/"
            className="flex h-11 min-w-0 items-center gap-2.5 rounded-full pr-10"
            onClick={closeMenu}
          >
            <SiteLogo mark size={44} priority className="h-11 w-11" />
            <span className="flex min-w-0 flex-col items-start justify-center">
              <span className="block whitespace-nowrap font-display text-[1.125rem] font-medium leading-none tracking-tight text-ink">
                Dental Practice
              </span>
              <span className="mt-1 block text-[0.72rem] font-semibold uppercase leading-none tracking-[0.14em] text-muted sm:text-[0.78rem]">
                Banbury
              </span>
            </span>
          </Link>
          {nav.map((item) =>
            item.children ? (
              <ServicesMenu key={item.href} item={item} />
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex h-11 items-center rounded-full px-4.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[#24352c] transition hover:bg-[#eef6f0] hover:text-ink sm:text-[0.78rem]"
              >
                {item.label}
              </Link>
            ),
          )}
          <Link
            href="/contact"
            className="font-ui ml-2 inline-flex h-11 items-center rounded-full bg-forest px-5 text-sm font-bold text-[#f4fff7] hover:bg-forest-deep hover:text-[#f4fff7]"
          >
            Contact
          </Link>
        </div>
      </div>

    </header>
  );
}
