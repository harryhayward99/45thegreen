"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";

/** Phone-only persistent Call + Contact bar */
export function MobileStickyCtas() {
  const pathname = usePathname();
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
    pathname === "/header-options" ||
    pathname === "/look-options" ||
    pathname === "/page-directions" ||
    pathname === "/hero-options" ||
    pathname === "/team-options" ||
    pathname === "/treatments-options"
  ) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 md:hidden">
      <div
        className={`px-3 pt-[14px] transition-[colors,padding] duration-300 ${
          scrolled
            ? "border-t border-[#c8e6d0]/35 bg-[#c8e6d0]/55 pb-[max(14px,env(safe-area-inset-bottom))] backdrop-blur-xl"
            : "border-t border-transparent bg-transparent pb-[max(calc(0.9rem+12px),calc(env(safe-area-inset-bottom)+12px))]"
        }`}
        role="navigation"
        aria-label="Quick contact"
      >
        <div className="grid grid-cols-2 gap-2">
          <a
            href={site.phoneHref}
            className="inline-flex h-11 items-center justify-center rounded-full bg-white px-3 text-sm font-bold text-forest-deep ring-1 ring-line"
          >
            {site.phone}
          </a>
          <Link
            href="/contact"
            className="inline-flex h-11 items-center justify-center rounded-full bg-forest px-3 text-sm font-bold text-[#f4fff7]"
          >
            Enquire Now
          </Link>
        </div>
      </div>
    </div>
  );
}
