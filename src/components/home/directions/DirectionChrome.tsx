"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { SiteLogo } from "@/components/SiteLogo";
import {
  LookMenuButton,
  LookMobilePanel,
  useLookMenu,
} from "@/components/looks/LookShell";
import { treatmentCategories } from "@/content/services";
import { nav, site } from "@/content/site";

export function useDirectionMenu() {
  return useLookMenu();
}

export function DirectionMark({
  priority = false,
  size = 40,
  className = "",
}: {
  priority?: boolean;
  size?: number;
  className?: string;
}) {
  return <SiteLogo size={size} priority={priority} className={`relative z-10 ${className}`} />;
}

export function DirectionLinks({
  className,
  onClick,
}: {
  className: string;
  onClick?: () => void;
}) {
  return (
    <nav className={className} aria-label="Pages">
      {nav.map((item) => (
        <Link key={item.href} href={item.href} onClick={onClick} className="whitespace-nowrap">
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export function DirectionMenu({
  open,
  onToggle,
  onClose,
  buttonClassName,
}: {
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  buttonClassName?: string;
}) {
  return (
    <>
      <LookMenuButton open={open} onClick={onToggle} className={buttonClassName} />
      <div className="fixed inset-x-4 top-24 z-50">
        <LookMobilePanel open={open} onClose={onClose} className="rounded-2xl bg-white p-4 text-ink shadow-xl" />
      </div>
    </>
  );
}

export function TreatmentRow({
  className,
  linkClassName,
}: {
  className: string;
  linkClassName: string;
}) {
  return (
    <nav className={className} aria-label="Treatments">
      {treatmentCategories.map((item, index) => (
        <Link key={item.id} href={item.href} className={linkClassName}>
          <span className="text-xs font-semibold tracking-[0.14em] text-forest">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span>{item.shortTitle}</span>
        </Link>
      ))}
    </nav>
  );
}

export function CallLink({
  className,
  children,
}: {
  className: string;
  children?: ReactNode;
}) {
  return (
    <a href={site.phoneHref} className={className}>
      {children ?? `Call ${site.phone}`}
    </a>
  );
}

export function ContactLink({ className }: { className: string }) {
  return (
    <Link href="/contact" className={className}>
      Contact form
    </Link>
  );
}

export const practiceLine =
  "Fully private dentistry in Banbury — trusted on The Green for over 100 years. New patients welcome.";
