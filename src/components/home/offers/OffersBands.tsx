"use client";

import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { SectionIntro } from "@/components/SectionIntro";
import { OfferCopy } from "@/components/home/offers/OfferCopy";
import { WhiteningSlider } from "@/components/home/offers/WhiteningSlider";
import { offers } from "@/components/home/offers/offersData";

/** A · Editorial bands — same split rhythm as About */
export function OffersBands() {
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

        <div className="mt-12 space-y-14 lg:space-y-16">
          {offers.map((offer, index) => {
            const flip = index % 2 === 1;
            return (
              <Reveal key={offer.id} delay={index * 0.05}>
                <article className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
                  <div
                    className={`relative aspect-[16/10] overflow-hidden rounded-[1.75rem] border border-line bg-bg-deep/50 shadow-[var(--shadow)] sm:aspect-[16/9] lg:aspect-[5/4] ${
                      flip ? "lg:order-2" : ""
                    }`}
                  >
                    {offer.kind === "whitening" ? (
                      <WhiteningSlider />
                    ) : (
                      <Image
                        src={offer.image}
                        alt={offer.imageAlt}
                        fill
                        className="object-cover"
                        sizes="(min-width: 1024px) 40vw, 100vw"
                      />
                    )}
                  </div>
                  <div className={flip ? "lg:order-1" : ""}>
                    <p className="eyebrow">{offer.label}</p>
                    <span aria-hidden className="section-dash" />
                    <OfferCopy offer={offer} showPhone={index === 0} />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
