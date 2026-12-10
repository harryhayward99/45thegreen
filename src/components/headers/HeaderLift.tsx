"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  STUDIO_CTA_DELAY,
  studioEase,
  useStudioUnveilStarted,
} from "@/components/home/landing/StudioStageEnter";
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

const desktopNav = nav.filter((item) => item.href !== "/");

const linkForest =
  "inline-flex h-9 items-center px-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-forest transition hover:text-forest-deep lg:px-2.5 lg:text-[0.7rem] lg:tracking-[0.14em] xl:px-3 xl:text-[0.74rem]";
const linkLight =
  "inline-flex h-9 items-center px-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-white/90 transition hover:text-white lg:px-2.5 lg:text-[0.7rem] lg:tracking-[0.14em] xl:px-3 xl:text-[0.74rem]";
const contactGold =
  "font-ui ml-1.5 inline-flex h-9 shrink-0 items-center justify-center rounded-full border border-[#e8d5a8] bg-[#c4a35a] px-3.5 text-[0.75rem] font-bold tracking-wide text-white transition hover:bg-[#d0b06a] lg:ml-2 lg:px-4 lg:text-[0.8rem] xl:ml-3";

function ServicesMenu({
  item,
  onNavigate,
  linkClassName = linkForest,
}: {
  item: NavItem;
  onNavigate?: () => void;
  linkClassName?: string;
}) {
  const children = item.children ?? [];
  return (
    <div className="group relative">
      <Link
        href={item.href}
        className={`${linkClassName} gap-1`}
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

/** Site-wide header: wordmark left · nav + Contact right */
function DesktopNav({
  onDark,
  isCurrent,
  onNavigate,
}: {
  onDark: boolean;
  isCurrent: (href: string) => boolean;
  onNavigate: () => void;
}) {
  const linkClass = onDark ? linkLight : linkForest;

  return (
    <nav
      aria-label="Primary"
      className={`hidden w-full max-w-full items-center justify-between bg-transparent md:flex ${
        onDark ? "h-auto min-h-14" : "h-14"
      }`}
    >
      <Link
        href="/"
        onClick={onNavigate}
        className="shrink-0"
        aria-label="45 The Green Dental Practice home"
      >
        <Image
          src={
            onDark
              ? "/images/logo-wordmark-white.webp"
              : "/images/logo-wordmark-green.webp"
          }
          alt="45 The Green"
          width={1024}
          height={637}
          priority
          className={`w-auto object-contain transition-all duration-300 ${
            onDark ? "h-12 lg:h-16" : "h-11 lg:h-[3.25rem]"
          }`}
        />
      </Link>
      <div className="flex items-center justify-end gap-1.5 md:gap-2 xl:gap-2.5">
        {desktopNav.map((item) => {
          if (item.children) {
            return (
              <ServicesMenu
                key={item.href}
                item={item}
                onNavigate={onNavigate}
                linkClassName={linkClass}
              />
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent(item.href) ? "page" : undefined}
              className={linkClass}
            >
              {item.label}
            </Link>
          );
        })}
        <Link href="/contact" className={contactGold}>
          Contact
        </Link>
      </div>
    </nav>
  );
}

/** Floating pill chrome — connected logo + menu on phone */
export function HeaderLift() {
  const { open, setOpen, scrolled } = useHeaderChrome();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const unveilStarted = useStudioUnveilStarted();
  const [servicesOpen, setServicesOpen] = useState(false);
  /** Home Studio hero is dark — white wordmark + light links until scroll */
  const onDark = pathname === "/" && !scrolled;
  const studioUnveil = pathname === "/";

  const isCurrent = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  const closeMenu = () => {
    setOpen(false);
    setServicesOpen(false);
  };

  /** Phone: white wordmark/menu over Studio hero or open overlay */
  const phoneLight = !scrolled && (pathname === "/" || open);
  const phoneMenuTone = phoneLight ? "text-white" : "text-forest-deep";
  const enterWithUnveil = Boolean(studioUnveil && !reduce);
  const [headerVisible, setHeaderVisible] = useState(!enterWithUnveil);

  useEffect(() => {
    if (!enterWithUnveil) {
      setHeaderVisible(true);
      return;
    }
    if (!unveilStarted) {
      setHeaderVisible(false);
      return;
    }
    const t = window.setTimeout(
      () => setHeaderVisible(true),
      STUDIO_CTA_DELAY * 1000,
    );
    return () => window.clearTimeout(t);
  }, [enterWithUnveil, unveilStarted]);

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-50 ${
        headerVisible ? "" : "pointer-events-none"
      }`}
      initial={enterWithUnveil ? { opacity: 0 } : false}
      animate={{ opacity: headerVisible ? 1 : 0 }}
      transition={
        enterWithUnveil
          ? { type: "tween", duration: 0.55, ease: studioEase }
          : { duration: 0 }
      }
    >
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 md:hidden"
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
                  {[...nav, { label: "Contact", href: "/contact" }].map(
                    (item, index) => {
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
                                      const childCurrent = isCurrent(
                                        child.href,
                                      );
                                      return (
                                        <Link
                                          key={child.href}
                                          href={child.href}
                                          onClick={closeMenu}
                                          aria-current={
                                            childCurrent ? "page" : undefined
                                          }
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
                    },
                  )}
                </div>
              </nav>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Phone: soft mint on scroll. md+: transparent at top so it blends; white bar when scrolled */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 top-0 z-[45] transition-all duration-300 ${
          scrolled && !open
            ? "h-[calc(env(safe-area-inset-top)+2.75rem)] border-b border-[#c8e6d0]/35 bg-[#c8e6d0]/45 backdrop-blur-xl backdrop-saturate-150 sm:h-[calc(env(safe-area-inset-top)+3rem)] md:h-[calc(env(safe-area-inset-top)+1.25rem+3.5rem)] md:border-white/45 md:bg-white/55 md:shadow-[0_10px_30px_rgba(22,38,28,0.08)]"
            : "h-[calc(env(safe-area-inset-top)+2.75rem)] border-b border-transparent bg-transparent sm:h-[calc(env(safe-area-inset-top)+3rem)] md:h-[calc(env(safe-area-inset-top)+1.25rem+3.5rem)]"
        }`}
      />

      <div
        className={`relative z-50 flex w-full gap-3 px-8 transition-all duration-300 md:items-center md:justify-between md:px-10 lg:px-[3.25rem] xl:px-[3.75rem] ${
          /* Phone gutters match Studio copy: frame inset-3 + px-5 */
          scrolled
            ? "items-end justify-center md:items-center md:justify-between"
            : "items-center justify-between"
        } ${
          onDark || (pathname === "/" && !scrolled)
            ? "pt-[calc(1.75rem+env(safe-area-inset-top))] md:pt-[calc(2.1rem+env(safe-area-inset-top))] lg:pt-[calc(2.35rem+env(safe-area-inset-top))]"
            : scrolled
              ? "h-[calc(env(safe-area-inset-top)+2.75rem)] pt-[env(safe-area-inset-top)] sm:h-[calc(env(safe-area-inset-top)+3rem)] md:h-[calc(env(safe-area-inset-top)+1.25rem+3.5rem)]"
              : "pt-[calc(1rem+env(safe-area-inset-top))] sm:pt-[calc(1.25rem+env(safe-area-inset-top))] md:pt-[calc(1.15rem+env(safe-area-inset-top))]"
        }`}
      >
        {/* Phone: desktop wordmark · transparent at top · connected + centred on scroll */}
        <motion.div
          layout
          transition={{
            layout: { duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] },
          }}
          className={`flex items-center md:hidden ${
            scrolled
              ? "translate-y-1/2 gap-3 rounded-full bg-white/90 p-1.5 pl-3 shadow-[0_10px_30px_rgba(22,38,28,0.16)] ring-1 ring-white/70"
              : "w-full justify-between"
          }`}
        >
          <motion.div layout className="min-w-0">
            <Link
              href="/"
              className="flex min-w-0 items-center"
              onClick={closeMenu}
              aria-label="45 The Green Dental Practice home"
            >
              <Image
                src={
                  phoneLight
                    ? "/images/logo-wordmark-white.webp"
                    : "/images/logo-wordmark-green.webp"
                }
                alt="45 The Green"
                width={1024}
                height={637}
                priority
                className={`w-auto object-contain transition-all duration-300 ${
                  scrolled ? "h-9" : "h-11"
                }`}
              />
            </Link>
          </motion.div>

          <motion.button
            layout
            type="button"
            className={`inline-flex h-11 shrink-0 items-center justify-center rounded-full px-4 backdrop-blur-md transition ${
              scrolled
                ? "bg-white/70 ring-1 ring-line"
                : phoneLight
                  ? "bg-black/30 ring-1 ring-white/55"
                  : "bg-white/60 ring-1 ring-forest/35"
            } ${phoneMenuTone}`}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-[1.05rem] w-[3.35rem] overflow-hidden">
              <span
                className={`absolute inset-0 flex items-center justify-center font-display text-[0.95rem] font-normal tracking-tight transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${phoneMenuTone} ${
                  open
                    ? "translate-y-full opacity-0"
                    : "translate-y-0 opacity-100"
                }`}
              >
                Menu
              </span>
              <span
                className={`absolute inset-0 flex items-center justify-center font-display text-[0.95rem] font-normal tracking-tight transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  scrolled ? "text-forest-deep" : phoneMenuTone
                } ${
                  open
                    ? "translate-y-0 opacity-100"
                    : "-translate-y-full opacity-0"
                }`}
              >
                Close
              </span>
            </span>
          </motion.button>
        </motion.div>

        <DesktopNav
          onDark={onDark}
          isCurrent={isCurrent}
          onNavigate={closeMenu}
        />
      </div>
    </motion.header>
  );
}
