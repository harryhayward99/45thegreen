"use client";

import { Reveal } from "@/components/Reveal";
import { SectionIntro } from "@/components/SectionIntro";
import { OfferCopy } from "@/components/home/offers/OfferCopy";
import { OfferMedia } from "@/components/home/offers/OfferMedia";
import { offers } from "@/components/home/offers/offersData";
import { useOfferCarousel } from "@/components/home/offers/useOfferCarousel";

/** B · Progress rail — text tabs with a fill line that advances */
export function OffersProgressRail() {
  const { tabsRef, active, current, playing, auto, selectOffer } =
    useOfferCarousel();

  return (
    <section
      id="offers"
      className="section-pad scroll-mt-32 bg-bg-deep/40"
      aria-label="Featured care offers"
    >
      <div className="container-page">
        <Reveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <SectionIntro
              dash="rule"
              eyebrow="A clear and easy start"
              title="Dental Offers"
              description="Popular private dental offers in Banbury — whitening, new-patient consults and Denplan — with clear pricing."
              descriptionClassName="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            />
            <div
              ref={tabsRef}
              className="flex flex-wrap gap-x-7 gap-y-3 lg:shrink-0"
              role="tablist"
              aria-label="Featured offers"
            >
              {offers.map((offer) => {
                const pressed = offer.id === active;
                return (
                  <button
                    key={offer.id}
                    type="button"
                    role="tab"
                    aria-selected={pressed}
                    onClick={() => selectOffer(offer.id)}
                    className={`relative pb-2.5 text-left text-sm font-semibold tracking-wide transition sm:text-base ${
                      pressed ? "text-forest" : "text-muted hover:text-ink"
                    }`}
                  >
                    {offer.label}
                    <span
                      aria-hidden
                      className="absolute inset-x-0 bottom-0 h-[2px] overflow-hidden rounded-full bg-line"
                    >
                      {pressed ? (
                        <span
                          key={`${offer.id}-${playing ? "play" : "hold"}`}
                          className={`block h-full w-full origin-left bg-forest ${
                            playing ? "offer-tab-progress" : ""
                          }`}
                        />
                      ) : null}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 grid items-center gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
            <div>
              <OfferCopy offer={current} />
            </div>
            <OfferMedia
              offer={current}
              className="aspect-[16/10] rounded-[1.75rem] border border-line shadow-[var(--shadow)] sm:aspect-[16/9] lg:aspect-[5/4] lg:min-h-[22rem]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
