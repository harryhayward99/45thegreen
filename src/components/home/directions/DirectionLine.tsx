"use client";

import Image from "next/image";
import Link from "next/link";
import { treatmentCategories } from "@/content/services";
import { site } from "@/content/site";
import {
  CallLink,
  ContactLink,
  DirectionLinks,
  DirectionMark,
  DirectionMenu,
  practiceLine,
  useDirectionMenu,
} from "./DirectionChrome";

/** Offset with a ruled header and a card that meets the photograph on a straight edge. */
export function DirectionLine() {
  const { open, setOpen } = useDirectionMenu();

  return (
    <div className="bg-white pb-28 text-ink">
      <header className="relative z-40">
        <div className="mx-auto flex w-[min(1160px,calc(100%-2rem))] items-center justify-between gap-4 border-b border-black/10 py-5">
          <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <DirectionMark priority size={40} />
            <span className="text-sm font-semibold tracking-[0.14em] uppercase">45 The Green</span>
          </Link>
          <DirectionLinks className="hidden items-center gap-8 text-[13px] font-medium uppercase tracking-[0.12em] text-ink/70 lg:flex" />
          <div className="relative flex items-center gap-2">
            <CallLink className="inline-flex h-11 items-center border border-[#123526] px-5 text-sm font-semibold">
              {site.phone}
            </CallLink>
            <DirectionMenu
              open={open}
              onToggle={() => setOpen((value) => !value)}
              onClose={() => setOpen(false)}
            />
          </div>
        </div>
      </header>

      <section className="relative mx-auto w-[min(1160px,calc(100%-2rem))] pt-8">
        <figure className="relative min-h-[50vh] overflow-hidden md:min-h-[62vh]">
          <Image
            src="/images/hero.jpg"
            alt="45 The Green Dental Practice exterior in Banbury"
            fill
            priority
            quality={95}
            className="object-cover object-[50%_40%]"
            sizes="100vw"
          />
        </figure>
        <div className="relative z-10 -mt-28 grid max-w-xl border border-black/10 bg-white md:-mt-36 md:ml-12">
          <span aria-hidden className="h-1 bg-forest" />
          <div className="p-7 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-forest">Banbury</p>
            <h1 className="mt-3 font-display text-[clamp(2.15rem,3.8vw,3.35rem)] font-bold leading-[1.05] tracking-tight">
              Feel confident about your smile.
            </h1>
            <p className="mt-4 leading-relaxed text-muted">{practiceLine}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <CallLink className="inline-flex h-12 items-center justify-center bg-[#123526] px-6 text-sm font-semibold text-white">
                Call {site.phone}
              </CallLink>
              <ContactLink className="inline-flex h-12 items-center justify-center px-2 text-sm font-semibold underline decoration-forest/40 underline-offset-4" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-[min(1160px,calc(100%-2rem))] py-20">
        <div className="flex items-end justify-between gap-6 border-b border-black/10 pb-4">
          <h2 className="font-display text-3xl font-bold tracking-tight">Treatments</h2>
          <Link href="/treatments" className="text-sm font-semibold text-forest">
            All treatments
          </Link>
        </div>
        <nav className="grid sm:grid-cols-2 lg:grid-cols-5" aria-label="Treatments">
          {treatmentCategories.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="border-b border-black/10 py-8 pr-4 text-lg font-medium tracking-tight hover:text-forest lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              {item.shortTitle}
            </Link>
          ))}
        </nav>
      </section>

      <section className="mx-auto flex w-[min(1160px,calc(100%-2rem))] flex-col justify-between gap-6 border-t border-black/10 py-12 md:flex-row md:items-end">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight">Visit</h2>
          <p className="mt-3 max-w-md text-muted">{site.addressDisplay}</p>
        </div>
        <CallLink className="inline-flex h-12 items-center justify-center bg-forest px-6 text-sm font-semibold text-white">
          Call {site.phone}
        </CallLink>
      </section>
    </div>
  );
}
