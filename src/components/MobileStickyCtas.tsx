"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  MENU_ITEM_BASE_DELAY,
  MENU_ITEM_STAGGER,
  useHeaderChromeOptional,
} from "@/components/headers/useHeaderChrome";
import { nav, site } from "@/content/site";

/** Phone-only persistent Call + Contact bar */
export function MobileStickyCtas() {
  const pathname = usePathname();
  const chrome = useHeaderChromeOptional();
  const open = chrome?.open ?? false;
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

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] md:hidden">
      <div
        className={`px-[22px] pt-[14px] transition-[colors,padding] duration-300 ${
          open
            ? "border-t border-transparent bg-transparent pb-[max(calc(0.9rem+12px),calc(env(safe-area-inset-bottom)+12px))]"
            : scrolled
              ? "border-t border-[#c8e6d0]/35 bg-[#c8e6d0]/55 pb-[max(14px,env(safe-area-inset-bottom))] backdrop-blur-xl"
              : "border-t border-transparent bg-transparent pb-[max(calc(0.9rem+12px),calc(env(safe-area-inset-bottom)+12px))]"
        }`}
        role="navigation"
        aria-label="Quick contact"
      >
        <div className="grid grid-cols-2 gap-2">
          <motion.a
            key={open ? "phone-open" : "phone"}
            href={site.phoneHref}
            initial={open ? { opacity: 0, y: -18 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.38,
              delay: open ? phoneDelay : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-ui inline-flex h-11 items-center justify-center rounded-full bg-white px-3 text-sm font-bold text-forest-deep ring-1 ring-line"
          >
            {site.phone}
          </motion.a>
          <motion.div
            key={open ? "enquire-open" : "enquire"}
            initial={open ? { opacity: 0, y: -18 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.38,
              delay: open ? enquireDelay : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Link
              href="/contact"
              data-enquire-now
              className="font-ui inline-flex h-11 w-full items-center justify-center rounded-full bg-gold px-3 text-sm font-bold text-white hover:bg-gold-hover"
            >
              Enquire Now
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
