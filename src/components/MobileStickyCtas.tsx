"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  MENU_ITEM_BASE_DELAY,
  MENU_ITEM_STAGGER,
  useHeaderChromeOptional,
} from "@/components/headers/useHeaderChrome";
import {
  STUDIO_CTA_DELAY,
  studioEase,
  useStudioUnveilStarted,
} from "@/components/home/landing/StudioStageEnter";
import { nav, site } from "@/content/site";

/** Phone-only persistent Call + Contact bar */
export function MobileStickyCtas() {
  const pathname = usePathname();
  const chrome = useHeaderChromeOptional();
  const open = chrome?.open ?? false;
  const reduce = useReducedMotion();
  const unveilStarted = useStudioUnveilStarted();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const range = 160;
    let frame = 0;
    const readProgress = () => {
      if (reduce) return window.scrollY > 12 ? 1 : 0;
      const raw = Math.min(1, Math.max(0, window.scrollY / range));
      return raw * raw * (3 - 2 * raw);
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        setProgress(readProgress());
      });
    };
    setProgress(readProgress());
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [reduce]);

  if (
    pathname === "/contact" ||
    pathname === "/header-options" ||
    pathname === "/look-options" ||
    pathname === "/page-directions" ||
    pathname === "/hero-options" ||
    pathname === "/team-options" ||
    pathname === "/treatments-options"
  ) {
    return null;
  }

  const phoneDelay = MENU_ITEM_BASE_DELAY + nav.length * MENU_ITEM_STAGGER;
  const enquireDelay = phoneDelay + MENU_ITEM_STAGGER;
  const waitForStudio = pathname === "/" && !open && !reduce;
  const homeReady = !waitForStudio || unveilStarted;
  const homeCtaDelay = waitForStudio ? STUDIO_CTA_DELAY : 0;
  const compact = open ? 1 : progress;
  const glass = open ? 0 : progress;
  const barBackground = open
    ? "#123526"
    : `rgba(${Math.round(18 + (200 - 18) * glass)}, ${Math.round(53 + (230 - 53) * glass)}, ${Math.round(38 + (208 - 38) * glass)}, ${1 - glass * 0.55})`;
  const barBorder = open
    ? "transparent"
    : `rgba(${Math.round(18 + (200 - 18) * glass)}, ${Math.round(53 + (230 - 53) * glass)}, ${Math.round(38 + (208 - 38) * glass)}, ${1 - glass * 0.65})`;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] md:hidden">
      <div
        className="flex items-center px-5"
        style={{
          height: `calc((5.5rem + max(0.75rem, env(safe-area-inset-bottom))) * ${1 - compact} + (3.25rem + max(0.5rem, env(safe-area-inset-bottom))) * ${compact})`,
          paddingTop: `calc(0.5rem * ${compact})`,
          paddingBottom: `calc(max(0.5rem, env(safe-area-inset-bottom)) * ${compact})`,
          borderTop: `1px solid ${barBorder}`,
          backgroundColor: barBackground,
          backdropFilter: `blur(${glass * 24}px) saturate(${1 + glass * 0.5})`,
          WebkitBackdropFilter: `blur(${glass * 24}px) saturate(${1 + glass * 0.5})`,
        }}
        role="navigation"
        aria-label="Quick contact"
      >
        <div className="grid w-full grid-cols-2 gap-2">
          <motion.a
            key={open ? "phone-open" : homeReady ? "phone" : "phone-wait"}
            href={site.phoneHref}
            initial={
              open || waitForStudio ? { opacity: 0, y: 6 } : false
            }
            animate={
              homeReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }
            }
            transition={{
              type: "tween",
              duration: 0.55,
              delay: open ? phoneDelay : homeReady ? homeCtaDelay : 0,
              ease: studioEase,
            }}
            className="font-ui inline-flex h-11 w-full items-center justify-center rounded-full bg-white px-3 text-sm font-bold text-forest-deep ring-1 ring-[#e8ece9]"
          >
            {site.phone}
          </motion.a>
          <motion.div
            key={
              open ? "enquire-open" : homeReady ? "enquire" : "enquire-wait"
            }
            initial={
              open || waitForStudio ? { opacity: 0, y: 6 } : false
            }
            animate={
              homeReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }
            }
            transition={{
              type: "tween",
              duration: 0.55,
              delay: open
                ? enquireDelay
                : homeReady
                  ? homeCtaDelay + 0.05
                  : 0,
              ease: studioEase,
            }}
          >
            <Link
              href="/contact#call"
              data-enquire-now
              className="font-ui inline-flex h-11 w-full items-center justify-center rounded-full bg-gold px-3 text-sm font-bold text-white ring-1 ring-[#e8ece9] hover:bg-gold-hover"
            >
              Enquire Now
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
