"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";

/** Phone-only persistent Call + Contact bar */
export function MobileStickyCtas() {
  const pathname = usePathname();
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
        className="border-t border-white/30 bg-[color-mix(in_srgb,var(--surface)_92%,transparent)] px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-xl"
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
