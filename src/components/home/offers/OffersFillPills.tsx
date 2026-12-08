"use client";

import { Reveal } from "@/components/Reveal";
import { SectionIntro } from "@/components/SectionIntro";
import { OfferCopy } from "@/components/home/offers/OfferCopy";
import { OfferMedia } from "@/components/home/offers/OfferMedia";
import { offers } from "@/components/home/offers/offersData";
import { useOfferCarousel } from "@/components/home/offers/useOfferCarousel";
import { site } from "@/content/site";

/** A · Fill pills — lit-up tabs that fill, then auto-advance (original feel) */
export function OffersFillPills() {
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
          <SectionIntro
            dash="rule"
            eyebrow="A clear and easy start"
            title="Dental Offers"
            description="Popular private dental offers in Banbury — whitening, new-patient consults and Denplan — with clear pricing."
            descriptionClassName="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-8">
            <div
              ref={tabsRef}
              className="grid grid-cols-3 gap-2"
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
                    className="relative flex min-w-0 items-center justify-center overflow-hidden rounded-full border border-line bg-white/70 px-3 py-3 text-center text-ink shadow-[var(--shadow)] transition hover:border-forest/25 sm:px-4 sm:py-3.5"
                  >
                    {pressed && (playing || !auto) ? (
                      <span
                        key={offer.id}
                        aria-hidden
                        className={`absolute inset-0 bg-forest ${
                          playing ? "offer-fill" : ""
                        }`}
                      />
                    ) : null}
                    <span className="relative truncate text-sm font-semibold leading-tight sm:text-base">
                      {offer.label}
                    </span>
                    {pressed && (playing || !auto) ? (
                      <span
                        key={`${offer.id}-label`}
                        aria-hidden
                        className={`absolute inset-0 flex items-center justify-center px-3 text-sm font-semibold leading-tight text-[#f4fff7] sm:px-4 sm:text-base ${
                          playing ? "offer-label-fill" : ""
                        }`}
                      >
                        <span className="truncate">{offer.label}</span>
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 grid items-center gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12">
              <div>
                <OfferCopy offer={current} showPhone={false} />
              </div>
              <OfferMedia
                offer={current}
                className="aspect-[16/10] rounded-[1.75rem] border border-line shadow-[var(--shadow)] sm:aspect-[16/9] lg:aspect-[5/4] lg:min-h-[20rem]"
              />
            </div>
          </div>
        </Reveal>

        <p className="mt-6 text-sm text-muted">
          Prefer to talk it through? Call{" "}
          <a href={site.phoneHref} className="font-semibold text-forest">
            {site.phone}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
