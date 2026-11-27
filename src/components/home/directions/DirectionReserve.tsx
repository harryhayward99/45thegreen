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

/** Offset, calmed: soft card over the photograph, plain header, no hard shadows. */
export function DirectionReserve() {
  const { open, setOpen } = useDirectionMenu();

  return (
    <div className="bg-[#f7f6f3] pb-28 text-ink">
      <header className="relative z-40 border-b border-black/8 bg-white">
        <div className="mx-auto flex w-[min(1180px,calc(100%-2rem))] items-center justify-between gap-4 py-4">
          <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <DirectionMark priority size={42} />
            <span className="font-display text-base font-bold leading-tight tracking-tight">
              45 The Green
              <span className="block text-xs font-medium text-muted">Dental practice · Banbury</span>
            </span>
          </Link>
          <DirectionLinks className="hidden items-center gap-7 text-sm font-medium text-ink/80 lg:flex" />
          <div className="relative flex items-center gap-2">
            <CallLink className="inline-flex h-11 items-center rounded-full bg-forest px-5 text-sm font-semibold text-white">
              Call {site.phone}
            </CallLink>
            <DirectionMenu
              open={open}
              onToggle={() => setOpen((value) => !value)}
              onClose={() => setOpen(false)}
            />
          </div>
        </div>
      </header>

      <section className="relative mx-auto w-[min(1180px,calc(100%-2.5rem))] pt-8 pb-6">
        <figure className="relative min-h-[50vh] overflow-hidden rounded-2xl md:min-h-[62vh]">
          <Image
            src="/images/hero.jpg"
            alt="45 The Green Dental Practice exterior in Banbury"
            fill
            priority
            quality={95}
            className="object-cover object-[50%_42%]"
            sizes="100vw"
          />
        </figure>
        <div className="relative z-10 -mt-28 max-w-lg rounded-2xl bg-white p-7 shadow-[0_18px_50px_rgba(22,38,28,0.12)] sm:p-9 md:-mt-36 md:ml-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-forest">Private dentist · Banbury</p>
          <h1 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.5rem)] font-bold leading-[1.02] tracking-tight">
            Feel confident about your smile.
          </h1>
          <p className="mt-4 text-lg font-medium text-forest-deep">Private care that puts you at ease</p>
          <p className="mt-3 leading-relaxed text-muted">{practiceLine}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <CallLink className="inline-flex h-12 items-center justify-center rounded-full bg-forest px-6 text-sm font-semibold text-white">
              Call {site.phone}
            </CallLink>
            <ContactLink className="inline-flex h-12 items-center justify-center rounded-full border border-black/15 px-6 text-sm font-semibold" />
          </div>
        </div>
      </section>

      <section className="mx-auto w-[min(1180px,calc(100%-2rem))] py-16">
        <h2 className="font-display text-3xl font-bold tracking-tight">Treatments</h2>
        <nav className="mt-6 divide-y divide-black/10 border-y border-black/10" aria-label="Treatments">
          {treatmentCategories.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="flex items-center justify-between gap-6 py-5 text-lg font-medium tracking-tight hover:text-forest"
            >
              {item.shortTitle}
              <span aria-hidden className="text-sm text-muted">
                View
              </span>
            </Link>
          ))}
        </nav>
      </section>

      <section className="mx-auto mb-6 flex w-[min(1180px,calc(100%-2rem))] flex-col justify-between gap-6 rounded-2xl bg-[#e8f3eb] px-8 py-10 md:flex-row md:items-end">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight">Visit the practice</h2>
          <p className="mt-3 max-w-md text-muted">{site.addressDisplay}</p>
        </div>
        <CallLink className="inline-flex h-12 items-center justify-center rounded-full bg-forest px-6 text-sm font-semibold text-white">
          Call {site.phone}
        </CallLink>
      </section>
    </div>
  );
}
