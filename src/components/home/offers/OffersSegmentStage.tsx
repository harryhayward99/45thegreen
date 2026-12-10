"use client";

import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { OfferMedia } from "@/components/home/offers/OfferMedia";
import { offers } from "@/components/home/offers/offersData";
import { useOfferCarousel } from "@/components/home/offers/useOfferCarousel";

/** Toggleable offers stage — default tab is new-patient consult */
export function OffersSegmentStage() {
  const { tabsRef, active, current, playing, selectOffer } =
    useOfferCarousel("consult");

  return (
    <section
      id="offers"
      className="section-pad scroll-mt-32 bg-[#fbfcfa]"
      aria-label="Featured care offers"
    >
      <div className="container-page">
        <Reveal>
          <div className="max-w-lg">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-forest">
              Getting started
            </p>
            <h2 className="mt-3 font-display text-[2.1rem] font-semibold leading-[1.08] tracking-tight text-ink sm:text-[2.45rem]">
              New here?
              <br />
              <span className="font-lead italic font-normal text-forest-deep">
                Begin with a proper look
              </span>
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 lg:mt-12">
            <div
              ref={tabsRef}
              className="flex flex-wrap items-end gap-x-8 gap-y-3 border-b border-[#d4d8d5]"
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
                    className="relative pb-3 text-left"
                  >
                    <span
                      className={`text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition sm:text-[0.78rem] ${
                        pressed
                          ? "text-forest-deep"
                          : "text-muted hover:text-forest"
                      }`}
                    >
                      {offer.label}
                    </span>
                    {pressed ? (
                      <span
                        aria-hidden
                        className="absolute inset-x-0 bottom-0 h-[2px] overflow-hidden bg-[#d4d8d5]"
                      >
                        <span
                          key={`${offer.id}-${playing ? "play" : "pause"}`}
                          className={`absolute inset-y-0 left-0 w-full origin-left bg-forest ${
                            playing ? "offer-fill" : "scale-x-100"
                          }`}
                        />
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>

            <div className="mt-7 overflow-hidden rounded-xl border border-[#d4d8d5] shadow-[0_24px_60px_rgba(12,28,20,0.1)] md:rounded-2xl lg:mt-8">
              <div className="grid items-stretch lg:grid-cols-2">
                <div className="order-first flex flex-col items-center justify-center bg-[#f0f3f1] px-6 py-8 text-center sm:px-9 sm:py-10 lg:items-start lg:px-10 lg:py-12 lg:pr-12 lg:text-left">
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-forest">
                    {current.kicker}
                  </p>
                  <h3 className="mt-3 font-display text-[1.85rem] font-semibold leading-[1.08] tracking-tight text-ink sm:text-[2.15rem]">
                    {current.title}
                  </h3>
                  {current.detail ? (
                    <p className="mt-4 max-w-md text-[1.02rem] font-medium leading-[1.6] text-muted">
                      {current.detail}
                    </p>
                  ) : null}
                  {current.kind === "list" && current.bullets.length > 0 ? (
                    <ul className="mt-5 max-w-md space-y-2.5 text-left text-[0.95rem] leading-relaxed text-muted">
                      {current.bullets.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span
                            aria-hidden
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-forest"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  <div className="mt-8">
                    <Link href={current.href} className="btn btn-primary">
                      {current.cta}
                    </Link>
                  </div>
                </div>

                <OfferMedia
                  offer={current}
                  className="order-last min-h-[16rem] min-w-0 w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[26rem]"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
