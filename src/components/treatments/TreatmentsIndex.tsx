"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronIcon } from "@/components/icons/ChevronIcon";
import { SectionIntro } from "@/components/SectionIntro";
import { treatmentCategories } from "@/content/services";
import { serviceNav } from "@/content/site";

const serviceIndex = serviceNav.map((item) => {
  if (item.href === "/treatments/new-patient") {
    return {
      ...item,
      kicker: "Start here",
      summary:
        "£99 consultation with exam, X-rays and oral cancer screening — plus what to bring and how the £40 deposit works.",
    };
  }
  const category = treatmentCategories.find((cat) => cat.href === item.href);
  const summary =
    category?.summary ??
    (item.href.includes("implants")
      ? "Implant care led by Dr Fady Michel Tadros — from single teeth to grafting and full-smile restoration."
      : "Denplan Care and Essentials from £15.20 a month — spread the cost of routine private care.");
  return { ...item, kicker: null as string | null, summary };
});

export function TreatmentsIndex() {
  const reduce = useReducedMotion();
  const fade = {
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-40px" as const },
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <>
      <section className="border-b border-line bg-bg-deep/35 pb-6 pt-28 sm:pb-7 sm:pt-32">
        <div className="container-page">
          <SectionIntro
            as="h1"
            eyebrow="Services"
            title="Private dental care, clearly organised"
            description="Start with a new-patient visit, then explore preventive, restorative, cosmetic and family dentistry — plus emergencies, implants and Denplan."
            titleClassName="mt-0 max-w-3xl font-display text-3xl font-normal leading-[1.05] tracking-tight text-ink sm:text-4xl"
            descriptionClassName="mt-3 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          />
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          <div className="grid gap-3 md:grid-cols-2">
            {serviceIndex.map((item, i) => {
              const featured = item.href === "/treatments/new-patient";
              return (
                <motion.div
                  key={item.href}
                  className={featured ? "md:col-span-2" : undefined}
                  {...fade}
                  transition={{ ...fade.transition, delay: i * 0.04 }}
                >
                  <Link
                    href={item.href}
                    className={`group flex h-full items-start gap-4 rounded-[1.5rem] border p-5 transition sm:gap-5 sm:p-6 ${
                      featured
                        ? "border-forest/25 bg-forest text-[#f4fff7] shadow-[0_18px_40px_rgba(22,38,28,0.16)] hover:bg-forest-deep"
                        : "border-line bg-white/85 hover:-translate-y-0.5 hover:border-forest/25 hover:shadow-[0_16px_36px_rgba(22,38,28,0.1)]"
                    }`}
                  >
                    <span
                      className={`font-display text-2xl font-extrabold sm:text-3xl ${
                        featured ? "text-mint" : "text-mint"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      {item.kicker ? (
                        <span
                          className={`text-xs font-bold uppercase tracking-[0.16em] ${
                            featured ? "text-[#d7f0df]" : "text-forest"
                          }`}
                        >
                          {item.kicker}
                        </span>
                      ) : null}
                      <span
                        className={`mt-1 block font-display text-xl font-extrabold tracking-tight sm:text-2xl ${
                          featured ? "text-[#f4fff7]" : "text-ink"
                        }`}
                      >
                        {item.label}
                      </span>
                      <span
                        className={`mt-2 block text-sm leading-relaxed sm:text-base ${
                          featured ? "text-[#e5f6ea]" : "text-muted"
                        }`}
                      >
                        {item.summary}
                      </span>
                    </span>
                    <span
                      className={`mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition group-hover:translate-x-0.5 ${
                        featured
                          ? "bg-white/15 text-[#f4fff7]"
                          : "bg-bg-deep text-forest group-hover:bg-forest group-hover:text-[#f4fff7]"
                      }`}
                    >
                      <ChevronIcon className="h-4 w-4" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
