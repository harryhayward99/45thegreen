"use client";

import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import {
  CallLink,
  ContactLink,
  DirectionLinks,
  DirectionMark,
  DirectionMenu,
  TreatmentRow,
  practiceLine,
  useDirectionMenu,
} from "./DirectionChrome";

/** Floating pill header. The building fills the larger side of a spacious split. */
export function DirectionStage() {
  const { open, setOpen } = useDirectionMenu();

  return (
    <div className="bg-[#e8f3eb] pb-28 text-ink">
      <header className="sticky top-0 z-40 px-4 py-4 sm:px-6">
        <div className="relative mx-auto flex w-[min(1180px,100%)] items-center justify-between gap-4 rounded-full border border-forest/15 bg-white/95 px-3 py-2 shadow-[0_12px_40px_rgba(22,38,28,0.06)] backdrop-blur">
          <Link href="/" className="flex items-center gap-3 pl-1" onClick={() => setOpen(false)}>
            <span className="relative grid h-12 w-12 place-items-center">
              <span aria-hidden className="absolute inset-1 rotate-12 rounded-lg bg-[#123526]" />
              <span aria-hidden className="absolute -bottom-0.5 -left-0.5 h-3.5 w-3.5 rounded-full bg-forest" />
            <span className="relative z-10">
              <DirectionMark priority size={36} />
            </span>
            </span>
            <span className="hidden font-display text-sm font-extrabold leading-tight tracking-tight sm:block">
              45 The Green
              <span className="block text-xs font-semibold text-muted">Banbury</span>
            </span>
          </Link>
          <DirectionLinks className="hidden items-center gap-1 text-sm font-semibold lg:flex [&>a]:rounded-full [&>a]:px-3 [&>a]:py-2 [&>a]:hover:bg-[#e8f3eb]" />
          <div className="flex items-center gap-2">
            <CallLink className="inline-flex h-11 items-center rounded-full bg-[#123526] px-4 text-sm font-bold text-white">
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

      <section className="mx-auto grid w-[min(1240px,calc(100%-2rem))] items-end gap-8 pb-24 md:min-h-[calc(100svh-7rem)] md:grid-cols-[minmax(280px,0.7fr)_1.45fr] md:gap-10 md:pb-28">
        <div className="max-w-md pb-2 md:pb-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-forest">Private dentist · Banbury</p>
          <h1 className="mt-4 font-display text-[clamp(2.6rem,5vw,4.4rem)] font-extrabold leading-[0.94] tracking-tight">
            Feel confident
            <br />
            about your smile.
          </h1>
          <p className="mt-5 text-xl font-semibold text-forest-deep">Private care that puts you at ease</p>
          <p className="mt-3 text-base leading-relaxed text-muted">{practiceLine}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CallLink className="inline-flex h-12 items-center justify-center rounded-full bg-forest px-6 text-sm font-bold text-white">
              Call {site.phone}
            </CallLink>
            <ContactLink className="inline-flex h-12 items-center justify-center rounded-full border border-[#123526] px-6 text-sm font-bold" />
          </div>
        </div>
        <figure className="relative min-h-[58vh] overflow-hidden rounded-[2rem] md:min-h-[74vh]">
          <Image
            src="/images/hero.jpg"
            alt="45 The Green Dental Practice exterior in Banbury"
            fill
            priority
            quality={95}
            className="object-cover object-[50%_42%]"
            sizes="(min-width: 768px) 62vw, 100vw"
          />
          <span aria-hidden className="absolute -right-8 -top-8 h-28 w-28 rounded-full border-[14px] border-white/80" />
          <span aria-hidden className="absolute bottom-6 left-6 h-16 w-16 rotate-12 rounded-2xl bg-[#123526]/85" />
        </figure>
      </section>

      <section className="mx-auto w-[min(1240px,calc(100%-2rem))] py-16">
        <h2 className="font-display text-4xl font-extrabold tracking-tight">Treatments</h2>
        <p className="mt-3 max-w-xl text-muted">Choose a kind of care. Each opens its own page.</p>
        <TreatmentRow
          className="mt-8 divide-y divide-forest/15"
          linkClassName="grid grid-cols-[3rem_1fr_auto] items-center gap-4 py-6 font-display text-2xl font-bold tracking-tight after:content-['→']"
        />
      </section>

      <section className="mx-auto mb-8 flex w-[min(1240px,calc(100%-2rem))] flex-col justify-between gap-8 rounded-[2rem] bg-white px-8 py-10 md:flex-row md:items-end">
        <div>
          <h2 className="font-display text-4xl font-extrabold tracking-tight">Visit the practice</h2>
          <p className="mt-3 max-w-md text-muted">{site.addressDisplay}</p>
        </div>
        <CallLink className="inline-flex h-12 items-center justify-center rounded-full bg-[#123526] px-6 text-sm font-bold text-white">
          Call {site.phone}
        </CallLink>
      </section>
    </div>
  );
}
