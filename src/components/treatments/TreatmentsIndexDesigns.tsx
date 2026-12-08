"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronIcon } from "@/components/icons/ChevronIcon";
import { SectionIntro } from "@/components/SectionIntro";
import { treatmentCategories } from "@/content/services";
import { serviceNav } from "@/content/site";

const serviceIndex = serviceNav.map((item) => {
  const category = treatmentCategories.find((cat) => cat.href === item.href);
  const summary =
    category?.summary ??
    (item.href.includes("implants")
      ? "Implant care led by Dr Fady Michel Tadros — from single teeth to grafting and full-smile restoration."
      : "Denplan Care and Essentials from £15.20 a month — spread the cost of routine private care.");
  return { ...item, summary };
});

function IndexHero() {
  return (
    <section className="border-b border-line bg-bg-deep/35 pb-6 pt-28 sm:pb-7 sm:pt-32">
      <div className="container-page">
        <SectionIntro
          as="h1"
          eyebrow="Services"
          title="Our services"
          description="Explore preventive, restorative, cosmetic and family dentistry in Banbury, plus emergencies, implants and Denplan membership."
          titleClassName="mt-0 max-w-3xl font-display text-3xl font-normal leading-[1.05] tracking-tight text-ink sm:text-4xl"
          descriptionClassName="mt-3 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
        />
      </div>
    </section>
  );
}

function useFade() {
  const reduce = useReducedMotion();
  return {
    initial: reduce ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-40px" },
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  };
}

/** 1 — Numbered stack: big index rows with slide hover */
export function TreatmentsDesignNumbered() {
  const fade = useFade();
  return (
    <>
      <IndexHero />
      <section className="section-pad">
        <div className="container-page space-y-2">
          {serviceIndex.map((item, i) => (
            <motion.div key={item.href} {...fade} transition={{ ...fade.transition, delay: i * 0.05 }}>
              <Link
                href={item.href}
                className="group flex items-start gap-3 rounded-[1.4rem] border border-transparent px-3 py-4 transition hover:border-line hover:bg-white/80 sm:items-center sm:gap-6 sm:px-5"
              >
                <span className="font-display text-2xl font-extrabold text-mint transition group-hover:text-forest sm:text-3xl md:text-4xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl md:text-3xl">
                    {item.label}
                  </span>
                  <span className="mt-1 block text-sm text-muted sm:text-base">
                    {item.summary}
                  </span>
                </span>
                <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-bg-deep text-forest transition group-hover:translate-x-1 group-hover:bg-forest group-hover:text-[#f4fff7] sm:mt-0 sm:h-10 sm:w-10">
                  <ChevronIcon className="h-4 w-4" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}

/** 2 — Bento mosaic: asymmetric tiles */
export function TreatmentsDesignBento() {
  const fade = useFade();
  return (
    <>
      <IndexHero />
      <section className="section-pad">
        <div className="container-page grid auto-rows-[minmax(10rem,auto)] gap-3 md:grid-cols-6">
          {treatmentCategories.map((cat, i) => {
            const span =
              i === 0
                ? "md:col-span-4"
                : i === 1
                  ? "md:col-span-2"
                  : i === 2
                    ? "md:col-span-3"
                    : i === 3
                      ? "md:col-span-3"
                      : "md:col-span-6";
            return (
              <motion.div key={cat.id} className={span} {...fade} transition={{ ...fade.transition, delay: i * 0.05 }}>
                <Link
                  href={cat.href}
                  className="group flex h-full flex-col justify-between rounded-[1.75rem] border border-line bg-[#e8f3eb] p-6 transition hover:-translate-y-1 hover:border-forest/30 hover:bg-white hover:shadow-[0_16px_40px_rgba(22,38,28,0.08)]"
                >
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-forest">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-ink md:text-3xl">
                      {cat.title}
                    </h2>
                    <p className="mt-2 max-w-md text-sm text-muted md:text-base">
                      {cat.summary}
                    </p>
                  </div>
                  <span className="mt-6 text-sm font-bold text-forest transition group-hover:translate-x-1">
                    Explore →
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>
    </>
  );
}

/** 3 — Pill rail: vertical mint connector timeline */
export function TreatmentsDesignTimeline() {
  const fade = useFade();
  return (
    <>
      <IndexHero />
      <section className="section-pad">
        <div className="container-page max-w-3xl">
          <div className="relative pl-8">
            <div
              aria-hidden
              className="absolute bottom-4 left-[11px] top-4 w-px bg-[linear-gradient(180deg,var(--mint),var(--forest),var(--mint))]"
            />
            {treatmentCategories.map((cat, i) => (
              <motion.div
                key={cat.id}
                className="relative pb-8 last:pb-0"
                {...fade}
                transition={{ ...fade.transition, delay: i * 0.06 }}
              >
                <span
                  aria-hidden
                  className="absolute left-[-1.55rem] top-3 h-3.5 w-3.5 rounded-full border-[3px] border-[#e8f3eb] bg-forest shadow-[0_0_0_3px_rgba(159,217,176,0.55)]"
                />
                <Link
                  href={cat.href}
                  className="group block rounded-[1.5rem] border border-line bg-white/70 px-5 py-5 transition hover:border-forest/35 hover:bg-white"
                >
                  <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink">
                    {cat.title}
                  </h2>
                  <p className="mt-2 text-sm text-muted sm:text-base">{cat.summary}</p>
                  <span className="mt-3 inline-flex text-sm font-bold text-forest transition group-hover:gap-2">
                    Open section <span aria-hidden>→</span>
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/** 4 — Split preview: sticky list + live detail pane */
export function TreatmentsDesignSplit() {
  const fade = useFade();
  return (
    <>
      <IndexHero />
      <section className="section-pad">
        <div className="container-page grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-2 lg:sticky lg:top-28 lg:self-start">
            {treatmentCategories.map((cat, i) => (
              <motion.div key={cat.id} {...fade} transition={{ ...fade.transition, delay: i * 0.04 }}>
                <Link
                  href={cat.href}
                  className="group flex items-center justify-between gap-3 rounded-full border border-line bg-white/75 px-4 py-3 transition hover:border-forest hover:bg-forest hover:text-[#f4fff7]"
                >
                  <span className="font-display text-lg font-extrabold tracking-tight">
                    {cat.shortTitle}
                  </span>
                  <span className="text-sm font-bold opacity-70 group-hover:opacity-100">
                    →
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="space-y-4">
            {treatmentCategories.map((cat, i) => (
              <motion.div key={cat.id} {...fade} transition={{ ...fade.transition, delay: 0.1 + i * 0.04 }}>
                <Link
                  href={cat.href}
                  className="group block rounded-[1.75rem] border border-line bg-[#f4faf6] p-6 transition hover:bg-white hover:shadow-[0_16px_40px_rgba(22,38,28,0.08)]"
                >
                  <h2 className="font-display text-2xl font-extrabold text-ink">
                    {cat.title}
                  </h2>
                  <p className="mt-2 text-muted">{cat.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {cat.items.slice(0, 3).map((item) => (
                      <li
                        key={item.title}
                        className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-forest ring-1 ring-line"
                      >
                        {item.title}
                      </li>
                    ))}
                  </ul>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/** 5 — Soft cards with lift motion */
export function TreatmentsDesignCards() {
  const fade = useFade();
  return (
    <>
      <IndexHero />
      <section className="section-pad">
        <div className="container-page grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {treatmentCategories.map((cat, i) => (
            <motion.div
              key={cat.id}
              className={i === 4 ? "sm:col-span-2 xl:col-span-1" : ""}
              {...fade}
              transition={{ ...fade.transition, delay: i * 0.05 }}
            >
              <Link
                href={cat.href}
                className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-white/80 p-6 transition hover:-translate-y-1.5 hover:shadow-[0_18px_44px_rgba(22,38,28,0.1)]"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(159,217,176,0.55),transparent_70%)] transition group-hover:scale-125"
                />
                <p className="relative text-xs font-bold uppercase tracking-[0.18em] text-forest">
                  {String(i + 1).padStart(2, "0")} · {cat.shortTitle}
                </p>
                <h2 className="relative mt-3 font-display text-2xl font-extrabold tracking-tight text-ink">
                  {cat.title}
                </h2>
                <p className="relative mt-2 flex-1 text-sm text-muted">{cat.summary}</p>
                <span className="relative mt-6 inline-flex h-10 w-10 items-center justify-center rounded-full bg-forest text-[#f4fff7] transition group-hover:translate-x-1">
                  <ChevronIcon className="h-4 w-4" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
