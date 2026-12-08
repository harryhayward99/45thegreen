"use client";

import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { SectionIntro } from "@/components/SectionIntro";
import { WhiteningSlider } from "@/components/home/offers/WhiteningSlider";
import { offers } from "@/components/home/offers/offersData";
import { site } from "@/content/site";

/** B · Soft trio — same panel language as Why Choose Us */
export function OffersSoftTrio() {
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

        <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
          {offers.map((offer, index) => (
            <Reveal key={offer.id} delay={index * 0.06}>
              <article className="flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-line bg-white/75 shadow-[var(--shadow)] transition hover:-translate-y-1 hover:border-forest/30 hover:bg-white hover:shadow-[0_18px_44px_rgba(22,38,28,0.14)]">
                <div className="relative aspect-[16/11] bg-bg-deep/50">
                  {offer.kind === "whitening" ? (
                    <WhiteningSlider />
                  ) : (
                    <Image
                      src={offer.image}
                      alt={offer.imageAlt}
                      fill
                      className="object-cover"
                      sizes="(min-width: 768px) 30vw, 100vw"
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-forest">
                    {offer.label}
                  </p>
                  <h3 className="mt-2 font-display text-xl tracking-tight text-ink sm:text-2xl">
                    {offer.title}
                  </h3>
                  {offer.detail ? (
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {offer.detail}
                    </p>
                  ) : null}
                  {offer.kind === "list" ? (
                    <ul className="mt-3 space-y-1.5 text-sm text-muted">
                      {offer.bullets.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-forest"
                            aria-hidden
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  <div className="mt-auto pt-5">
                    <Link href={offer.href} className="btn btn-primary w-full sm:w-auto">
                      {offer.cta}
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-center text-sm text-muted sm:text-left">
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
