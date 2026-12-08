import type { Metadata } from "next";
import Link from "next/link";
import { Accordion } from "@/components/Accordion";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { faqs } from "@/content/faqs";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "FAQ for 45 The Green Dental Practice in Banbury — new patients, emergencies, Denplan, parking, fees and family dentistry.",
  alternates: { canonical: "/faq" },
  openGraph: {
    title: `FAQ | ${site.name}`,
    description:
      "Answers about appointments, emergencies, Denplan, parking and fees at our private Banbury dental practice.",
    url: "/faq",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const highlights = [
  {
    label: "New patient visit",
    value: `£${site.newPatientFee}`,
    note: "Exam, X-rays & screening",
  },
  {
    label: "Booking deposit",
    value: `£${site.bookingDeposit}`,
    note: "Credited after your visit",
  },
  {
    label: "Denplan from",
    value: "£15.20",
    note: "Monthly routine care",
  },
] as const;

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <PageHero
        eyebrow="FAQ"
        title="Straight answers for Banbury patients"
        description={`First visits, the £${site.bookingDeposit} deposit, same-day emergencies, Denplan, parking and pricing — clear answers before you call.`}
      />

      <section className="section-pad bg-bg-deep/25">
        <div className="container-page grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start lg:gap-12">
          <Reveal>
            <div id="faq-list" className="scroll-mt-32">
              <Accordion
                items={faqs.map((faq) => ({
                  id: faq.question,
                  title: faq.question,
                  content: <p>{faq.answer}</p>,
                }))}
              />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <aside className="space-y-4 lg:sticky lg:top-28">
              <div className="overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-[var(--shadow)]">
                <div className="border-b border-line bg-forest px-6 py-5 text-[#f4fff7]">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#f4fff7]/75">
                    At a glance
                  </p>
                  <p className="mt-2 font-display text-2xl leading-tight tracking-tight">
                    Useful numbers before you book
                  </p>
                </div>
                <ul className="divide-y divide-line">
                  {highlights.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-baseline justify-between gap-4 px-6 py-4"
                    >
                      <div>
                        <p className="text-sm font-semibold text-ink">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-sm text-muted">{item.note}</p>
                      </div>
                      <p className="font-display text-2xl tracking-tight text-forest">
                        {item.value}
                      </p>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-line px-6 py-5">
                  <Link href="/contact#call" className="btn btn-primary w-full">
                    Ask the team
                  </Link>
                  <p className="mt-3 text-center text-sm text-muted">
                    Or call{" "}
                    <a
                      href={site.phoneHref}
                      className="font-semibold text-forest"
                    >
                      {site.phone}
                    </a>
                  </p>
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-line bg-white/80 px-6 py-5">
                <p className="font-display text-xl tracking-tight text-ink">
                  Prefer the full fee guide?
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Examinations, hygienist visits, whitening, implants and more —
                  listed clearly with no surprises.
                </p>
                <Link
                  href="/fees"
                  className="mt-4 inline-flex text-sm font-semibold text-forest underline decoration-forest/35 underline-offset-4 transition hover:decoration-forest"
                >
                  See fees
                </Link>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  );
}
