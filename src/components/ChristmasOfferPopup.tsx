"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";

const STORAGE_KEY = "45tg-christmas-whitening-2026-dismissed";
const DELAY_MS = 20_000;
const OFFER_START = new Date("2026-11-14T00:00:00");
const OFFER_END = new Date("2027-01-21T23:59:59");

function offerIsLive(now = new Date()) {
  return now >= OFFER_START && now <= OFFER_END;
}

export function ChristmasOfferPopup() {
  const pathname = usePathname();
  const titleId = useId();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (
      pathname === "/header-options" ||
      pathname === "/look-options" ||
      pathname === "/page-directions" ||
      pathname === "/hero-options" ||
      pathname === "/team-options" ||
      pathname === "/treatments-options" ||
      pathname === "/font-options"
    ) {
      return;
    }

    if (!offerIsLive()) return;
    if (typeof window === "undefined") return;
    if (window.sessionStorage.getItem(STORAGE_KEY) === "1") return;

    const timer = window.setTimeout(() => setOpen(true), DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") dismiss();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function dismiss() {
    setOpen(false);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore storage failures */
    }
  }

  if (!mounted || !open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[80] p-[10px]">
      <button
        type="button"
        aria-label="Dismiss offer"
        className="absolute inset-0 bg-[#123526]/55 backdrop-blur-[2px]"
        onClick={dismiss}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 flex h-full w-full flex-col overflow-hidden rounded-[1.25rem] border border-line bg-white shadow-[0_24px_60px_rgba(18,28,22,0.28)]"
      >
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close offer"
          className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink transition hover:border-forest/30 hover:text-forest"
        >
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            aria-hidden
          >
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        <div className="shrink-0 border-b border-line bg-bg-deep/45 px-5 pb-5 pt-6 sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-forest">
            Christmas whitening offer
          </p>
          <h2
            id={titleId}
            className="mt-2 max-w-[20ch] font-display text-3xl leading-[1.08] tracking-tight text-ink sm:text-4xl"
          >
            Fresher. Brighter.{" "}
            <span className="font-lead italic text-ink">Ready for Christmas.</span>
          </h2>
          <p className="mt-3 inline-flex rounded-full bg-forest px-3 py-1 text-xs font-semibold text-[#f4fff7]">
            Valid 14 Nov 2026 – 21 Jan 2027
          </p>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto bg-white px-3 py-3 sm:px-5 sm:py-4">
          <div className="relative mx-auto h-full w-full max-w-5xl overflow-hidden rounded-[1rem] border border-line bg-[#f7f4ef]">
            <Image
              src="/images/offers/christmas-whitening-2026.png"
              alt="Christmas whitening offers: professional WhiteWash whitening £350 and whitening strips £59"
              width={1600}
              height={2000}
              className="h-auto w-full object-contain object-top"
              sizes="100vw"
              priority
            />
          </div>
        </div>

        <div className="shrink-0 border-t border-line bg-white px-5 py-4 sm:px-8">
          <div className="flex flex-col gap-2 sm:flex-row">
            <Link
              href="/contact#form"
              onClick={dismiss}
              className="btn btn-primary w-full sm:flex-1"
            >
              Contact us
            </Link>
            <button
              type="button"
              onClick={dismiss}
              className="btn btn-ghost w-full sm:w-auto"
            >
              Not now
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
