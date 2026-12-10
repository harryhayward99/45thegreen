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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] md:hidden">
      <div
        className={`px-3 pt-3 transition-[colors,padding] duration-300 ${
          open
            ? "border-t border-transparent bg-transparent pb-[max(0.75rem,env(safe-area-inset-bottom))]"
            : scrolled
              ? "border-t border-[#c8e6d0]/35 bg-[#c8e6d0]/55 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl"
              : "border-t border-transparent bg-transparent pb-[max(0.75rem,env(safe-area-inset-bottom))]"
        }`}
        role="navigation"
        aria-label="Quick contact"
      >
        <div className="grid grid-cols-2 gap-2">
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
            className="font-ui inline-flex h-11 items-center justify-center rounded-full border border-[#e8d5a8] bg-white px-3 text-sm font-bold text-forest-deep"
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
              className="font-ui inline-flex h-11 w-full items-center justify-center rounded-full border border-[#e8d5a8] bg-gold px-3 text-sm font-bold text-white hover:bg-gold-hover"
            >
              Enquire Now
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
