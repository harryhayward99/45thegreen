"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { PlusIcon } from "@/components/icons/PlusIcon";
import { denplan, treatmentCategories } from "@/content/services";

const treatmentImages: Record<string, { src: string; alt: string }> = {
  general: {
    src: "/images/practice/treatment-room.jpg",
    alt: "Treatment room at 45 The Green Dental Practice",
  },
  restorative: {
    src: "/images/practice/treatment-room-2.jpg",
    alt: "Restorative dental care at 45 The Green",
  },
  cosmetic: {
    src: "/images/practice/waiting-room.jpg",
    alt: "Calm practice setting for cosmetic dentistry",
  },
  family: {
    src: "/images/practice/reception.jpg",
    alt: "Friendly reception at 45 The Green",
  },
  emergency: {
    src: "/images/practice/treatment-room.jpg",
    alt: "Dental surgery ready for emergency care",
  },
  implants: {
    src: "/images/practice/treatment-room-2.jpg",
    alt: "Implant and restorative dentistry at 45 The Green",
  },
  denplan: {
    src: "/images/practice/waiting-room-2.jpg",
    alt: "Calm waiting area at 45 The Green Dental Practice",
  },
};

const accordionItems = [
  ...treatmentCategories.map((group) => ({
    id: group.id,
    title: group.title,
    summary: group.summary,
    href: group.href,
    image: treatmentImages[group.id] ?? treatmentImages.general,
  })),
  {
    id: "implants",
    title: "Dental implants",
    summary:
      "Implant treatment led by Dr Fady Michel Tadros — from single teeth to grafting and full-smile restoration.",
    href: "/treatments/implants",
    image: treatmentImages.implants,
  },
  {
    id: "denplan",
    title: "Denplan",
    summary: denplan.body,
    href: "/treatments/denplan",
    image: treatmentImages.denplan,
  },
];

export function TreatmentsSection() {
  const [openId, setOpenId] = useState<string>(accordionItems[0]?.id ?? "general");

  return (
    <section id="treatments" className="section-pad scroll-mt-32 bg-bg-deep/55">
      <div className="container-page">
        <Reveal>
          <p className="eyebrow">Treatments</p>
          <h2 className="mt-3 max-w-xl font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl">
            Dental treatments in Banbury
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            Fully private dentistry for adults, children and nervous patients —
            from prevention and emergencies to implants, cosmetics and Denplan.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 space-y-3">
            {accordionItems.map((item) => {
              const open = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`overflow-hidden rounded-[1.5rem] border shadow-[var(--shadow)] transition ${
                    open
                      ? "border-forest/30 bg-white shadow-[0_18px_44px_rgba(22,38,28,0.14)]"
                      : "border-line bg-white/75 hover:border-forest/25"
                  }`}
                >
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                    aria-expanded={open}
                    onClick={() => setOpenId(open ? "" : item.id)}
                  >
                    <span className="font-display text-xl tracking-tight text-ink sm:text-2xl">
                      {item.title}
                    </span>
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${
                        open
                          ? "bg-forest text-[#f4fff7]"
                          : "bg-bg-deep text-forest"
                      }`}
                      aria-hidden
                    >
                      <PlusIcon open={open} className="h-4 w-4" />
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-line px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                        <div className="grid gap-5 md:grid-cols-[0.9fr_1.1fr] md:items-center">
                          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-bg-deep">
                            <Image
                              src={item.image.src}
                              alt={item.image.alt}
                              fill
                              className="object-cover"
                              sizes="(min-width: 768px) 30vw, 90vw"
                            />
                          </div>
                          <div className="text-center">
                            <p className="leading-relaxed text-muted">
                              {item.summary}
                            </p>
                            <div className="mt-5 flex flex-wrap justify-center gap-3">
                              <Link href={item.href} className="btn btn-primary">
                                More info
                              </Link>
                              <Link href="/#contact" className="btn btn-ghost">
                                Book now
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/treatments" className="btn btn-ghost">
              All treatments
            </Link>
            <Link href="/contact" className="btn btn-primary">
              Book Now
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
