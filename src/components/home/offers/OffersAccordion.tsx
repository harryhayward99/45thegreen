"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { SectionIntro } from "@/components/SectionIntro";
import { PlusIcon } from "@/components/icons/PlusIcon";
import { OfferCopy } from "@/components/home/offers/OfferCopy";
import { WhiteningSlider } from "@/components/home/offers/WhiteningSlider";
import { offers, type OfferId } from "@/components/home/offers/offersData";

/** C · Accordion — same expandable rows as Treatments */
export function OffersAccordion() {
  const [openId, setOpenId] = useState<OfferId | "">(offers[1]?.id ?? "consult");

  return (
    <section
      id="offers"
      className="section-pad scroll-mt-32 bg-bg-deep/40"
      aria-label="Featured care offers"
    >
      <div className="container-page">
        <Reveal>
          <SectionIntro
            eyebrow="A clear and easy start"
            title="Dental Offers"
            description="Popular private dental offers in Banbury — whitening, new-patient consults and Denplan — with clear pricing."
            descriptionClassName="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 space-y-3">
            {offers.map((offer) => {
              const open = openId === offer.id;
              return (
                <div
                  key={offer.id}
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
                    onClick={() => setOpenId(open ? "" : offer.id)}
                  >
                    <span className="font-display text-xl tracking-tight text-ink sm:text-2xl">
                      {offer.title}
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
                        <div className="grid gap-5 md:grid-cols-[0.95fr_1.05fr] md:items-center">
                          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-bg-deep md:aspect-[5/4]">
                            {offer.kind === "whitening" ? (
                              <WhiteningSlider />
                            ) : (
                              <Image
                                src={offer.image}
                                alt={offer.imageAlt}
                                fill
                                className="object-cover"
                                sizes="(min-width: 768px) 30vw, 90vw"
                              />
                            )}
                          </div>
                          <div>
                            <OfferCopy offer={offer} />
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
      </div>
    </section>
  );
}
