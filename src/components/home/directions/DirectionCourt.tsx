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

/** Offset on a warm ground, with one quiet curve and the photograph left clear. */
export function DirectionCourt() {
  const { open, setOpen } = useDirectionMenu();

  return (
    <div className="bg-[#f4f1ea] pb-28 text-ink">
      <header className="relative z-40 bg-[#f4f1ea]">
        <div className="mx-auto flex w-[min(1200px,calc(100%-2rem))] items-center justify-between gap-4 py-5">
          <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <DirectionMark priority size={44} />
            <span className="font-display text-lg font-bold leading-none tracking-tight">45 The Green</span>
          </Link>
          <DirectionLinks className="hidden items-center gap-6 text-sm font-medium lg:flex" />
          <div className="relative flex items-center gap-3">
            <ContactLink className="hidden text-sm font-semibold sm:inline-flex" />
            <CallLink className="inline-flex h-11 items-center rounded-full bg-[#123526] px-5 text-sm font-semibold text-white">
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

      <section className="relative mx-auto w-[min(1200px,calc(100%-2.5rem))]">
        <figure className="relative min-h-[52vh] overflow-hidden rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-[4.5rem] md:min-h-[64vh]">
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
        <div className="relative z-10 -mt-28 max-w-xl rounded-2xl bg-white/95 p-7 backdrop-blur sm:p-9 md:-mt-36 md:ml-8">
          <h1 className="font-display text-[clamp(2.3rem,4.2vw,3.6rem)] font-bold leading-[1.02] tracking-tight">
            Feel confident about your smile.
          </h1>
          <p className="mt-4 text-lg text-forest-deep">Private care that puts you at ease</p>
          <p className="mt-3 max-w-md leading-relaxed text-muted">{practiceLine}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CallLink className="inline-flex h-12 items-center justify-center rounded-full bg-forest px-6 text-sm font-semibold text-white">
              Call {site.phone}
            </CallLink>
            <ContactLink className="inline-flex h-12 items-center justify-center rounded-full bg-[#e8f3eb] px-6 text-sm font-semibold text-forest-deep" />
          </div>
        </div>
      </section>

      <section className="mx-auto w-[min(1200px,calc(100%-2rem))] py-20">
        <h2 className="font-display text-3xl font-bold tracking-tight">Treatments</h2>
        <nav className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-label="Treatments">
          {treatmentCategories.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="flex min-h-28 items-end rounded-2xl bg-white px-6 py-5 font-display text-2xl font-bold tracking-tight hover:bg-[#e8f3eb]"
            >
              {item.shortTitle}
            </Link>
          ))}
        </nav>
      </section>

      <section className="mx-auto flex w-[min(1200px,calc(100%-2rem))] flex-col justify-between gap-6 rounded-[1.75rem] bg-[#123526] px-8 py-10 text-white md:flex-row md:items-end">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight">Visit</h2>
          <p className="mt-3 max-w-md text-white/75">{site.addressDisplay}</p>
        </div>
        <CallLink className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-[#123526]">
          Call {site.phone}
        </CallLink>
      </section>
    </div>
  );
}
