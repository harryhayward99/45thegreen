"use client";

import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { SectionIntro } from "@/components/SectionIntro";
import { OfferMedia } from "@/components/home/offers/OfferMedia";
import { offers } from "@/components/home/offers/offersData";
import { useOfferCarousel } from "@/components/home/offers/useOfferCarousel";
import { site } from "@/content/site";

/** C · Segment stage — refined control + open split (professional polish) */
export function OffersSegmentStage() {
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
          <div className="mt-10">
            <div
              ref={tabsRef}
              className="mx-auto grid max-w-xl grid-cols-3 gap-0 overflow-hidden rounded-2xl border border-line bg-white/80 p-1 sm:max-w-none lg:max-w-2xl"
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
                    className="relative flex min-w-0 items-center justify-center overflow-hidden rounded-xl px-3 py-3 text-center sm:py-3.5"
                  >
                    {pressed ? (
                      <span
                        key={offer.id}
                        aria-hidden
                        className={`absolute inset-0 rounded-xl bg-forest ${
                          playing ? "offer-fill" : ""
                        }`}
                      />
                    ) : null}
                    <span
                      className={`relative truncate text-[0.72rem] font-semibold uppercase tracking-[0.14em] transition sm:text-[0.78rem] ${
                        pressed && !playing ? "text-[#f4fff7]" : "text-muted"
                      }`}
                    >
                      {offer.label}
                    </span>
                    {pressed && playing ? (
                      <span
                        key={`${offer.id}-label`}
                        aria-hidden
                        className="offer-label-fill absolute inset-0 flex items-center justify-center px-3 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[#f4fff7] sm:text-[0.78rem]"
                      >
                        <span className="truncate">{offer.label}</span>
                      </span>
                    ) : null}
                    {pressed && !auto && !playing ? (
                      <span
                        aria-hidden
                        className="absolute inset-0 flex items-center justify-center px-3 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[#f4fff7] sm:text-[0.78rem]"
                      >
                        <span className="truncate">{offer.label}</span>
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>

            <div className="mt-10 overflow-hidden rounded-[1.5rem] border border-line bg-white/60 lg:mt-12 lg:rounded-[1.75rem]">
              <div className="grid items-stretch lg:grid-cols-2">
                <div className="flex flex-col items-center justify-center px-5 py-7 text-center sm:px-8 sm:py-9 lg:items-start lg:px-10 lg:py-10 lg:pr-12 lg:text-left">
                  <p className="eyebrow">{current.kicker}</p>
                  <h3 className="mt-3 font-display text-3xl leading-[1.08] tracking-tight text-ink sm:text-[2.15rem]">
                    {current.title}
                  </h3>
                  {current.detail ? (
                    <p className="mt-4 max-w-md text-base leading-relaxed text-muted sm:text-[1.05rem]">
                      {current.detail}
                    </p>
                  ) : null}
                  {current.kind === "list" ? (
                    <ul className="mt-5 w-full max-w-md space-y-2.5 text-left text-base text-muted">
                      {current.bullets.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span
                            className="mt-2.5 h-px w-3.5 shrink-0 bg-forest"
                            aria-hidden
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:justify-start">
                    <Link href={current.href} className="btn btn-primary">
                      {current.cta}
                    </Link>
                    <a
                      href={site.phoneHref}
                      className="text-sm font-semibold text-forest transition hover:text-forest-deep"
                    >
                      {site.phone}
                    </a>
                  </div>
                </div>

                <OfferMedia
                  offer={current}
                  className="aspect-[16/10] shadow-[-12px_0_28px_rgba(18,28,22,0.1)] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[24rem] lg:rounded-l-[1.25rem]"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
