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

/** The exterior is the whole first screen. Header and actions sit on the sky and the lawn. */
export function DirectionField() {
  const { open, setOpen } = useDirectionMenu();

  return (
    <div className="bg-white pb-28 text-ink">
      <section className="relative min-h-[100svh]">
        <Image
          src="/images/hero.jpg"
          alt="45 The Green Dental Practice exterior in Banbury"
          fill
          priority
          quality={95}
          className="object-cover object-[50%_40%]"
          sizes="100vw"
        />
        <span aria-hidden className="pointer-events-none absolute -left-10 bottom-[18%] h-36 w-36 rotate-12 rounded-[2rem] border-[16px] border-white/90" />
        <span aria-hidden className="pointer-events-none absolute right-0 top-[16%] h-3 w-[36%] rounded-l-full bg-[#123526]/80" />

        <header className="relative z-40 mx-auto flex w-[min(1200px,calc(100%-1.5rem))] items-center justify-between gap-3 pt-5">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-2xl bg-white/90 px-3 py-2 backdrop-blur"
            onClick={() => setOpen(false)}
          >
            <span className="relative grid h-11 w-11 place-items-center">
              <span aria-hidden className="absolute right-0 top-0 h-3 w-3 rounded-sm bg-forest" />
              <span aria-hidden className="absolute bottom-0 left-0 h-3 w-3 rounded-full bg-[#123526]" />
              <DirectionMark priority size={34} />
            </span>
            <span className="font-display text-sm font-extrabold leading-tight">
              45 The Green
              <span className="block text-xs font-semibold text-muted">Banbury</span>
            </span>
          </Link>
          <div className="relative hidden items-center gap-1 rounded-full bg-white/90 px-2 py-1.5 backdrop-blur lg:flex">
            <DirectionLinks className="flex items-center text-sm font-semibold [&>a]:px-3 [&>a]:py-2" />
          </div>
          <div className="relative flex items-center gap-2">
            <CallLink className="inline-flex h-11 items-center rounded-lg bg-[#123526] px-4 text-sm font-bold text-white">
              Call {site.phone}
            </CallLink>
            <span className="rounded-lg bg-white/90 lg:hidden">
              <DirectionMenu
                open={open}
                onToggle={() => setOpen((value) => !value)}
                onClose={() => setOpen(false)}
              />
            </span>
          </div>
        </header>

        <div className="absolute inset-x-0 bottom-24 z-10 mx-auto flex w-[min(1200px,calc(100%-1.5rem))] flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl bg-white/92 p-6 backdrop-blur sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-forest">The practice on the green</p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.6rem)] font-extrabold leading-[0.92] tracking-tight">
              Feel confident about your smile.
            </h1>
          </div>
          <div className="grid max-w-xs gap-3 bg-white/92 p-5 backdrop-blur">
            <p className="text-sm leading-relaxed text-muted">{practiceLine}</p>
            <CallLink className="inline-flex h-12 items-center justify-center rounded-lg bg-forest text-sm font-bold text-white">
              Call {site.phone}
            </CallLink>
            <ContactLink className="inline-flex h-12 items-center justify-center rounded-lg bg-[#123526] text-sm font-bold text-white" />
          </div>
        </div>
      </section>

      <section className="mx-auto w-[min(1100px,calc(100%-2rem))] py-20">
        <h2 className="font-display text-4xl font-extrabold tracking-tight">Treatments</h2>
        <p className="mt-3 max-w-lg text-muted">Private care that puts you at ease. Open a treatment to read what is offered.</p>
        <nav className="mt-8 grid gap-4 sm:grid-cols-2" aria-label="Treatments">
          {treatmentCategories.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="flex min-h-28 items-center justify-between rounded-[1.4rem] border border-forest/15 px-6 text-2xl font-display font-extrabold tracking-tight hover:bg-[#e8f3eb]"
            >
              {item.shortTitle}
              <span aria-hidden>→</span>
            </Link>
          ))}
        </nav>
        <div className="mt-8 flex flex-col justify-between gap-6 rounded-[1.6rem] bg-[#123526] px-7 py-8 text-white md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight">Visit</h2>
            <p className="mt-2 max-w-md text-white/75">{site.addressDisplay}</p>
          </div>
          <CallLink className="inline-flex h-12 items-center justify-center rounded-lg bg-white px-5 text-sm font-bold text-[#123526]">
            Call {site.phone}
          </CallLink>
        </div>
      </section>
    </div>
  );
}
