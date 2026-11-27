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

/** Offset geometry: the photograph breaks the frame and the booking button casts a square shadow. */
export function DirectionOffset() {
  const { open, setOpen } = useDirectionMenu();

  return (
    <div className="bg-[#f3efe6] pb-28 text-ink">
      <header className="relative z-40 mx-auto flex w-[min(1200px,calc(100%-2rem))] items-center justify-between gap-4 py-6">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="relative grid h-14 w-14 place-items-center">
            <span aria-hidden className="absolute inset-0 rotate-12 rounded-xl bg-[#123526]" />
            <DirectionMark priority size={40} className="relative z-10" />
          </span>
          <span className="font-display text-lg font-extrabold leading-none tracking-tight">
            45 The Green
          </span>
        </Link>
        <DirectionLinks className="hidden items-center gap-6 text-sm font-semibold lg:flex" />
        <div className="relative flex items-center gap-2">
          <CallLink className="inline-flex h-12 items-center bg-forest px-5 text-sm font-bold text-white shadow-[8px_8px_0_#123526]">
            Call {site.phone}
          </CallLink>
          <DirectionMenu
            open={open}
            onToggle={() => setOpen((value) => !value)}
            onClose={() => setOpen(false)}
            buttonClassName="text-ink"
          />
        </div>
      </header>

      <section className="relative mx-auto w-[min(1240px,calc(100%-2.5rem))] pb-16">
        <figure className="relative min-h-[68vh] overflow-hidden rounded-tl-3xl rounded-tr-[6rem] rounded-br-3xl rounded-bl-[4rem] md:min-h-[78vh]">
          <Image
            src="/images/hero.jpg"
            alt="45 The Green Dental Practice exterior in Banbury"
            fill
            priority
            quality={95}
            className="object-cover object-[50%_45%]"
            sizes="100vw"
          />
          <span aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full border-[16px] border-[#f3efe6]" />
          <span aria-hidden className="absolute left-[8%] top-[12%] h-20 w-20 -rotate-12 rounded-3xl bg-[#f3ead2]/90" />
        </figure>
        <div className="relative z-10 -mt-16 max-w-xl bg-white p-7 shadow-[12px_12px_0_#123526] sm:p-9 md:-mt-28 md:ml-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-forest">On The Green since the practice began</p>
          <h1 className="mt-3 font-display text-[clamp(2.4rem,4.5vw,4rem)] font-extrabold leading-[0.94] tracking-tight">
            Feel confident about your smile.
          </h1>
          <p className="mt-4 text-lg font-semibold text-forest-deep">Private care that puts you at ease</p>
          <p className="mt-3 leading-relaxed text-muted">{practiceLine}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <CallLink className="inline-flex h-12 items-center justify-center bg-[#123526] px-5 text-sm font-bold text-white">
              Call {site.phone}
            </CallLink>
            <ContactLink className="inline-flex h-12 items-center justify-center border border-[#123526] px-5 text-sm font-bold" />
          </div>
        </div>
      </section>

      <section className="mx-auto w-[min(1200px,calc(100%-2rem))] py-8">
        <h2 className="max-w-lg font-display text-4xl font-extrabold tracking-tight">Find the care you need</h2>
        <nav className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Treatments">
          {treatmentCategories.map((item, index) => (
            <Link
              key={item.id}
              href={item.href}
              className={`flex min-h-40 flex-col justify-between bg-white p-6 ${index === 1 ? "rounded-tr-[3rem]" : ""} ${index === 3 ? "rounded-bl-[3rem]" : ""}`}
            >
              <span className="text-xs font-bold tracking-[0.16em] text-forest">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-3xl font-extrabold tracking-tight">{item.shortTitle}</span>
            </Link>
          ))}
        </nav>
      </section>

      <section className="mx-auto mt-10 flex w-[min(1200px,calc(100%-2rem))] flex-col justify-between gap-6 bg-[#123526] px-8 py-10 text-white md:flex-row md:items-end">
        <div>
          <h2 className="font-display text-4xl font-extrabold tracking-tight">Come to the door on the path</h2>
          <p className="mt-3 max-w-md text-white/75">{site.addressDisplay}</p>
        </div>
        <CallLink className="inline-flex h-12 items-center justify-center bg-white px-5 text-sm font-bold text-[#123526] shadow-[8px_8px_0_#9fd9b0]">
          Call {site.phone}
        </CallLink>
      </section>
    </div>
  );
}
