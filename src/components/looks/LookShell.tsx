"use client";

import {
  useEffect,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import Link from "next/link";
import { nav, site } from "@/content/site";

export function useLookMenu() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  return { open, setOpen };
}

export function LookMenuButton({
  open,
  onClick,
  className = "",
}: {
  open: boolean;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-label={open ? "Close menu" : "Open menu"}
      onClick={onClick}
      className={`inline-flex h-10 w-10 items-center justify-center lg:hidden ${className}`}
    >
      <span className="sr-only">Menu</span>
      <div className="flex w-5 flex-col gap-1.5">
        <span
          className={`h-0.5 rounded-full bg-current transition ${open ? "translate-y-2 rotate-45" : ""}`}
        />
        <span
          className={`h-0.5 rounded-full bg-current transition ${open ? "opacity-0" : ""}`}
        />
        <span
          className={`h-0.5 rounded-full bg-current transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
        />
      </div>
    </button>
  );
}

export function LookMobilePanel({
  open,
  onClose,
  className = "",
  ctaLabel = "Contact",
}: {
  open: boolean;
  onClose: () => void;
  className?: string;
  ctaLabel?: string;
}) {
  if (!open) return null;
  return (
    <div className={`lg:hidden ${className}`}>
      {nav.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={onClose}
          className="block px-1 py-3 text-base font-medium"
        >
          {item.label}
        </Link>
      ))}
      <a href={site.phoneHref} className="block px-1 py-3 font-semibold">
        {site.phone}
      </a>
      <Link
        href="/contact"
        onClick={onClose}
        className="mt-2 inline-flex h-11 w-full items-center justify-center rounded-full bg-forest text-sm font-semibold text-white"
      >
        {ctaLabel}
      </Link>
    </div>
  );
}

export function LookFonts({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const style = {
    fontFamily: "var(--look-sans), system-ui, sans-serif",
    "--font-display": "var(--look-display)",
  } as CSSProperties;

  return (
    <div className={className} style={style}>
      {children}
    </div>
  );
}
