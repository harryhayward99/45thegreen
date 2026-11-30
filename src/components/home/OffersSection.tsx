"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { denplan } from "@/content/services";
import { site } from "@/content/site";

const offers = [
  {
    id: "whitening",
    label: "Whitening",
    title: "Whitening",
    detail:
      "Professional trays from £410 for a brighter, natural-looking smile. Drag the slider to compare before and after.",
    bullets: [] as string[],
    image: "/images/offers/whitening-after.png",
    imageAlt: "Smile after professional whitening",
    kind: "whitening" as const,
  },
  {
    id: "consult",
    label: "New patient",
    title: "New patient consultation",
    detail: "A full new-patient visit for £99, including:",
    bullets: [
      "Full dental examination of teeth & gums",
      "Oral health check & cancer screening",
      "Initial X-rays & personalised plan",
    ],
    image: "/images/practice/treatment-room.jpg",
    imageAlt: "Dental care at 45 The Green Dental Practice",
    kind: "list" as const,
  },
  {
    id: "denplan",
    label: "Denplan",
    title: "Denplan £15.20",
    detail: denplan.body,
    bullets: [] as string[],
    image: "/images/offers/denplan-promo.png",
    imageAlt: "Join Denplan — affordable monthly dental care",
    kind: "copy" as const,
  },
] as const;

function WhiteningSlider() {
  const [pos, setPos] = useState(58);

  return (
    <div className="absolute inset-0 select-none">
      <Image
        src="/images/offers/whitening-after.png"
        alt="Smile after whitening"
        fill
        className="object-cover"
        sizes="(min-width: 1024px) 40vw, 100vw"
        priority
      />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <Image
          src="/images/offers/whitening-before.png"
          alt="Smile before whitening"
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 40vw, 100vw"
          priority
        />
      </div>
      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-forest-deep">
        Before
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-forest px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-[#f4fff7]">
        After
      </span>
      <div
        className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white shadow-[0_0_0_1px_rgba(22,38,28,0.2)]"
        style={{ left: `${pos}%` }}
        aria-hidden
      >
        <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-forest text-[#f4fff7] shadow-[var(--shadow)]">
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
            className="block shrink-0"
          >
            <path d="M9 8.5 5.5 12 9 15.5" />
            <path d="M5.5 12h13" />
            <path d="M15 8.5 18.5 12 15 15.5" />
          </svg>
        </span>
      </div>
      <input
        type="range"
        min={8}
        max={92}
        value={pos}
        aria-label="Slide to compare before and after whitening"
        onChange={(e) => setPos(Number(e.target.value))}
        className="absolute inset-0 z-20 m-0 h-full w-full cursor-ew-resize appearance-none bg-transparent opacity-0"
      />
    </div>
  );
}

const OFFER_MS = 10000;

export function OffersSection() {
  const reduce = useReducedMotion();
  const tabsRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [auto, setAuto] = useState(true);
  const [active, setActive] =
    useState<(typeof offers)[number]["id"]>("consult");
  const current = offers.find((o) => o.id === active) ?? offers[0];
  const playing = auto && inView && !reduce;

  useEffect(() => {
    const node = tabsRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.6 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => {
      setActive((currentId) => {
        const index = offers.findIndex((offer) => offer.id === currentId);
        return offers[(index + 1) % offers.length].id;
      });
    }, OFFER_MS);
    return () => window.clearTimeout(id);
  }, [active, playing]);

  const selectOffer = (id: (typeof offers)[number]["id"]) => {
    setAuto(false);
    setActive(id);
  };

  return (
    <section
      id="offers"
      className="section-pad scroll-mt-32 bg-bg-deep/40"
      aria-label="Featured care offers"
    >
      <div className="container-page">
        <Reveal>
          <p className="eyebrow">A clear and easy start</p>
          <h2 className="mt-3 max-w-xl font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl">
            Dental Offers
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            A few of our most popular services, with clear pricing.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-line bg-white/80 shadow-[var(--shadow)]">
            <div
              ref={tabsRef}
              className="grid grid-cols-3 gap-1 border-b border-line p-1.5"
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
                    className="relative flex min-w-0 items-center justify-center overflow-hidden rounded-2xl border border-line bg-transparent px-2.5 py-3 text-center text-ink hover:bg-bg-deep/70 sm:px-3.5 sm:py-3.5"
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
                        className={`absolute inset-0 flex items-center justify-center px-2.5 text-sm font-semibold leading-tight text-[#f4fff7] sm:px-3.5 sm:text-base ${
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

            <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
              <div className="relative aspect-[16/10] bg-bg-deep/50 sm:aspect-[16/9] lg:aspect-auto lg:min-h-[18rem] lg:order-2">
                {current.kind === "whitening" ? (
                  <WhiteningSlider />
                ) : (
                  <Image
                    src={current.image}
                    alt={current.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 40vw, 100vw"
                  />
                )}
              </div>

              <div className="flex flex-col items-center justify-center p-4 pb-7 text-center sm:items-start sm:p-6 sm:pb-8 sm:text-left lg:order-1 lg:p-7">
                <h3 className="font-display text-2xl tracking-tight text-ink sm:text-3xl">
                  {current.title}
                </h3>

                {current.detail ? (
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                    {current.detail}
                  </p>
                ) : null}

                {current.kind === "list" ? (
                  <ul className="mt-3 inline-flex flex-col items-start space-y-2 text-left text-sm text-muted sm:text-base">
                    {current.bullets.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest"
                          aria-hidden
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                <div className="mt-4">
                  <Link href="/#contact" className="btn btn-primary">
                    Get in touch
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <p className="mt-3 text-center text-sm text-muted sm:text-left">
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
